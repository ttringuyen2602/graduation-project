DELIMITER //
DROP PROCEDURE IF EXISTS up_updateUser //
CREATE PROCEDURE up_updateUser(
    pUserId BIGINT UNSIGNED,
    pEmail VARCHAR(255),
    pFirstName VARCHAR(50),
    pLastName VARCHAR(50),
    pPhoneNumber VARCHAR(20),
    pRoleName VARCHAR(20),
    pStatus VARCHAR(20),
    pUpdatedBy VARCHAR(50)
)
BEGIN
    DECLARE vRoldId INT UNSIGNED;

    SELECT role_id INTO vRoldId FROM user_role WHERE role_name = pRoleName;

    UPDATE user_account
    SET email      = pEmail,
        role_id    = vRoldId,
        updated_by = pUpdatedBy
    WHERE user_id = pUserId;


    UPDATE user_info
    SET first_name   = pFirstName,
        last_name    = pLastName,
        phone_number = pPhoneNumber,
        role_id      = vRoldId,
        status       = pStatus,
        updated_by   = pUpdatedBy
    WHERE user_id = pUserId;
END
//
