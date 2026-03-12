package com.soju.controller;

import com.soju.model.ApiResponse;
import com.soju.service.OrderService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/guest-orders")
@RequiredArgsConstructor
public class GuestOrderController {
    final OrderService orderService;

    @GetMapping("/checkout")
    public ApiResponse getCheckoutOrderList() {
        return new ApiResponse(true, "", orderService.getCheckoutOrderList());
    }
}
