package com.soju.controller;

import com.soju.model.ApiResponse;
import com.soju.model.MenuItem;
import com.soju.service.MenuService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/menus")
@RequiredArgsConstructor
public class MenuItemController {
    private final MenuService menuService;

    @GetMapping
    public ApiResponse getAllMenuItems() {
        List<MenuItem> menuItems = menuService.getAllMenuItems();
        return new ApiResponse(true, "Success", menuItems);
    }

    @GetMapping("/{id}")
    public ApiResponse getMenuItem(@PathVariable Long id) {
        MenuItem menuItem = menuService.getMenuItem(id);
        return new ApiResponse(true, "Success", menuItem);
    }

    @PostMapping
    public ApiResponse createMenuItem(@RequestBody MenuItem menuItem) {
        menuService.createMenuItem(menuItem);
        return new ApiResponse(true, "Menu item created successfully", null);
    }

    @PutMapping("/{id}")
    public ApiResponse updateMenuItem(@PathVariable Long id, @RequestBody MenuItem menuItem) {
        menuService.updateMenuItem(id, menuItem);
        return new ApiResponse(true, "Menu item updated successfully", null);
    }

    @DeleteMapping("/{id}")
    public ApiResponse deleteMenuItem(@PathVariable Long id) {
        menuService.deleteMenuItem(id);
        return new ApiResponse(true, "Menu item deleted successfully", null);
    }
}
