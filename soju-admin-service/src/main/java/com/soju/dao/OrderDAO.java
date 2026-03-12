package com.soju.dao;

import com.soju.model.UserSession;
import com.soju.model.order.*;
import com.soju.util.CommonUtil;
import com.soju.util.JSONUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.ResultSetExtractor;
import org.springframework.jdbc.core.namedparam.MapSqlParameterSource;
import org.springframework.jdbc.core.namedparam.NamedParameterJdbcTemplate;
import org.springframework.jdbc.core.namedparam.SqlParameterSource;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalTime;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.IntStream;

@Repository
@RequiredArgsConstructor
public class OrderDAO {
    final NamedParameterJdbcTemplate namedJdbc;
    final JdbcTemplate jdbc;
    final UserSession userSession;
    final JSONUtil jsonUtil;

    public List<Order> getOrderList() {
        return jdbc.query("""
            SELECT t1.order_id,
                   t1.table_code,
                   t1.status,
                   t1.order_date,
                   t1.discount,
                   t1.amount_subtotal,
                   t1.amount_total,
                   t1.payment_status,
                   t1.notes,
                   t2.menu_item_id,
                   t2.price,
                   t2.quantity,
                   t2.amount
            FROM order_item t1
            INNER JOIN order_detail t2 ON t2.order_id = t1.order_id
            WHERE t1.status IN ('CONFIRMED')
            """, orderExtractor());
    }

    public int getTotalInvoices() {
        return jdbc.queryForList(
            "SELECT COUNT(1) FROM order_item WHERE status IN ('COMPLETED', 'CANCELLED')",
            Integer.class
        ).stream().findFirst().orElse(0);
    }

    public List<Order> getInvoiceList(int pageNum, int pageSize) {
        return jdbc.query("""
            SELECT t1.order_id,
                   t1.table_code,
                   t1.status,
                   t1.order_date,
                   t1.discount,
                   t1.amount_subtotal,
                   t1.amount_total,
                   t1.payment_status,
                   t1.notes,
                   t2.menu_item_id,
                   t2.price,
                   t2.quantity,
                   t2.amount
            FROM order_item t1
            INNER JOIN order_detail t2 ON t2.order_id = t1.order_id
            WHERE t1.status IN ('COMPLETED', 'CANCELLED')
            LIMIT ? OFFSET ?
            """,
            orderExtractor(),
            pageSize,
            (pageNum - 1) * pageSize
        );
    }

    @Transactional
    public void createOrder(CreatedOrderRequest request) {
        namedJdbc.update("""
            CALL up_createOrder(
                 :tableCode,
                 :discount,
                 :notes,
                 :orderMenuItems,
                 :updatedBy
            )""",
            new MapSqlParameterSource()
                .addValue("tableCode", request.getTableCode())
                .addValue("discount", request.getDiscount())
                .addValue("notes", request.getNotes())
                .addValue("orderMenuItems", jsonUtil.stringify(request.getOrderMenuItems()))
                .addValue("updatedBy", userSession.getProfile().getUsername())
        );
    }

    public void updateOrder(UpdatedOrderRequest body) {
        namedJdbc.update("""
            CALL up_updateOrder(
                 :orderId,
                 :tableCode,
                 :status,
                 :discount,
                 :paymentStatus,
                 :notes,
                 :orderMenuItems,
                 :updatedBy
            )""",
            new MapSqlParameterSource()
                .addValue("orderId", body.getOrderId())
                .addValue("tableCode", body.getTableCode())
                .addValue("status", body.getStatus())
                .addValue("discount", body.getDiscount())
                .addValue("paymentStatus", body.getPaymentStatus())
                .addValue("notes", body.getNotes())
                .addValue("orderMenuItems", jsonUtil.stringify(body.getOrderMenuItems()))
                .addValue("updatedBy", userSession.getProfile().getUsername())
        );
    }

    public void cancelOrder(Long orderId) {
        jdbc.update("UPDATE order_item SET status = 'CANCELLED' WHERE order_id = ?", orderId);
        jdbc.update("""
            UPDATE session_recommendation_log t1
                INNER JOIN order_detail t2 ON t2.menu_item_id = t1.menu_item_id
                INNER JOIN order_item t3 ON t3.order_id = t2.order_id
                INNER JOIN order_table t4 ON t4.table_code = t3.table_code
            SET t1.action = 'REJECTED'
            WHERE t1.session_id = t4.admin_current_session_id
              AND t1.action = 'ACCEPTED'
              AND t3.order_id = ?;
        """, orderId);
    }

    public void deleteOrder(Long orderId) {
        jdbc.update("UPDATE order_item SET status = 'REMOVED' WHERE order_id = ?", orderId);
        jdbc.update("""
            UPDATE session_recommendation_log t1
                INNER JOIN order_detail t2 ON t2.menu_item_id = t1.menu_item_id
                INNER JOIN order_item t3 ON t3.order_id = t2.order_id
                INNER JOIN order_table t4 ON t4.table_code = t3.table_code
            SET t1.action = 'REJECTED'
            WHERE t1.session_id = t4.admin_current_session_id
              AND t1.action = 'ACCEPTED'
              AND t3.order_id = ?;
        """, orderId);
    }

    @Transactional
    public void updateMenuItemStatistics(List<OrderMenuItem> orderMenuItems) {
        List<Long> menuIds = orderMenuItems.stream()
            .map(OrderMenuItem::getMenuItemId)
            .sorted()
            .toList();

        namedJdbc.batchUpdate("""
            INSERT INTO menu_item_popularity(menu_item_id, time_slot, total_count)
            VALUES(:menuItemId, :timeSlot, :quantity)
            ON DUPLICATE KEY UPDATE total_count = total_count + :quantity
            """,
            orderMenuItems.stream()
                .map(o -> new MapSqlParameterSource()
                    .addValue("menuItemId", o.getMenuItemId())
                    .addValue("timeSlot", CommonUtil.getCurrentTimeSlot())
                    .addValue("quantity", o.getQuantity())
                )
                .toArray(SqlParameterSource[]::new)
        );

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
                    .addValue("timeSlot", CommonUtil.getCurrentTimeSlot())
                )
                .toArray(SqlParameterSource[]::new)
        );
    }

    private ResultSetExtractor<List<Order>> orderExtractor() {
        return rs -> {
            Map<Long, Order> map = new LinkedHashMap<>();

            while (rs.next()) {
                long orderId = rs.getLong("order_id");

                Order order = map.computeIfAbsent(orderId, id -> {
                    Order o = new Order(rs);
                    o.setOrderDetail(new ArrayList<>());
                    return o;
                });

                OrderDetail detail = new OrderDetail(rs);
                order.getOrderDetail().add(detail);
            }

            return new ArrayList<>(map.values());
        };
    }
}
