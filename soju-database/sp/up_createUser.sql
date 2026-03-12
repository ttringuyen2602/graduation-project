DELIMITER //
DROP PROCEDURE IF EXISTS up_createUser //
CREATE PROCEDURE up_createUser(
    pUsername VARCHAR(50),
    pPassword VARCHAR(44),
    pSalt VARCHAR(24),
    pEmail VARCHAR(255),
    pFirstName VARCHAR(50),
    pLastName VARCHAR(50),
    pPhoneNumber VARCHAR(20),
    pStatus VARCHAR(20),
    pRoleName VARCHAR(20),
    pUpdatedBy VARCHAR(50)
)
BEGIN
    DECLARE vRoldId INT UNSIGNED;

    SELECT role_id INTO vRoldId FROM user_role WHERE role_name = pRoleName;

    INSERT INTO user_account (username, email, role_id, password, salt, updated_by)
    VALUES (pUsername, pEmail, vRoldId, pPassword, pSalt, pUpdatedBy);


    INSERT INTO user_info (user_id, first_name, last_name, phone_number, status, role_id, updated_by)
    VALUES (LAST_INSERT_ID(), pFirstName, pLastName, pPhoneNumber, pStatus, vRoldId, pUpdatedBy);
END
//
