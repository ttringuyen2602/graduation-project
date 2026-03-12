package com.soju.service;

import com.soju.model.Ngram;
import com.soju.model.UserSession;
import com.soju.exception.BusinessException;
import com.soju.model.MenuItem;
import constant.SystemConfigConstant;
import lombok.RequiredArgsConstructor;
import lombok.SneakyThrows;
import lombok.extern.java.Log;
import org.apache.commons.lang3.StringUtils;
import org.springframework.dao.DataAccessException;
import org.springframework.dao.DuplicateKeyException;
import org.springframework.http.HttpStatus;
import org.springframework.jdbc.core.namedparam.NamedParameterJdbcTemplate;
import org.springframework.stereotype.Service;

import java.nio.file.Files;
import java.nio.file.Paths;
import java.util.*;

@Service
@RequiredArgsConstructor
@Log
public class MenuService {
    private final NamedParameterJdbcTemplate namedJdbc;
    private final UserSession userSession;
    private final SystemConfigService systemConfigService;

    private static final String SELECT_ALL = """
        SELECT mi.id,
               mi.name,
               mi.price,
               mi.is_available,
               mi.discount,
               mi.rating,
               mi.description,
               mi.category_id,
               c.name AS category_name,
               mi.image_id AS image_id,
               i.name AS image_path
        FROM menu_item mi
        LEFT JOIN category c ON c.id = mi.category_id
        LEFT JOIN image i ON i.id = mi.image_id
        ORDER BY mi.created_at
        """;

    private static final String SELECT_BY_ID = """
        SELECT mi.id,
               mi.name,
               mi.price,
               mi.is_available,
               mi.discount,
               mi.rating,
               mi.description,
               mi.category_id,
               c.name AS category_name,
               mi.image_id AS image_id,
               i.name AS image_path
        FROM menu_item mi
        LEFT JOIN category c ON c.id = mi.category_id
        LEFT JOIN image i ON i.id = mi.image_id
        WHERE mi.id = :id
        ORDER BY mi.created_at
        """;

    private static final String INSERT = """
        INSERT INTO menu_item (
            name,
            price,
            is_available,
            discount,
            rating,
            description,
            category_id,
            image_id,
            updated_by
        )
        VALUES (
            :name,
            :price,
            :isAvailable,
            :discount,
            :rating,
            :description,
            :categoryId,
            :imageId,
            :updatedBy
        )
        """;

    private static final String UPDATE = """
        CALL up_updateMenuItem(
            :id,
            :name,
            :price,
            :isAvailable,
            :discount,
            :description,
            :categoryId,
            :imageId,
            :updatedBy
        );
        """;

    private static final String DELETE = "CALL up_deleteMenuItem(:id)";

    public List<MenuItem> getAllMenuItems() {
        try {
            String imgBaseUrl = systemConfigService.getConfig(SystemConfigConstant.IMAGE_BASE_URL);
            var result = namedJdbc.query(SELECT_ALL, (rs, i) -> new MenuItem(rs));
            result.forEach(item -> appendImageBaseUrl(item, imgBaseUrl));
            return result;
        } catch (DataAccessException e) {
            log.severe("Failed to fetch menu items: " + e.getMessage());
            throw new RuntimeException("Failed to fetch menu items", e);
        }
    }

    public MenuItem getMenuItem(Long id) {
        try {
            String imgBaseUrl = systemConfigService.getConfig(SystemConfigConstant.IMAGE_BASE_URL);
            var items = namedJdbc.query(SELECT_BY_ID, Map.of("id", id), (rs, i) -> new MenuItem(rs));

            if (items.isEmpty()) {
                throw new BusinessException(String.format("Menu item not found with id: %s", id), 404);
            }

            var item = items.getFirst();
            appendImageBaseUrl(item, imgBaseUrl);
            return item;
        } catch (DataAccessException e) {
            log.severe("Failed to fetch menu item by id: " + e.getMessage());
            throw new RuntimeException("Failed to fetch menu item", e);
        }
    }

