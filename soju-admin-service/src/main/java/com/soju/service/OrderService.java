package com.soju.service;

import com.soju.dao.OrderDAO;
import com.soju.model.order.CreatedOrderRequest;
import com.soju.model.order.Order;
import com.soju.model.order.UpdatedOrderRequest;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class OrderService {
    final OrderDAO orderDAO;

    public List<Order> getOrderList() {
        return orderDAO.getOrderList();
    }

    public int getTotalInvoices() {
        return orderDAO.getTotalInvoices();
    }

    public List<Order> getInvoiceList(int pageNum, int pageSize) {
        return orderDAO.getInvoiceList(pageNum, pageSize);
    }

    public void createOrder(CreatedOrderRequest request) {
        orderDAO.createOrder(request);
        orderDAO.updateMenuItemStatistics(request.getOrderMenuItems());
    }

    public void updateOrder(UpdatedOrderRequest body) {
        orderDAO.updateOrder(body);
        orderDAO.updateMenuItemStatistics(body.getOrderMenuItems());
    }

    public void cancelOrder(Long orderId) {
        orderDAO.cancelOrder(orderId);
    }

    public void deleteOrder(Long orderId) {
        orderDAO.deleteOrder(orderId);
    }
}
