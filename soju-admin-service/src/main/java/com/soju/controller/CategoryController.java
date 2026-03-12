package com.soju.controller;

import com.soju.model.ApiResponse;
import com.soju.model.Category;
import com.soju.service.CategoryService;
import lombok.RequiredArgsConstructor;
import lombok.extern.java.Log;
import org.springframework.dao.DataAccessException;
import org.springframework.web.bind.annotation.*;

import java.util.logging.Level;
import java.util.List;

@RestController
@RequestMapping("/categories")
@RequiredArgsConstructor
@Log
public class CategoryController {
    private final CategoryService categoryService;

    @GetMapping
    public ApiResponse getAllCategories() {
        List<Category> categories = categoryService.getAllCategories();
        return new ApiResponse(true, "Success", categories);
    }

    @GetMapping("/{id}")
    public ApiResponse getCategoryById(@PathVariable Long id) {
        Category category = categoryService.getCategoryById(id);
        return new ApiResponse(true, "Success", category);
    }

    @PostMapping
    public ApiResponse createCategory(@RequestBody Category category) {
        categoryService.createCategory(category);
        return new ApiResponse(true, "Category created successfully", null);
    }

    @PutMapping("/{id}")
    public ApiResponse updateCategory(@PathVariable Long id, @RequestBody Category category) {
        categoryService.updateCategory(id, category);
        return new ApiResponse(true, "Category updated successfully", null);
    }

    @DeleteMapping("/{id}")
    public ApiResponse deleteCategory(@PathVariable Long id) {
        categoryService.deleteCategory(id);
        return new ApiResponse(true, "Category deleted successfully", null);
    }
}
