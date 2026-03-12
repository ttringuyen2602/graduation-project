package com.soju.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@AllArgsConstructor
@Data
@NoArgsConstructor
public class Ngram {

    private String value;
    private int n;

    @Override
    public String toString() {
        return "Ngram{" +
            "value='" + value + '\'' +
            ", n=" + n +
            '}';
    }
}
