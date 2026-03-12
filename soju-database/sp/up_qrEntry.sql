DELIMITER //
DROP PROCEDURE IF EXISTS up_qrEntry //
CREATE PROCEDURE up_qrEntry(pTableMapId VARCHAR(20))
BEGIN
    DECLARE vTableCode VARCHAR(50) DEFAULT '';

    SELECT table_code INTO vTableCode FROM order_table WHERE table_map_id = pTableMapId;
    INSERT INTO table_session (table_code) VALUES (vTableCode);
    SELECT LAST_INSERT_ID() AS session_id, vTableCode AS table_code;
END
//
