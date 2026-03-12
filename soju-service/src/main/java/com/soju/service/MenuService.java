package com.soju.service;

import com.soju.model.Ngram;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

@Service
@RequiredArgsConstructor
public class MenuService {
    public List<Ngram> buildNgram(String input) {
        String normalized = normalize(input);
        String[] tokens = normalized.split("\\s+");

        List<Ngram> result = new ArrayList<>();
        Set<String> seen = new HashSet<>();

        if (tokens.length == 1 && tokens[0].length() >= 2) {
            return List.of(new Ngram(tokens[0], 0));
        }

        // bigram
        for (int i = 0; i < tokens.length - 1; i++) {
            if (tokens[i].length() < 2 || tokens[i + 1].length() < 2) continue;

            String gram = tokens[i] + " " + tokens[i + 1];
            if (seen.add(gram)) {
                result.add(new Ngram(gram, 2));
            }
        }

        // trigram
        for (int i = 0; i < tokens.length - 2; i++) {
            if (tokens[i].length() < 2 ||
                tokens[i + 1].length() < 2 ||
                tokens[i + 2].length() < 2) continue;

            String gram = tokens[i] + " " + tokens[i + 1] + " " + tokens[i + 2];
            if (seen.add(gram)) {
                result.add(new Ngram(gram, 3));
            }
        }

        return result;
    }

    private String normalize(String s) {
        s = s.toLowerCase();
        s = java.text.Normalizer.normalize(s, java.text.Normalizer.Form.NFD);
        s = s.replaceAll("\\p{M}", "");   // remove accent
        s = s.replaceAll("[^a-z0-9 ]", " ");
        return s.replaceAll("\\s+", " ").trim();
    }
}
