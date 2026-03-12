DELIMITER //
DROP PROCEDURE IF EXISTS up_createOrder //
CREATE PROCEDURE up_createOrder(
    pTableCode VARCHAR(50),
    pDiscount INT,
    pNotes TEXT,
    pOrderMenuItems JSON,
    pUpdatedBy VARCHAR(50)
)
BEGIN
    DECLARE vOrderId BIGINT DEFAULT 0;
    DECLARE vSessionId BIGINT DEFAULT 0;

    DROP TABLE IF EXISTS tmp_order_menu_item;
    CREATE TABLE tmp_order_menu_item (menu_item_id INT, quantity INT) ENGINE = MEMORY;

    INSERT INTO tmp_order_menu_item (menu_item_id, quantity)
    SELECT jt.menu_item_id,
           jt.quantity
    FROM JSON_TABLE(
        pOrderMenuItems,
        '$[*]' COLUMNS (
            menu_item_id INT PATH '$.menuItemId',
            quantity INT PATH '$.quantity'
            )
         ) AS jt;

    INSERT INTO order_item (table_code, status, discount, payment_status, notes, updated_by)
    VALUES (pTableCode, 'CONFIRMED', pDiscount, 'UNPAID', pNotes, pUpdatedBy);
    SELECT LAST_INSERT_ID() INTO vOrderId;

    INSERT INTO order_detail (order_id, menu_item_id, price, quantity, amount, updated_by)
    SELECT vOrderId, t1.id, t1.price, t2.quantity, t1.price * t2.quantity, pUpdatedBy
    FROM menu_item t1
    INNER JOIN tmp_order_menu_item t2 ON t2.menu_item_id = t1.id;

    UPDATE order_item t1
        INNER JOIN (SELECT order_id, SUM(amount) AS subtotal
        FROM order_detail
        WHERE order_id = vOrderId
        GROUP BY order_id) t2 ON t1.order_id = t2.order_id
    SET t1.amount_subtotal = t2.subtotal,
        t1.amount_total    = IF(t1.discount > 0, t2.subtotal * (1 - t1.discount / 100), t2.subtotal);

    INSERT INTO table_session(table_code) VALUES(pTableCode);
    SELECT LAST_INSERT_ID() INTO vSessionId;

    UPDATE order_table SET admin_current_session_id = vSessionId WHERE table_code = pTableCode;

    INSERT INTO session_recommendation_log(session_id, menu_item_id, action)
    SELECT vSessionId, menu_item_id, 'SHOWN'
    FROM tmp_order_menu_item;

    INSERT INTO session_recommendation_log(session_id, menu_item_id, action)
    SELECT vSessionId, menu_item_id, 'ACCEPTED'
    FROM tmp_order_menu_item;
END
//
