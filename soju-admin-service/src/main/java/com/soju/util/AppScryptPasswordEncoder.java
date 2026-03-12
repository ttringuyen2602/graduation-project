package com.soju.util;

import org.bouncycastle.crypto.generators.SCrypt;
import org.bouncycastle.util.encoders.Base64;

import java.security.SecureRandom;
import java.util.Objects;

public class AppScryptPasswordEncoder {
    private byte[] encryptedPassword;
    private byte[] salt;

    public void encode(String passwordStr) {
        encode(passwordStr, generateSalt());
    }

    public void encode(String passwordStr, byte[] pSalt) {
        if (Objects.isNull(pSalt)) {
            return;
        }

        byte[] password = passwordStr.getBytes();
        salt = pSalt;
        int costParam = (int) Math.pow(2, 14);
        int blockSize = 8;
        int parallel = 1;
        int keyLen = 32;

        encryptedPassword = SCrypt.generate(password, salt, costParam, blockSize, parallel, keyLen);
    }

    public String getBase64Password() {
        return Base64.toBase64String(encryptedPassword);
    }

    public String getBase64Salt() {
        return Base64.toBase64String(salt);
    }

    private byte[] generateSalt() {
        SecureRandom secureRandom = new SecureRandom();
        var salt1 = new byte[16];
        secureRandom.nextBytes(salt1);

        return salt1;
    }
}
