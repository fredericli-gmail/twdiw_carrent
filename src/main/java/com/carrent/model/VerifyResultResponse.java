package com.carrent.model;

import com.fasterxml.jackson.annotation.JsonProperty;
import java.util.List;

/**
 * 驗證結果回應模型
 * 對應 /api/oidvp/result API 的回應資料
 */
public class VerifyResultResponse {
    
    @JsonProperty("verifyResult")
    private boolean verifyResult;
    
    @JsonProperty("resultDescription")
    private String resultDescription;
    
    @JsonProperty("transactionId")
    private String transactionId;
    
    @JsonProperty("data")
    private List<CredentialData> data;
    
    // 預設建構函式
    public VerifyResultResponse() {}
    
    // 完整建構函式
    public VerifyResultResponse(boolean verifyResult, String resultDescription, 
                               String transactionId, List<CredentialData> data) {
        this.verifyResult = verifyResult;
        this.resultDescription = resultDescription;
        this.transactionId = transactionId;
        this.data = data;
    }
    
    // Getter 和 Setter 方法
    public boolean isVerifyResult() {
        return verifyResult;
    }
    
    public void setVerifyResult(boolean verifyResult) {
        this.verifyResult = verifyResult;
    }
    
    public String getResultDescription() {
        return resultDescription;
    }
    
    public void setResultDescription(String resultDescription) {
        this.resultDescription = resultDescription;
    }
    
    public String getTransactionId() {
        return transactionId;
    }
    
    public void setTransactionId(String transactionId) {
        this.transactionId = transactionId;
    }
    
    public List<CredentialData> getData() {
        return data;
    }
    
    public void setData(List<CredentialData> data) {
        this.data = data;
    }
    
    @Override
    public String toString() {
        return "VerifyResultResponse{" +
                "verifyResult=" + verifyResult +
                ", resultDescription='" + resultDescription + '\'' +
                ", transactionId='" + transactionId + '\'' +
                ", data=" + data +
                '}';
    }
} 