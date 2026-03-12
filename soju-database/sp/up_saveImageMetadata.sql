DELIMITER //
DROP PROCEDURE IF EXISTS up_saveImageMetadata //
CREATE PROCEDURE up_saveImageMetadata(
    pName VARCHAR(255),
    pSize INT,
    pResolution VARCHAR(20),
    pUpdatedBy VARCHAR(50)
)
BEGIN
    INSERT INTO image (name, size, resolution, updated_by)
    VALUES (pName, pSize, pResolution, pUpdatedBy);

    SELECT LAST_INSERT_ID();
END
//
