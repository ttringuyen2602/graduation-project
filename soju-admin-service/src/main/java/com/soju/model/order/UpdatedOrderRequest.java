package com.soju.model.order;

import lombok.Data;

import java.util.List;

@Data
public class UpdatedOrderRequest {
    private Long orderId;
    private String tableCode;
    private String status;
    private Integer discount;
    private String paymentStatus;
    private String notes;
    private List<OrderMenuItem> orderMenuItems;
}
