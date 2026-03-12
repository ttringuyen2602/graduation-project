package com.soju.exception;

import com.soju.model.ApiResponse;
import lombok.extern.java.Log;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import java.util.logging.Level;
import java.util.stream.Collectors;

@Log
@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(AuthException.class)
    public ResponseEntity<ApiResponse> handleAuthException(AuthException ex) {
        log.log(Level.WARNING, ex.getMessage());
        return ResponseEntity.status(ex.getStatus()).body(new ApiResponse(false, ex.getMessage(), ""));
    }

    @ExceptionHandler(BusinessException.class)
    public ResponseEntity<ApiResponse> handleBusinessException(BusinessException ex) {
        log.log(Level.WARNING, ex.getMessage());
        return ResponseEntity.status(ex.getStatus()).body(new ApiResponse(false, ex.getMessage(), ""));
    }

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<ApiResponse> handleValidationException(MethodArgumentNotValidException ex) {
        String message = ex.getBindingResult().getFieldErrors().stream()
            .map(error -> error.getField() + ": " + error.getDefaultMessage())
            .collect(Collectors.joining(", "));

        log.log(
            Level.WARNING,
            String.format("soju-admin-service >> GlobalExceptionHandler >> handleValidationException >> params: %s >> Exception: ", message),
            ex
        );

        ApiResponse error = new ApiResponse(
            false,
            ex.getMessage(),
            ""
        );
        return ResponseEntity.status(400).body(error);
    }

    @ExceptionHandler(Exception.class)
    public ResponseEntity<ApiResponse> handleGlobalException(Exception ex) {
        ApiResponse error = new ApiResponse(
            false,
            "Internal server error, please help check",
            ""
        );
        log.log(Level.WARNING, "soju-admin-service >> GlobalExceptionHandler >> handleGlobalException >> Exception: ", ex);
        return ResponseEntity.status(500).body(error);
    }
}
