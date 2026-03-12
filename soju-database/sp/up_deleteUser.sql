DELIMITER //
DROP PROCEDURE IF EXISTS up_deleteUser //
CREATE PROCEDURE up_deleteUser(pUserId BIGINT UNSIGNED)
BEGIN
    DELETE FROM user_account WHERE user_id = pUserId;
    DELETE FROM user_info WHERE user_id = pUserId;
END
//
