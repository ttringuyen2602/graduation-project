package com.soju.model.order;

import lombok.Data;

import java.util.List;

@Data
public class CreatedOrderRequest {
    private String tableCode;
    private String notes;
    private String discount;
    private List<OrderMenuItem> orderMenuItems;
}
