DELIMITER //
DROP PROCEDURE IF EXISTS up_updateMenuItem //
CREATE PROCEDURE up_updateMenuItem(
    pId INT UNSIGNED,
    pName VARCHAR(255),
    pPrice INT UNSIGNED,
    pIsAvailable TINYINT,
    pDiscount TINYINT,
    pDescription VARCHAR(255),
    pCategoryId INT UNSIGNED,
    pImageId BIGINT UNSIGNED,
    pUpdatedBy VARCHAR(50)
)
BEGIN
    DECLARE vImageId INT UNSIGNED;
    DECLARE vImageName VARCHAR(50) DEFAULT '';

    SELECT image_id INTO vImageId FROM menu_item WHERE id = pId;
    SELECT name INTO vImageName FROM image WHERE id = vImageId;

    IF pImageId <> vImageId THEN
        DELETE FROM image WHERE id = vImageId;
    END IF;

    UPDATE menu_item
    SET name         = pName,
        price        = pPrice,
        is_available = pIsAvailable,
        discount     = pDiscount,
        description  = pDescription,
        category_id  = pCategoryId,
        image_id     = pImageId,
        updated_by   = pUpdatedBy
    WHERE id = pId;

    SELECT vImageName;
END
//
