package com.soju.controller;

import com.soju.model.ApiResponse;
import com.soju.service.SystemConfigService;
import constant.SysConConstant;
import lombok.RequiredArgsConstructor;
import lombok.extern.java.Log;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/header")
@RequiredArgsConstructor
@Log
public class HeaderController {
    final SystemConfigService systemConfigService;

    @GetMapping("/get-header-info")
    ApiResponse getHeaderInfo() {
        var headerMap = Map.of(
            SysConConstant.HEADER_PHONE, "phoneHeader",
            SysConConstant.HEADER_ADDRESS, "addressHeader",
            SysConConstant.HEADER_EMAIL, "emailHeader"
        );
        var result = systemConfigService.getConfig(headerMap.keySet().stream().toList())
            .entrySet()
            .stream()
            .collect(Collectors.toMap(x -> headerMap.get(x.getKey()), Map.Entry::getValue));

        return new ApiResponse(true, "", result);
    }
}
