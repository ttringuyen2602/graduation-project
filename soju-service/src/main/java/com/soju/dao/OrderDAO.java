package com.soju.dao;

import com.soju.model.GuestSession;
import com.soju.model.order.CreatedOrderRequest;
import com.soju.model.order.MenuItemOrder;
import lombok.RequiredArgsConstructor;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.namedparam.MapSqlParameterSource;
import org.springframework.jdbc.core.namedparam.NamedParameterJdbcTemplate;
import org.springframework.jdbc.core.namedparam.SqlParameterSource;
import org.springframework.jdbc.support.GeneratedKeyHolder;
import org.springframework.jdbc.support.KeyHolder;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalTime;
import java.util.List;
import java.util.Optional;
import java.util.stream.IntStream;

@Repository
@RequiredArgsConstructor
public class OrderDAO {
    final NamedParameterJdbcTemplate namedJdbc;
    final JdbcTemplate jdbc;
    final GuestSession session;

    @Transactional
    public Long createOrder(CreatedOrderRequest request) {
        KeyHolder keyHolder = new GeneratedKeyHolder();

        namedJdbc.update("""
            INSERT INTO order_item (
                table_code,
                status,
                payment_status,
                notes,
                updated_by
            )
            VALUES (
                :tableCode,
                'CONFIRMED',
                'UNPAID',
                :notes,
                :updatedBy
            );
            """,
            new MapSqlParameterSource()
                .addValue("tableCode", session.getTableCode())
                .addValue("notes", request.getNotes())
                .addValue("updatedBy", "SYSTEM"),
            keyHolder
        );

        Long orderId = Optional.ofNullable(keyHolder.getKey()).orElse(0L).longValue();

        namedJdbc.batchUpdate("""
            INSERT INTO order_detail (order_id, menu_item_id, price, quantity, amount, updated_by)
            SELECT :orderId, :menuItemId, price, :quantity, price * :quantity, :updatedBy
            FROM menu_item
            WHERE id = :menuItemId
            """,
            request.getMenuItemOrders().stream()
                .map(o -> new MapSqlParameterSource()
                    .addValue("orderId", orderId)
                    .addValue("menuItemId", o.getMenuItemId())
                    .addValue("quantity", o.getQuantity())
                    .addValue("updatedBy", "SYSTEM")
                ).toList().toArray(SqlParameterSource[]::new)
        );

        // update subtotal/total
        jdbc.update("""
            UPDATE order_item t1
            INNER JOIN (
                SELECT order_id, SUM(amount) AS subtotal
                FROM order_detail
                WHERE order_id = ?
            ) t2 ON t1.order_id = t2.order_id
            SET t1.amount_subtotal = t2.subtotal,
                t1.amount_total = t2.subtotal
            """,
            orderId
        );

        return orderId;
    }

    @Transactional
    public void updateMenuItemStatistics(CreatedOrderRequest request) {
        namedJdbc.batchUpdate("""
            INSERT INTO menu_item_popularity(menu_item_id, time_slot, total_count)
            VALUES(:menuItemId, :timeSlot, :quantity)
            ON DUPLICATE KEY UPDATE total_count = total_count + :quantity
            """,
            request.getMenuItemOrders().stream()
                .map(o -> new MapSqlParameterSource()
                    .addValue("menuItemId", o.getMenuItemId())
                    .addValue("timeSlot", getCurrentTimeSlot())
                    .addValue("quantity", o.getQuantity())
                )
                .toArray(SqlParameterSource[]::new)
        );

        List<Long> menuIds = request.getMenuItemOrders().stream()
            .map(MenuItemOrder::getMenuItemId)
            .sorted()
            .toList();

        record Pair(Long first, Long second) {}

        List<Pair> pairs = IntStream.range(0, menuIds.size())
            .boxed()
            .flatMap(i -> IntStream.range(i + 1, menuIds.size())
                .mapToObj(j -> new Pair(menuIds.get(i), menuIds.get(j)))
            )
            .toList();

        namedJdbc.batchUpdate("""
            INSERT INTO menu_set_item_stat(main_item_id, side_item_id, time_slot, count)
            VALUES(:itemA, :itemB, :timeSlot, 1)
            ON DUPLICATE KEY UPDATE count = count + 1
            """,
            pairs.stream()
                .map(p -> new MapSqlParameterSource()
                    .addValue("itemA", p.first())
                    .addValue("itemB", p.second())
                    .addValue("timeSlot", getCurrentTimeSlot())
                )
                .toArray(SqlParameterSource[]::new)
        );
    }

    @Transactional
    public void updateSessionRecommendation(CreatedOrderRequest request) {
        List<Long> menuIds = request.getMenuItemOrders().stream()
            .map(MenuItemOrder::getMenuItemId)
            .toList();

        namedJdbc.batchUpdate("""
            INSERT IGNORE INTO session_recommendation_log(session_id, menu_item_id, action, created_at)
            VALUES (:sessionId, :menuItemId, 'SHOWN', NOW()),
                   (:sessionId, :menuItemId, 'ACCEPTED', NOW())
            """,
            menuIds.stream()
                .map(menuId -> new MapSqlParameterSource()
                    .addValue("sessionId", session.getSessionId())
                    .addValue("menuItemId", menuId)
                )
                .toArray(SqlParameterSource[]::new)
        );

        namedJdbc.update("""
            INSERT INTO session_recommendation_log(session_id, menu_item_id, action, created_at)
            SELECT :sessionId, s.menu_item_id, 'REJECTED', NOW()
            FROM (
                SELECT DISTINCT menu_item_id
                FROM session_recommendation_log
                WHERE session_id = :sessionId
                  AND action = 'SHOWN'
            ) s
            WHERE s.menu_item_id NOT IN (:menuIds)
            """,
            new MapSqlParameterSource()
                .addValue("sessionId", session.getSessionId())
                .addValue("menuIds", menuIds)
        );
    }

    public String getCurrentTimeSlot() {
        LocalTime now = LocalTime.now();

        if (now.isAfter(LocalTime.of(5, 0)) && now.isBefore(LocalTime.of(10, 0))) {
            return "BREAKFAST";
        } else if (now.isAfter(LocalTime.of(10, 0)) && now.isBefore(LocalTime.of(14, 0))) {
            return "LUNCH";
        } else if (now.isAfter(LocalTime.of(14, 0)) && now.isBefore(LocalTime.of(22, 0))) {
            return "DINNER";
        } else {
            return "LATE_NIGHT";
        }
    }
}
