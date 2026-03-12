DELIMITER //
DROP PROCEDURE IF EXISTS up_getRSMenuItemByFeature //
CREATE PROCEDURE up_getRSMenuItemByFeature(
    IN pFeatures JSON,
    IN pNgrams JSON
)
BEGIN
    /* cleanup */
    DROP TEMPORARY TABLE IF EXISTS feature_scored_tmp;
    DROP TEMPORARY TABLE IF EXISTS keyword_raw_tmp;
    DROP TEMPORARY TABLE IF EXISTS keyword_scored_tmp;
    DROP TEMPORARY TABLE IF EXISTS combined_tmp;
    DROP TEMPORARY TABLE IF EXISTS ranked_tmp;

    /* Feature score */
    CREATE TEMPORARY TABLE feature_scored_tmp ENGINE = MEMORY AS
    SELECT mi.id,
           mi.name,
           mi.price,
           mi.is_available,
           mi.discount,
           mi.rating,
           mi.description,
           mi.category_id,
           c.name AS category_name,
           mi.image_id,
           i.name AS image_path,
           COALESCE(
               SUM(
                   mfv.score
                   * jt.confidence / 100
                   * IFNULL(fs.score, 1)
               ), 0
           ) AS feature_score
    FROM menu_item mi
    LEFT JOIN menu_item_feature mif ON mif.menu_item_id = mi.id
    LEFT JOIN menu_feature_value mfv ON mfv.feature_value_id = mif.feature_value_id
    LEFT JOIN menu_feature mf ON mf.feature_id = mfv.feature_id
    LEFT JOIN JSON_TABLE(
        pFeatures,
        '$[*]'
        COLUMNS (
            feature_code VARCHAR(50) PATH '$.featureCode',
            value_code   VARCHAR(50) PATH '$.valueCode',
            confidence   INT         PATH '$.confidence'
        )
    ) jt
        ON jt.feature_code = mf.code
       AND jt.value_code   = mfv.value_code
    LEFT JOIN feature_similarity fs
        ON fs.feature_code = jt.feature_code
       AND fs.from_value  = jt.value_code
       AND fs.to_value    = mfv.value_code
    LEFT JOIN category c ON c.id = mi.category_id
    LEFT JOIN image i ON i.id = mi.image_id
    GROUP BY mi.id;

    /* Keyword ngram score (ANTI-APPLY) */
    CREATE TEMPORARY TABLE keyword_raw_tmp ENGINE = MEMORY AS
    SELECT mi.id,
           LEAST(
               MAX(
                   CASE
                       WHEN mig.n = 3 THEN 25
                       WHEN mig.n = 2 THEN 10
                   END
               ) * COUNT(DISTINCT mig.ngram),
               80
           ) AS keyword_score
    FROM JSON_TABLE(
        pNgrams,
        '$[*]'
        COLUMNS (
            keyword VARCHAR(100) PATH '$.keyword',
            ngrams  JSON          PATH '$.ngrams'
        )
    ) kg
    INNER JOIN JSON_TABLE(
        kg.ngrams,
        '$[*]'
        COLUMNS (
            ngram VARCHAR(100) PATH '$'
        )
    ) kw
    INNER JOIN menu_item_ngram mig
        ON mig.ngram COLLATE utf8mb4_0900_ai_ci
         = kw.ngram  COLLATE utf8mb4_0900_ai_ci
    INNER JOIN menu_item mi
        ON mi.id = mig.menu_item_id
    GROUP BY mi.id;

    /* name match */
    INSERT INTO keyword_raw_tmp (id, keyword_score)
    SELECT mi.id, 5 AS keyword_score
    FROM JSON_TABLE(
        pNgrams,
        '$[*]'
        COLUMNS (
            keyword VARCHAR(100) PATH '$.keyword'
        )
    ) k
    INNER JOIN menu_item mi
        ON mi.name COLLATE utf8mb4_0900_ai_ci
        LIKE CONCAT('%', k.keyword, '%')
    GROUP BY mi.id
    LIMIT 4;

    /* Keyword scored */
    CREATE TEMPORARY TABLE keyword_scored_tmp ENGINE = MEMORY AS
    SELECT id, MAX(keyword_score) AS keyword_score FROM keyword_raw_tmp GROUP BY id;

    /* Combine score */
    CREATE TEMPORARY TABLE combined_tmp ENGINE = MEMORY AS
    SELECT fs.*,
           COALESCE(ks.keyword_score, 0) AS keyword_score,
           MAX(
               CASE
                   WHEN mf.code = 'MEAL_TYPE'
                   THEN mfv.value_code
               END
           ) AS meal_type_code,
           fs.feature_score
           + COALESCE(ks.keyword_score, 0) AS final_score
    FROM feature_scored_tmp fs
    LEFT JOIN keyword_scored_tmp ks ON ks.id = fs.id
    LEFT JOIN menu_item_feature mif ON mif.menu_item_id = fs.id
    LEFT JOIN menu_feature_value mfv ON mfv.feature_value_id = mif.feature_value_id
    LEFT JOIN menu_feature mf ON mf.feature_id = mfv.feature_id
    GROUP BY fs.id;

    /* Ranked */
    CREATE TEMPORARY TABLE ranked_tmp ENGINE = MEMORY AS
    SELECT c.*,
           ROW_NUMBER() OVER (
               PARTITION BY c.meal_type_code
               ORDER BY c.final_score DESC
           ) AS meal_type_rank
    FROM combined_tmp c;

    /* Final result */
    SELECT *
    FROM ranked_tmp
    WHERE meal_type_code = 'MAIN'
       OR (
           meal_type_code IN ('SOUP', 'SIDE', 'DESSERT', 'DRINK')
           AND JSON_LENGTH(pNgrams) > 0
           AND keyword_score > 0
           AND (
               (meal_type_code = 'SOUP'    AND meal_type_rank <= 4)
            OR (meal_type_code = 'SIDE'    AND meal_type_rank <= 2)
            OR (meal_type_code = 'DESSERT' AND meal_type_rank <= 2)
            OR (meal_type_code = 'DRINK'   AND meal_type_rank <= 2)
           )
       )
    ORDER BY final_score DESC
    LIMIT 20;

END //
