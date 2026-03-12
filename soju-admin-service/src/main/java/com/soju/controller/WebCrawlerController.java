package com.soju.controller;

import com.soju.service.CrawlHandlerV1Service;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@Slf4j
@RequiredArgsConstructor
@RestController
@RequestMapping("/crawl")
public class WebCrawlerController {
    final CrawlHandlerV1Service crawlHandlerV1Service;

    @GetMapping("/v1")
    public String crawl() {
        return crawlHandlerV1Service.crawl();
    }
}
