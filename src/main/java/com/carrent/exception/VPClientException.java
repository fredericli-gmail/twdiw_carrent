package com.carrent.exception;

/**
 * VP Client 例外類別
 * 用於處理數位憑證皮夾驗證端服務的相關例外
 */
public class VPClientException extends Exception {
    
    /**
     * 建構函式
     * 
     * @param message 例外訊息
     */
    public VPClientException(String message) {
        super(message);
    }
    
    /**
     * 建構函式
     * 
     * @param message 例外訊息
     * @param cause 原始例外
     */
    public VPClientException(String message, Throwable cause) {
        super(message, cause);
    }
} 