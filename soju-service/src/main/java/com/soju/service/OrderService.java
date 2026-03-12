package com.soju.service;

import com.soju.dao.OrderDAO;
import com.soju.model.GuestNotification;
import com.soju.model.GuestSession;
import com.soju.model.order.CreatedOrderRequest;
import com.soju.model.order.Order;
import com.soju.model.order.OrderDetail;
import lombok.RequiredArgsConstructor;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.ResultSetExtractor;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class OrderService {
    final JdbcTemplate jdbc;
    final GuestSession session;
    final HttpService httpService;
    final OrderDAO orderDAO;

    public void createOrder(CreatedOrderRequest request) {
        var orderId = orderDAO.createOrder(request);
        orderDAO.updateMenuItemStatistics(request);
        orderDAO.updateSessionRecommendation(request);

        var body = new GuestNotification(session.getTableCode(), orderId, "CONFIRMED");
        httpService.post("/internal/guest-notify", body, String.class, null);
    }

    public List<Order> getCheckoutOrderList() {
        return jdbc.query("""
            SELECT t1.order_id,
                   t1.status,
                   t1.order_date,
                   t1.discount,
                   t1.amount_subtotal,
                   t1.amount_total,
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

    public void checkout() {
        var body = new GuestNotification(session.getTableCode(), -1L, "COMPLETED");
        httpService.post("/internal/guest-notify", body, String.class, null);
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
