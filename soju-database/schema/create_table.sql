# DROP TABLE IF EXISTS admin_left_menu;
# CREATE TABLE admin_left_menu (
#     id         BIGINT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
#     name       VARCHAR(150) DEFAULT '',
#     icon       VARCHAR(80)  DEFAULT '',
#     link       VARCHAR(255) DEFAULT '',
#     priority   INT          DEFAULT 999,
#     group_id   BIGINT UNSIGNED,
#     updated_at DATETIME     DEFAULT NOW() ON UPDATE NOW(),
#     updated_by VARCHAR(50)  DEFAULT ''
# );
#
# DROP TABLE IF EXISTS admin_left_menu_group;
# CREATE TABLE admin_left_menu_group (
#     id         BIGINT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
#     name       VARCHAR(150) DEFAULT '',
#     priority   INT          DEFAULT 999,
#     updated_at DATETIME     DEFAULT NOW() ON UPDATE NOW(),
#     updated_by VARCHAR(50)  DEFAULT ''
# );

DROP TABLE IF EXISTS system_config;
CREATE TABLE system_config (
    config_key   VARCHAR(255) PRIMARY KEY,
    config_value TEXT,
    updated_at   DATETIME    DEFAULT NOW() ON UPDATE NOW(),
    updated_by   VARCHAR(50) DEFAULT ''
);

DROP TABLE IF EXISTS user_account;
CREATE TABLE user_account (
    user_id    BIGINT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
    username   VARCHAR(50) NOT NULL UNIQUE,
    password   VARCHAR(44) NOT NULL,
    salt       VARCHAR(24) NOT NULL,
    email      VARCHAR(100) UNIQUE,
    role_id      INT UNSIGNED NOT NULL,
    created_at DATETIME     DEFAULT NOW(),
    updated_at DATETIME     DEFAULT NOW() ON UPDATE NOW(),
    updated_by VARCHAR(50)  DEFAULT ''
);

DROP TABLE IF EXISTS user_info;
CREATE TABLE user_info (
    user_id      BIGINT UNSIGNED PRIMARY KEY,
    first_name   VARCHAR(100) DEFAULT '',
    last_name    VARCHAR(100) DEFAULT '',
    phone_number VARCHAR(20)  DEFAULT '',
    status       ENUM ('ACTIVE', 'SUSPENDED', 'INACTIVE') DEFAULT 'ACTIVE',
    role_id      INT UNSIGNED NOT NULL,
    updated_at   DATETIME     DEFAULT NOW() ON UPDATE NOW(),
    updated_by   VARCHAR(50)  DEFAULT ''
);

DROP TABLE IF EXISTS user_role;
CREATE TABLE user_role (
    role_id    INT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
    role_name  ENUM ('SUPER_ADMIN', 'ADMIN', 'STAFF') DEFAULT 'STAFF' UNIQUE,
    role_level TINYINT NOT NULL,
    updated_at DATETIME                               DEFAULT NOW() ON UPDATE NOW(),
    updated_by VARCHAR(50)                            DEFAULT ''
);

DROP TABLE IF EXISTS refresh_token;
CREATE TABLE refresh_token (
    id         VARCHAR(40) PRIMARY KEY,
    user_id    BIGINT UNSIGNED NOT NULL,
    token      VARCHAR(255) NOT NULL,
    iat        DATETIME     NOT NULL,
    exp        DATETIME     NOT NULL,
    updated_at DATETIME     DEFAULT NOW() ON UPDATE NOW(),
    updated_by VARCHAR(50)  DEFAULT '',

    KEY user_id_idx (user_id)
);

DROP TABLE IF EXISTS menu_item;
CREATE TABLE menu_item (
    id           INT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
    name         VARCHAR(255) NOT NULL UNIQUE,
    price        INT UNSIGNED DEFAULT 0,
    is_available BOOLEAN      DEFAULT 1,
    discount     TINYINT      DEFAULT 0,
    rating       TINYINT      DEFAULT -1,
    description  VARCHAR(255) DEFAULT '',
    category_id  INT UNSIGNED NOT NULL,
    image_id     BIGINT UNSIGNED,
    created_at   DATETIME     DEFAULT NOW(),
    updated_at   DATETIME     DEFAULT NOW() ON UPDATE NOW(),
    updated_by   VARCHAR(50)  DEFAULT ''
);

DROP TABLE IF EXISTS category;
CREATE TABLE category (
    id          INT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
    name        VARCHAR(100) DEFAULT '' UNIQUE,
    description VARCHAR(255) DEFAULT '',
    updated_at  DATETIME     DEFAULT NOW() ON UPDATE NOW(),
    updated_by  VARCHAR(50)  DEFAULT ''
);

DROP TABLE IF EXISTS image;
CREATE TABLE image (
    id         BIGINT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
    name       VARCHAR(50) DEFAULT '' UNIQUE,
    size       INT          DEFAULT 0,
    resolution VARCHAR(20)  DEFAULT '',
    updated_at DATETIME     DEFAULT NOW() ON UPDATE NOW(),
    updated_by VARCHAR(50)  DEFAULT ''
);

DROP TABLE IF EXISTS order_item;
CREATE TABLE order_item (
    order_id        BIGINT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
    table_code      VARCHAR(50)                                             DEFAULT '',
    status          ENUM ('CONFIRMED', 'COMPLETED', 'CANCELLED', 'REMOVED') DEFAULT 'CONFIRMED',
    order_date      DATETIME                                                DEFAULT NOW(),
    discount        TINYINT                                                 DEFAULT 0,
    amount_subtotal INT UNSIGNED                                            DEFAULT 0,
    amount_total    INT UNSIGNED                                            DEFAULT 0,
    payment_status  ENUM ('UNPAID', 'CASH', 'MOMO', 'BANK_TRANSFER')        DEFAULT 'UNPAID',
    notes           TEXT,
    updated_at      DATETIME                                                DEFAULT NOW() ON UPDATE NOW(),
    updated_by      VARCHAR(50)                                             DEFAULT ''
);

