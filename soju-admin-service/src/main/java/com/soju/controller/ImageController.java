package com.soju.controller;

import com.soju.model.ApiResponse;
import com.soju.service.ImageService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestPart;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/image")
@RequiredArgsConstructor
public class ImageController {
    final ImageService imageService;

    @PostMapping("/upload")
    ApiResponse upload(@RequestPart("image") MultipartFile image) {
        return imageService.upload(image);
    }
}
