package com.soju.controller;

import com.soju.annotation.Authorization;
import com.soju.enums.RoleEnum;
import com.soju.model.ApiResponse;
import com.soju.model.order.CreatedOrderRequest;
import com.soju.model.order.UpdatedOrderRequest;
import com.soju.service.OrderService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/orders")
@RequiredArgsConstructor
public class OrderController {
    final OrderService orderService;

    @GetMapping
    public ApiResponse getOrderList() {
        return new ApiResponse(true, "Success", orderService.getOrderList());
    }

    @GetMapping("/total-invoices")
    public ApiResponse getTotalInvoices() {
        return new ApiResponse(true, "Success", orderService.getTotalInvoices());
    }

    @GetMapping("/invoices")
    public ApiResponse getInvoiceList(int pageNum, int pageSize) {
        return new ApiResponse(true, "Success", orderService.getInvoiceList(pageNum, pageSize));
    }

    @PostMapping
    public ApiResponse createOrder(@RequestBody CreatedOrderRequest body) {
        orderService.createOrder(body);
        return new ApiResponse(true, "Order successfully", "");
    }

    @PutMapping
    public ApiResponse updateOrder(@RequestBody UpdatedOrderRequest body) {
        orderService.updateOrder(body);
        return new ApiResponse(true, "Update order successfully", "");
    }

    @PutMapping("/cancel/{orderId}")
    public ApiResponse cancelOrder(@PathVariable Long orderId) {
        orderService.cancelOrder(orderId);
        return new ApiResponse(true, "Cancel order successfully", "");
    }

    @DeleteMapping("/{orderId}")
    @Authorization(role = RoleEnum.ADMIN)
    public ApiResponse deleteOrder(@PathVariable Long orderId) {
        orderService.deleteOrder(orderId);
        return new ApiResponse(true, "Delete order successfully", "");
    }
}
