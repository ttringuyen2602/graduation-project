DELIMITER //
DROP PROCEDURE IF EXISTS up_deleteMenuItem //
CREATE PROCEDURE up_deleteMenuItem(pId INT UNSIGNED)
BEGIN
    DECLARE vImageId INT UNSIGNED;
    DECLARE vImageName VARCHAR(50) DEFAULT '';

    SELECT image_id INTO vImageId FROM menu_item WHERE id = pId;
    SELECT name INTO vImageName FROM image WHERE id = vImageId;

    DELETE FROM image WHERE id = vImageId;
    DELETE FROM menu_item WHERE id = pId;

    SELECT vImageName;
END
//