DROP TABLE IF EXISTS order_detail;
CREATE TABLE order_detail (
    order_id     BIGINT UNSIGNED NOT NULL,
    menu_item_id INT UNSIGNED    NOT NULL,
    price        INT UNSIGNED DEFAULT 0,
    quantity     INT UNSIGNED DEFAULT 0,
    amount       INT UNSIGNED DEFAULT 0,
    updated_at   DATETIME     DEFAULT NOW() ON UPDATE NOW(),
    updated_by   VARCHAR(50)  DEFAULT '',

    PRIMARY KEY (order_id, menu_item_id)
);

DROP TABLE IF EXISTS order_table;
CREATE TABLE order_table (
    table_code               VARCHAR(50) PRIMARY KEY,
    table_map_id             VARCHAR(20)                                 DEFAULT '',
    status                   ENUM ('AVAILABLE', 'SERVED', 'UNAVAILABLE') DEFAULT 'AVAILABLE',
    admin_current_session_id BIGINT UNSIGNED,
    updated_at               DATETIME                                    DEFAULT NOW() ON UPDATE NOW(),
    updated_by               VARCHAR(50)                                 DEFAULT ''
);

DROP TABLE IF EXISTS menu_feature;
CREATE TABLE menu_feature (
    feature_id   INT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
    code VARCHAR(50) UNIQUE NOT NULL,
    name VARCHAR(100)       NOT NULL
);

DROP TABLE IF EXISTS menu_feature_value;
CREATE TABLE menu_feature_value (
    feature_value_id INT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
    feature_id       INT UNSIGNED NOT NULL,
    value_code       VARCHAR(50)  NOT NULL,
    name             VARCHAR(100) NOT NULL,
    score            TINYINT DEFAULT 0,
    UNIQUE (feature_id, value_code)
);

DROP TABLE IF EXISTS feature_similarity;
CREATE TABLE feature_similarity (
    feature_code   VARCHAR(50),
    from_value     VARCHAR(50),
    to_value       VARCHAR(50),
    score          FLOAT,
    PRIMARY KEY (feature_code, from_value, to_value)
);

DROP TABLE IF EXISTS menu_item_feature;
CREATE TABLE menu_item_feature (
    menu_item_id     INT UNSIGNED NOT NULL,
    feature_value_id INT UNSIGNED NOT NULL,
    PRIMARY KEY (menu_item_id, feature_value_id)
);

DROP TABLE IF EXISTS menu_item_ngram;
CREATE TABLE menu_item_ngram (
    menu_item_id BIGINT,
    ngram        VARCHAR(100),
    n            TINYINT,   -- 2 or 3
    PRIMARY KEY (menu_item_id, ngram),
    INDEX idx_ngram (ngram)
);

DROP TABLE IF EXISTS menu_item_highlight;
CREATE TABLE menu_item_highlight (
    menu_item_id INT UNSIGNED PRIMARY KEY,
    priority     TINYINT                 DEFAULT 0,
    start_time   DATETIME                DEFAULT NULL,
    end_time     DATETIME                DEFAULT NULL,
    source       ENUM ('ADMIN','SYSTEM') DEFAULT 'ADMIN',
    updated_at   DATETIME                DEFAULT NOW() ON UPDATE NOW(),
    updated_by   VARCHAR(50)             DEFAULT ''
);

DROP TABLE IF EXISTS table_session;
CREATE TABLE table_session (
    session_id     BIGINT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
    table_code     VARCHAR(50),
    started_at     DATETIME DEFAULT NOW(),
    last_active_at DATETIME DEFAULT NOW()
);

DROP TABLE IF EXISTS session_feature_log;
CREATE TABLE session_feature_log (
    id           BIGINT PRIMARY KEY AUTO_INCREMENT,
    session_id   BIGINT UNSIGNED,
    feature_code VARCHAR(50),
    value_code   VARCHAR(50),
    confidence   TINYINT  DEFAULT 100,
    updated_at   DATETIME DEFAULT NOW()
);

DROP TABLE IF EXISTS session_recommendation_log;
CREATE TABLE session_recommendation_log (
    id           BIGINT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
    session_id   BIGINT UNSIGNED,
    menu_item_id INT UNSIGNED,
    action       ENUM ('SHOWN','ACCEPTED','REJECTED'),
    created_at   DATETIME DEFAULT NOW(),
    UNIQUE (session_id, menu_item_id, action),
    INDEX idx_action (action),
    INDEX idx_time (created_at)
);

DROP TABLE IF EXISTS menu_item_popularity;
CREATE TABLE menu_item_popularity (
    menu_item_id INT UNSIGNED,
    time_slot    VARCHAR(20),
    total_count  INT DEFAULT 0,
    PRIMARY KEY (menu_item_id, time_slot)
);

DROP TABLE IF EXISTS menu_set_item_stat;
CREATE TABLE menu_set_item_stat (
    main_item_id INT UNSIGNED,
    side_item_id INT UNSIGNED,
    time_slot    VARCHAR(20),
    count        INT DEFAULT 0,
    PRIMARY KEY (main_item_id, side_item_id, time_slot)
);
