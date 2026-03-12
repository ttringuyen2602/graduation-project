package com.soju.controller;

import com.soju.model.ApiResponse;
import com.soju.model.Category;
import com.soju.model.MenuItem;
import com.soju.dao.MenuItemDAO;
import com.soju.model.recommendation.RecommendedMenuItem;
import com.soju.service.SystemConfigService;
import constant.SysConConstant;
import lombok.RequiredArgsConstructor;
import lombok.extern.java.Log;
import org.springframework.dao.DataAccessException;
import org.springframework.jdbc.core.namedparam.NamedParameterJdbcTemplate;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.logging.Level;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/menu-item")
@RequiredArgsConstructor
@Log
public class MenuItemController {
    final NamedParameterJdbcTemplate namedJdbc;
    final SystemConfigService systemConfigService;
    final MenuItemDAO menuItemDAO;

    @GetMapping("/get-menu-item-list")
    ApiResponse getMenuItemList() {
        try {
            var result = namedJdbc.query("""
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
                    ORDER BY mi.id""",
                (rs, i) -> new MenuItem(rs)
            );


            result.forEach(x -> x.setImagePath(systemConfigService.getConfig(SysConConstant.IMAGE_BASE_URL) + x.getImagePath()));

            var popularIds = menuItemDAO.getPopularityMenuItem()
                .stream()
                .map(RecommendedMenuItem::getMenuItemId)
                .collect(Collectors.toSet());

            var recommendedCates = result.stream()
                .filter(x -> popularIds.contains(x.getId()))
                .map(x -> x.withCategoryId(0).withCategoryName("Món Nổi Bật"))
                .toList();

            result.addAll(0, recommendedCates);

            return new ApiResponse(true, "", result);
        } catch (DataAccessException e) {
            log.log(Level.WARNING, "soju-service >> CategoryController >> getMenuItemList() >> Exception: ", e);
        }
        return new ApiResponse(false, "Failed to get menu item!", "");
    }

    @GetMapping("/get-category-list")
    ApiResponse getCategoryList() {
        try {
            var result = namedJdbc.query(
                "SELECT id, name, description FROM category ORDER BY id",
                (rs, i) -> new Category(rs)
            );

            return new ApiResponse(true, "", result);
        } catch (DataAccessException e) {
            log.log(Level.WARNING, "soju-service >> MenuItemController >> getCategoryList() >> Exception: ", e);
        }
        return new ApiResponse(false, "Failed to get categories!", "");
    }
}
