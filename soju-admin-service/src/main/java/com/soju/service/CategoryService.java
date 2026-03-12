package com.soju.service;

import com.soju.model.UserSession;
import com.soju.exception.BusinessException;
import com.soju.model.Category;
import lombok.RequiredArgsConstructor;
import lombok.extern.java.Log;
import org.springframework.dao.DataAccessException;
import org.springframework.dao.DuplicateKeyException;
import org.springframework.http.HttpStatus;
import org.springframework.jdbc.core.namedparam.NamedParameterJdbcTemplate;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
@Log
public class CategoryService {
    private final NamedParameterJdbcTemplate namedJdbc;
    private final UserSession userSession;

    private static final String SELECT_ALL = """
        SELECT id, name, description
        FROM category
        ORDER BY id
        """;

    private static final String SELECT_BY_ID = """
        SELECT id, name, description
        FROM category
        WHERE id = :id
        """;

    private static final String INSERT = """
        INSERT INTO category (name, description, updated_by)
        VALUES (:name, :description, :updatedBy)
        """;

    private static final String UPDATE = """
        UPDATE category
        SET name = :name,
            description = :description,
            updated_by = :updatedBy
        WHERE id = :id
        """;

    private static final String DELETE = """
        DELETE FROM category WHERE id = :id
        """;

    public List<Category> getAllCategories() {
        try {
            return namedJdbc.query(SELECT_ALL, (rs, i) -> new Category(rs));
        } catch (DataAccessException e) {
            log.severe("Failed to fetch categories: " + e.getMessage());
            throw new RuntimeException("Failed to fetch categories", e);
        }
    }

    public Category getCategoryById(Long id) {
        var result = namedJdbc.query(SELECT_BY_ID,
            Map.of("id", id),
            (rs, i) -> new Category(rs));

        if (result.isEmpty()) {
            throw new BusinessException(String.format("Category not found with id: %s", id), 404);
        }

        return result.getFirst();
    }

    public void createCategory(Category category) {
        try {
            int rows = namedJdbc.update(INSERT, Map.of(
                "name", category.getName(),
                "description", category.getDescription(),
                "updatedBy", userSession.getProfile().getUsername()
            ));

            if (rows == 0) {
                throw new BusinessException("Failed to create category", 500);
            }
        } catch (DuplicateKeyException e) {
            throw new BusinessException(String.format("Category %s already exists", category.getName()), HttpStatus.CONFLICT);
        }
    }

    public void updateCategory(Long id, Category category) {
        try {
            int rows = namedJdbc.update(UPDATE, Map.of(
                "id", id,
                "name", category.getName(),
                "description", category.getDescription(),
                "updatedBy", userSession.getProfile().getUsername()
            ));

            if (rows == 0) {
                throw new BusinessException(String.format("Category not found with id: %s", id), 404);
            }
        } catch (DuplicateKeyException e) {
            throw new BusinessException(String.format("Category %s already exists", category.getName()), HttpStatus.CONFLICT);
        }
    }

    public void deleteCategory(Long id) {
        int rows = namedJdbc.update(DELETE, Map.of("id", id));

        if (rows == 0) {
            throw new BusinessException(String.format("Category not found with id: %s", id), 404);
        }
    }
}
