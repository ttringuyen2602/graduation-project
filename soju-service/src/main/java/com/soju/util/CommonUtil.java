package com.soju.util;

import lombok.experimental.UtilityClass;

import java.time.LocalTime;
import java.util.UUID;

@UtilityClass
public class CommonUtil {
    public String getUniqueImgNameNoEts() {
        return System.currentTimeMillis() + "_" + UUID.randomUUID().toString().substring(0, 8);
    }

    public String getCurrentTimeSlot() {
        LocalTime now = LocalTime.now();

        if (now.isAfter(LocalTime.of(5, 0)) && now.isBefore(LocalTime.of(10, 0))) {
            return "BREAKFAST";
        } else if (now.isAfter(LocalTime.of(10, 0)) && now.isBefore(LocalTime.of(14, 0))) {
            return "LUNCH";
        } else if (now.isAfter(LocalTime.of(14, 0)) && now.isBefore(LocalTime.of(22, 0))) {
            return "DINNER";
        } else {
            return "LATE_NIGHT";
        }
    }
}
