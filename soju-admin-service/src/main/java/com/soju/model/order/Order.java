package com.soju.model.order;

import com.soju.util.SQLUtil;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.sql.ResultSet;
import java.util.List;

@Data
@NoArgsConstructor
public class Order {
    private Long orderId;
    private String tableCode;
    private String status;
    private String orderDate;
    private Integer discount;
    private Integer amountSubtotal;
    private Integer amountTotal;
    private String paymentStatus;
    private String notes;
    private List<OrderDetail> orderDetail;

    public Order(ResultSet resultSet) {
        orderId = SQLUtil.getResult(resultSet, "order_id", Long.class);
        tableCode = SQLUtil.getResult(resultSet, "table_code", String.class);
        status = SQLUtil.getResult(resultSet, "status", String.class);
        orderDate = SQLUtil.getResult(resultSet, "order_date", String.class);
        discount = SQLUtil.getResult(resultSet, "discount", Integer.class, 0);
        amountSubtotal = SQLUtil.getResult(resultSet, "amount_subtotal", Integer.class, 0);
        amountTotal = SQLUtil.getResult(resultSet, "amount_total", Integer.class, 0);
        paymentStatus = SQLUtil.getResult(resultSet, "payment_status", String.class, "");
        notes = SQLUtil.getResult(resultSet, "notes", String.class, "");
    }
}
