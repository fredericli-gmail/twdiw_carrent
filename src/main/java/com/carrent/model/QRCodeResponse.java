package com.carrent.model;

import com.fasterxml.jackson.annotation.JsonProperty;

/**
 * QR Code 產生回應模型
 * 對應 /api/oidvp/qrcode API 的回應資料
 */
public class QRCodeResponse {
    
    @JsonProperty("transactionId")
    private String transactionId;
    
    @JsonProperty("qrcodeImage")
    private String qrcodeImage;
    
    @JsonProperty("authUri")
    private String authUri;
    
    // 預設建構函式
    public QRCodeResponse() {}
    
    // 完整建構函式
    public QRCodeResponse(String transactionId, String qrcodeImage, String authUri) {
        this.transactionId = transactionId;
        this.qrcodeImage = qrcodeImage;
        this.authUri = authUri;
    }
    
    // Getter 和 Setter 方法
    public String getTransactionId() {
        return transactionId;
    }
    
    public void setTransactionId(String transactionId) {
        this.transactionId = transactionId;
    }
    
    public String getQrcodeImage() {
        return qrcodeImage;
    }
    
    public void setQrcodeImage(String qrcodeImage) {
        this.qrcodeImage = qrcodeImage;
    }
    
    public String getAuthUri() {
        return authUri;
    }
    
    public void setAuthUri(String authUri) {
        this.authUri = authUri;
    }
    
    @Override
    public String toString() {
        return "QRCodeResponse{" +
                "transactionId='" + transactionId + '\'' +
                ", qrcodeImage='" + (qrcodeImage != null ? qrcodeImage.substring(0, Math.min(50, qrcodeImage.length())) + "..." : "null") + '\'' +
                ", authUri='" + authUri + '\'' +
                '}';
    }
} 