package com.carrent.model;

import com.fasterxml.jackson.annotation.JsonProperty;

/**
 * 驗證結果查詢請求模型
 * 對應 /api/oidvp/result API 的請求資料
 */
public class VerifyResultRequest {
    
    @JsonProperty("transactionId")
    private String transactionId;
    
    // 預設建構函式
    public VerifyResultRequest() {}
    
    // 完整建構函式
    public VerifyResultRequest(String transactionId) {
        this.transactionId = transactionId;
    }
    
    // Getter 和 Setter 方法
    public String getTransactionId() {
        return transactionId;
    }
    
    public void setTransactionId(String transactionId) {
        this.transactionId = transactionId;
    }
    
    @Override
    public String toString() {
        return "VerifyResultRequest{" +
                "transactionId='" + transactionId + '\'' +
                '}';
    }
} 