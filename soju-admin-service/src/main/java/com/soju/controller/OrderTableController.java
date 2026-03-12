package com.soju.controller;

import com.soju.model.UserSession;
import com.soju.exception.BusinessException;
import com.soju.model.ApiResponse;
import com.soju.util.SQLUtil;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.RequiredArgsConstructor;
import org.springframework.dao.DuplicateKeyException;
import org.springframework.http.HttpStatus;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.web.bind.annotation.*;

import java.sql.ResultSet;

@RestController
@RequestMapping("/tables")
@RequiredArgsConstructor
public class OrderTableController {

    final JdbcTemplate jdbc;
    final UserSession userSession;

    @GetMapping
    public ApiResponse getTableList() {
        var result = jdbc.query("SELECT table_code, status FROM order_table", (rs, rowNum) -> new OrderTable(rs));
        return new ApiResponse(true, "Success", result);
    }

    @PostMapping
    public ApiResponse addNewOrderTable(@RequestBody String tableCode) {
        try {
            jdbc.update("INSERT INTO order_table (table_code, updated_by) VALUES (?, ?)", tableCode, userSession.getProfile().getUsername());
        } catch (DuplicateKeyException e) {
            throw new BusinessException("Table already exists", HttpStatus.CONFLICT);
        }
        return new ApiResponse(true, "Created successfully", "");
    }

    @DeleteMapping
    public ApiResponse deleteOrderTable(@RequestBody String tableCode) {
        jdbc.update("DELETE FROM order_table WHERE table_code = ?", tableCode);
        return new ApiResponse(true, "Deleted successfully", "");
    }

    @Data
    @NoArgsConstructor
    public static class OrderTable {
        private String tableCode;
        private String status;

        public OrderTable(ResultSet rs) {
            tableCode = SQLUtil.getResult(rs, "table_code", String.class);
            status = SQLUtil.getResult(rs, "status", String.class);
        }
    }
}
