package com.soju.model.recommendation;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class FeatureExtractionResult {

    private List<FeatureItem> features;
    private List<String> keywords;

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    public static class FeatureItem {
        private String featureCode;
        private String valueCode;
        private Integer confidence;
    }
}
