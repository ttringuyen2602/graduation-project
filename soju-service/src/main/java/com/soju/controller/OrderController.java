package com.soju.controller;

import com.soju.model.ApiResponse;
import com.soju.model.order.CreatedOrderRequest;
import com.soju.service.OrderService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/orders")
@RequiredArgsConstructor
public class OrderController {
    final OrderService orderService;

    @PostMapping
    public ApiResponse createOrder(@RequestBody CreatedOrderRequest body) {
        orderService.createOrder(body);
        return new ApiResponse(true, "Order successfully", "");
    }

    @PostMapping("/checkout")
    public ApiResponse checkout() {
        orderService.checkout();
        return new ApiResponse(true, "", "");
    }
}
