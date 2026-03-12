package com.soju.service;

import com.soju.exception.BusinessException;
import com.soju.model.ApiResponse;
import com.soju.util.CommonUtil;
import constant.SystemConfigConstant;
import lombok.RequiredArgsConstructor;
import lombok.extern.java.Log;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import javax.imageio.ImageIO;
import java.awt.image.BufferedImage;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.logging.Level;

@Service
@RequiredArgsConstructor
@Log
public class ImageService {
    final JdbcTemplate jdbc;
    final SystemConfigService systemConfigService;

    public ApiResponse upload(MultipartFile image) {
        if (image.isEmpty()) {
            throw new BusinessException("File is empty", 400);
        }

        String filename = image.getOriginalFilename();
        if (filename == null || !filename.contains(".")) {
            throw new BusinessException("Invalid file name", 400);
        }

        String extension = filename.substring(filename.lastIndexOf(".")).toLowerCase();
        if (!extension.matches("\\.(jpg|jpeg|png|gif|pdf)")) {
            throw new BusinessException("Unsupported file type", 400);
        }

        try {
            String imageName = CommonUtil.getUniqueImgNameNoEts() + extension;
            Path imagePath = Paths.get(systemConfigService.getConfig(SystemConfigConstant.IMAGE_BASE_PATH), imageName);
            BufferedImage img = ImageIO.read(image.getInputStream());

            int imageId = jdbc.queryForList(
                "CALL up_saveImageMetadata(?, ?, ?, ?)",
                Integer.class,
                imageName,
                image.getSize(),
                img.getWidth() + "x" + img.getHeight(),
                "SYSTEM"
            ).stream().findFirst().orElse(-1);

            image.transferTo(imagePath.toFile());

            return new ApiResponse(true, "Upload successful", imageId);
        } catch (Exception e) {
            log.log(Level.WARNING, "soju-admin-service >> ImageService >> upload >> Exception: ", e);
            throw new BusinessException("Upload failed", 500);
        }
    }
}
