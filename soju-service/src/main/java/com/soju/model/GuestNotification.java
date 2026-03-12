package com.soju.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class GuestNotification {
    String tableCode;
    Long orderId;
    String notiOrderStatus;
}
