package com.soju.model.order;

import lombok.Data;

import java.util.List;

@Data
public class CreatedOrderRequest {
    private String notes;
    private List<MenuItemOrder> menuItemOrders;
}