    public void createMenuItem(MenuItem menuItem) {
        try {
            var params = Map.of(
                "name", menuItem.getName(),
                "price", menuItem.getPrice(),
                "isAvailable", menuItem.isAvailable(),
                "discount", menuItem.getDiscount(),
                "rating", menuItem.getRating(),
                "description", menuItem.getDescription(),
                "categoryId", menuItem.getCategoryId(),
                "imageId", menuItem.getImageId(),
                "updatedBy", userSession.getProfile().getUsername()
            );

            int rows = namedJdbc.update(INSERT, params);

            if (rows == 0) {
                throw new BusinessException("Failed to create menu item", 500);
            }
        } catch (DuplicateKeyException e) {
            throw new BusinessException(String.format("Menu item %s already exists", menuItem.getName()), HttpStatus.CONFLICT);
        }
    }

    @SneakyThrows
    public void updateMenuItem(Long id, MenuItem menuItem) {
        var imageName = namedJdbc.queryForList(UPDATE,
            Map.of(
                "id", id,
                "name", menuItem.getName(),
                "price", menuItem.getPrice(),
                "isAvailable", menuItem.isAvailable(),
                "discount", menuItem.getDiscount(),
                "description", menuItem.getDescription(),
                "categoryId", menuItem.getCategoryId(),
                "imageId", menuItem.getImageId(),
                "updatedBy", userSession.getProfile().getUsername()
            ),
            String.class
        ).stream().findFirst().orElse("");

        if (StringUtils.isNotBlank(imageName)) {
            Files.deleteIfExists(Paths.get(systemConfigService.getConfig(SystemConfigConstant.IMAGE_BASE_PATH), imageName));
        }
    }

    @SneakyThrows
    public void deleteMenuItem(Long id) {
        var imageName = namedJdbc.queryForList(DELETE, Map.of("id", id), String.class).stream().findFirst().orElse("");
        if (StringUtils.isNotBlank(imageName)) {
            Files.deleteIfExists(Paths.get(systemConfigService.getConfig(SystemConfigConstant.IMAGE_BASE_PATH), imageName));
        }
    }

    public List<Ngram> buildNgram(String input) {
        String normalized = normalize(input);
        String[] tokens = normalized.split("\\s+");

        List<Ngram> result = new ArrayList<>();
        Set<String> seen = new HashSet<>();

        if (tokens.length == 1 && tokens[0].length() >= 2) {
            return List.of(new Ngram(tokens[0], 0));
        }

        // bigram
        for (int i = 0; i < tokens.length - 1; i++) {
            if (tokens[i].length() < 2 || tokens[i + 1].length() < 2) continue;

            String gram = tokens[i] + " " + tokens[i + 1];
            if (seen.add(gram)) {
                result.add(new Ngram(gram, 2));
            }
        }

        // trigram
        for (int i = 0; i < tokens.length - 2; i++) {
            if (tokens[i].length() < 2 ||
                tokens[i + 1].length() < 2 ||
                tokens[i + 2].length() < 2) continue;

            String gram = tokens[i] + " " + tokens[i + 1] + " " + tokens[i + 2];
            if (seen.add(gram)) {
                result.add(new Ngram(gram, 3));
            }
        }

        return result;
    }

    private String normalize(String s) {
        s = s.toLowerCase();
        s = java.text.Normalizer.normalize(s, java.text.Normalizer.Form.NFD);
        s = s.replaceAll("\\p{M}", "");   // remove accent
        s = s.replaceAll("[^a-z0-9 ]", " ");
        return s.replaceAll("\\s+", " ").trim();
    }

    private void appendImageBaseUrl(MenuItem item, String imgBaseUrl) {
        if (StringUtils.isNotBlank(item.getImagePath())) {
            item.setImagePath(imgBaseUrl + item.getImagePath());
        }
    }
}
