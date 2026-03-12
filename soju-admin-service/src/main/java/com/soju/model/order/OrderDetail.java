package com.soju.model.order;

import com.soju.util.SQLUtil;
import lombok.Data;

import java.sql.ResultSet;

@Data
public class OrderDetail {
    private Long orderId;
    private Integer menuItemId;
    private Integer price;
    private Integer quantity;
    private Integer amount;

    public OrderDetail(ResultSet resultSet) {
        orderId = SQLUtil.getResult(resultSet, "order_id", Long.class);
        menuItemId = SQLUtil.getResult(resultSet, "menu_item_id", Integer.class);
        price = SQLUtil.getResult(resultSet, "price", Integer.class);
        quantity = SQLUtil.getResult(resultSet, "quantity", Integer.class);
        amount = SQLUtil.getResult(resultSet, "amount", Integer.class);
    }
}
