DELIMITER //
DROP PROCEDURE IF EXISTS up_updateOrder //
CREATE PROCEDURE up_updateOrder(
    pOrderId BIGINT,
    pTableCode VARCHAR(50),
    pStatus VARCHAR(20),
    pDiscount INT,
    pPaymentStatus VARCHAR(20),
    pNotes TEXT,
    pOrderMenuItems JSON,
    pUpdatedBy VARCHAR(50)
)
BEGIN
    DECLARE vSessionId BIGINT DEFAULT 0;

    DROP TABLE IF EXISTS tmp_order_menu_item;
    CREATE TABLE tmp_order_menu_item (menu_item_id INT, quantity INT) ENGINE = MEMORY;

    DROP TABLE IF EXISTS tmp_removed_order_mi;
    CREATE TABLE tmp_removed_order_mi (menu_item_id INT) ENGINE = MEMORY;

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

    INSERT INTO tmp_removed_order_mi (menu_item_id)
    SELECT t1.menu_item_id
    FROM order_detail t1
    WHERE NOT EXISTS (
        SELECT 1
        FROM tmp_order_menu_item t2
        WHERE t2.menu_item_id = t1.menu_item_id
    )
      AND t1.order_id = pOrderId;

    UPDATE order_item
    SET table_code     = pTableCode,
        status         = pStatus,
        discount       = pDiscount,
        payment_status = pPaymentStatus,
        notes          = pNotes,
        amount_total   = IF(pDiscount > 0, amount_subtotal * (1 - pDiscount / 100), amount_total),
        updated_by     = pUpdatedBy
    WHERE order_id = pOrderId;

    INSERT INTO order_detail (order_id, menu_item_id, price, quantity, amount, updated_by)
    SELECT pOrderId, t1.id, t1.price, t2.quantity, t1.price * t2.quantity, pUpdatedBy
    FROM menu_item t1
    INNER JOIN tmp_order_menu_item t2 ON t2.menu_item_id = t1.id
    ON DUPLICATE KEY UPDATE quantity   = VALUES(quantity),
                            amount     = VALUES(amount),
                            updated_by = VALUES(updated_by);

    DELETE t1
    FROM order_detail t1
    INNER JOIN tmp_removed_order_mi t2 ON t2.menu_item_id = t1.menu_item_id AND t1.order_id = pOrderId;

    UPDATE order_item t1
        INNER JOIN (SELECT order_id, SUM(amount) AS subtotal
        FROM order_detail
        WHERE order_id = pOrderId
        GROUP BY order_id) t2 ON t1.order_id = t2.order_id
    SET t1.amount_subtotal = t2.subtotal,
        t1.amount_total    = IF(t1.discount > 0, t2.subtotal * (1 - t1.discount / 100), t2.subtotal);

    -- get session_id
    SELECT admin_current_session_id INTO vSessionId
    FROM order_table t1
    INNER JOIN order_item t2 ON t2.table_code = t1.table_code AND t2.order_id = pOrderId;

    -- update recommendation log
    UPDATE session_recommendation_log t1
        INNER JOIN tmp_removed_order_mi t2 ON t2.menu_item_id = t1.menu_item_id
    SET t1.action = 'REJECTED'
    WHERE t1.session_id = vSessionId
      AND action = 'ACCEPTED';

    INSERT IGNORE INTO session_recommendation_log(session_id, menu_item_id, action)
    SELECT vSessionId, menu_item_id, 'SHOWN'
    FROM tmp_order_menu_item;

    INSERT IGNORE INTO session_recommendation_log(session_id, menu_item_id, action)
    SELECT vSessionId, menu_item_id, 'ACCEPTED'
    FROM tmp_order_menu_item;

    DROP TABLE IF EXISTS tmp_order_menu_item;
    DROP TABLE IF EXISTS tmp_removed_order_mi;
END
//
