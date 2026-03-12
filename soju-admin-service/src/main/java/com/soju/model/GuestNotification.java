package com.soju.model;

import lombok.Data;

@Data
public class GuestNotification {
    String tableCode;
    Long orderId;
    String notiOrderStatus;
}
