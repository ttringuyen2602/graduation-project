DELIMITER //
DROP PROCEDURE IF EXISTS up_getRSPopularityScore //
CREATE PROCEDURE up_getRSPopularityScore(pTimeSlot VARCHAR(20))
BEGIN
    DECLARE vMaxCount INT;

    SELECT MAX(total_count) INTO vMaxCount FROM menu_item_popularity WHERE time_slot = pTimeSlot;

    SELECT mip.menu_item_id,
           (
               0.7 * (LOG(1 + mip.total_count) / LOG(1 + vMaxCount))
                   +
               0.3 * IFNULL(MAX(fs.score), 0)
               ) AS popularity_score
    FROM menu_item_popularity mip
    LEFT JOIN menu_item_feature mif ON mip.menu_item_id = mif.menu_item_id
    LEFT JOIN menu_feature_value mfv ON mif.feature_value_id = mfv.feature_value_id
    LEFT JOIN menu_feature mf ON mfv.feature_id = mf.feature_id AND mf.code = 'TIME_OF_DAY'
    LEFT JOIN feature_similarity fs ON fs.feature_code = 'TIME_OF_DAY' AND fs.from_value = mfv.value_code AND fs.to_value = pTimeSlot
    WHERE mip.time_slot = pTimeSlot
    GROUP BY mip.menu_item_id,
             mip.total_count
    ORDER BY popularity_score DESC
    LIMIT 20;
END
//
