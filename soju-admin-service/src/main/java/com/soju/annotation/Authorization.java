package com.soju.annotation;

import com.soju.enums.RoleEnum;

import java.lang.annotation.*;

@Inherited
@Retention(RetentionPolicy.RUNTIME)
@Target({ElementType.METHOD, ElementType.TYPE})
public @interface Authorization {
    RoleEnum role() default RoleEnum.STAFF;
}
