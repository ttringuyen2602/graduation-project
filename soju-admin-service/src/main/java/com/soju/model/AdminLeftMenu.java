package com.soju.model;

import com.soju.util.SQLUtil;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.sql.ResultSet;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class AdminLeftMenu {
    Integer id;
    String name;
    String icon;
    String link;
    int priority;
    String groupName;
    int groupPriority;

    public AdminLeftMenu(ResultSet resultSet) {
        id = SQLUtil.getResult(resultSet, "id", Integer.class);
        name = SQLUtil.getResult(resultSet, "name", String.class);
        icon = SQLUtil.getResult(resultSet, "icon", String.class);
        link = SQLUtil.getResult(resultSet, "link", String.class);
        priority = SQLUtil.getResult(resultSet, "priority", Integer.class, 999);
        groupName = SQLUtil.getResult(resultSet, "groupName", String.class);
        groupPriority = SQLUtil.getResult(resultSet, "groupPriority", Integer.class, 999);
    }
}
