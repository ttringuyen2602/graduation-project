package com.soju.controller;

import com.soju.model.AdminLeftMenu;
import com.soju.model.ApiResponse;
import lombok.RequiredArgsConstructor;
import lombok.extern.java.Log;
import org.springframework.dao.DataAccessException;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.logging.Level;


// Unused Controller
@RestController
@RequestMapping("/left-menu")
@RequiredArgsConstructor
@Log
public class LeftMenuController {
    final JdbcTemplate jdbc;

    @GetMapping("/list-item")
    ApiResponse getListItem() {
        try {
            var result = jdbc.query("""
                    SELECT alm.id,
                           alm.name,
                           alm.icon,
                           alm.link,
                           alm.priority,
                           almg.name     AS groupName,
                           almg.priority AS groupPriority
                    FROM admin_left_menu alm
                    LEFT JOIN admin_left_menu_group almg ON almg.id = alm.group_id
                    ORDER BY priority, groupPriority, name;
                    """,
                (rs, i) -> new AdminLeftMenu(rs)
            );

            return new ApiResponse(true, "", result);
        } catch (DataAccessException e) {
            log.log(Level.WARNING, "soju-admin-service >> LeftMenuController >> getListItem() >> Exception: ", e);
            return new ApiResponse(false, "Internal error!", "");
        }
    }
}
