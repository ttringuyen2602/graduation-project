package com.soju.service;

import com.soju.model.Category;
import com.soju.model.MenuItem;
import com.soju.util.CommonUtil;
import constant.SystemConfigConstant;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.jsoup.Jsoup;
import org.jsoup.nodes.Document;
import org.jsoup.nodes.Element;
import org.springframework.jdbc.core.namedparam.MapSqlParameterSource;
import org.springframework.jdbc.core.namedparam.NamedParameterJdbcTemplate;
import org.springframework.jdbc.core.namedparam.SqlParameterSource;
import org.springframework.jdbc.support.GeneratedKeyHolder;
import org.springframework.jdbc.support.KeyHolder;
import org.springframework.stereotype.Service;

import java.io.InputStream;
import java.io.OutputStream;
import java.net.URI;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.*;
import java.util.stream.Stream;

@Slf4j
@RequiredArgsConstructor
@Service
public class CrawlHandlerV1Service {
    final NamedParameterJdbcTemplate namedJdbc;
    final SystemConfigService systemConfigService;
    final String srcUrl = "http://ganhhangrong.com";

    List<Category> categories = new ArrayList<>();
    List<MenuItem> menuItems = new ArrayList<>();
    Map<String, Integer> imageUrl = new HashMap<>();

    public String crawl() {
        try {
            Document doc = Jsoup.connect(srcUrl + "/menu").get();
            Element menuList = doc.selectFirst("div.menu-list");
            if (menuList == null) {
                return "Cannot get document!";
            }

            menuList.select("h2.menu-title").forEach(this::extractAppropriateDataFromDOM);

            categories.forEach(ctg -> {
                KeyHolder keyHolder = new GeneratedKeyHolder();
                namedJdbc.update("""
                        INSERT IGNORE INTO category (name, description, updated_by)
                        VALUES (:name, :description, :updatedBy)
                        """,
                    new MapSqlParameterSource()
                        .addValue("name", ctg.getName())
                        .addValue("description", ctg.getDescription())
                        .addValue("updatedBy", "SYSTEM"),
                    keyHolder,
                    new String[]{"categoryId"}
                );

                Number ctgId = keyHolder.getKey();

                namedJdbc.batchUpdate("""
                        INSERT IGNORE INTO menu_item (
                            name,
                            price,
                            is_available,
                            description,
                            category_id,
                            image_id,
                            updated_by
                        )
                        VALUES (
                            :name,
                            :price,
                            :isAvailable,
                            :description,
                            :categoryId,
                            :imageId,
                            :updatedBy
                        )
                        """,
                    menuItems.stream().filter(mi -> mi.getCategoryName().equals(ctg.getName()))
                        .map(mi -> new MapSqlParameterSource()
                            .addValue("name", mi.getName())
                            .addValue("price", mi.getPrice())
                            .addValue("isAvailable", mi.isAvailable())
                            .addValue("description", mi.getDescription())
                            .addValue("categoryId", ctgId)
                            .addValue("imageId", mi.getImageId())
                            .addValue("updatedBy", "SYSTEM")
                        ).toList().toArray(SqlParameterSource[]::new)
                );
            });
        } catch (Exception e) {
            log.warn("soju-admin-service >> WebCrawlerController >> crawl() >> Exception: ", e);
            return "Oops, get error. Please check log!";
        }

        categories = new ArrayList<>();
        menuItems = new ArrayList<>();
        imageUrl = new HashMap<>();

        return "All thing ok!";
    }

    private void extractAppropriateDataFromDOM(Element mtElement) {
        var existedCtg = categories.stream().filter(x -> x.getName().equals(mtElement.text())).findFirst();
        if (existedCtg.isEmpty()) {
            categories.add(new Category(0, mtElement.text(), ""));
        }

        var listMenuItemByCtg = mtElement.nextElementSibling();
        if (listMenuItemByCtg == null) {
            return;
        }

        listMenuItemByCtg.select("div.product-li").forEach(menuItemEle -> {
            var img = menuItemEle.selectFirst("div.img > img");
            var price = menuItemEle.selectFirst("div.w span.price");
            if (Stream.of(img, price).anyMatch(Objects::isNull)) {
                return;
            }

            var existedMI = menuItems.stream().filter(x ->
                x.getName().equals(img.attr("alt")) && x.getCategoryName().equals(mtElement.text())
            ).findFirst();
            if (existedMI.isPresent()) {
                return;
            }

            Integer imgId = handleImageFromUrl(srcUrl + img.attr("src"));

            menuItems.add(
                MenuItem.builder()
                    .name(img.attr("alt"))
                    .price(Integer.parseInt(price.text().substring(0, price.text().length() - 1).replace(".", "").trim()))
                    .isAvailable(true)
                    .description("")
                    .categoryName(mtElement.text())
                    .imageId(imgId)
                    .build()
            );
        });
    }

    private Integer handleImageFromUrl(String url) {
        try {
            if (imageUrl.containsKey(url)) {
                return imageUrl.get(url);
            }

            String extension = url.substring(url.lastIndexOf('.'), url.indexOf('&')).toLowerCase();
            if (!extension.matches("\\.(jpg|jpeg|png|gif|pdf)")) {
                return null;
            }

            String imageName = CommonUtil.getUniqueImgNameNoEts() + extension;
            Path imgPath = Paths.get(systemConfigService.getConfig(SystemConfigConstant.IMAGE_BASE_PATH), imageName);
            String width = "400", height = "300";
            String url1 = url.replaceAll("&w=\\d+", "&w=" + width).replaceAll("h=\\d+", "h=" + height);

            Integer imageId;
            try (InputStream in = new URI(url1).toURL().openStream();
                 OutputStream out = Files.newOutputStream(imgPath)) {
                byte[] imageBytes = in.readAllBytes();

                imageId = namedJdbc.queryForList(
                    "CALL up_saveImageMetadata(:imageName, :size, :resolution, :updatedBy)",
                    Map.of(
                        "imageName", imageName,
                        "size", imageBytes.length,
                        "resolution", width + "x" + height,
                        "updatedBy", "SYSTEM"
                    ),
                    Integer.class
                ).stream().findFirst().orElse(0);

                out.write(imageBytes);
            }

            imageUrl.put(url, imageId);

            return imageId;
        } catch (Exception e) {
            log.warn("soju-admin-service >> WebCrawlerController >> handleImageFromUrl() >> params: {} >> Exception: ", url, e);
            return null;
        }
    }
}
