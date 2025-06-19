package com.carrent.model;

import com.fasterxml.jackson.annotation.JsonProperty;
import java.util.List;

/**
 * 憑證資料模型
 * 包含憑證類型和聲明資料
 */
public class CredentialData {
    
    @JsonProperty("credentialType")
    private String credentialType;
    
    @JsonProperty("claims")
    private List<Claim> claims;
    
    // 預設建構函式
    public CredentialData() {}
    
    // 完整建構函式
    public CredentialData(String credentialType, List<Claim> claims) {
        this.credentialType = credentialType;
        this.claims = claims;
    }
    
    // Getter 和 Setter 方法
    public String getCredentialType() {
        return credentialType;
    }
    
    public void setCredentialType(String credentialType) {
        this.credentialType = credentialType;
    }
    
    public List<Claim> getClaims() {
        return claims;
    }
    
    public void setClaims(List<Claim> claims) {
        this.claims = claims;
    }
    
    @Override
    public String toString() {
        return "CredentialData{" +
                "credentialType='" + credentialType + '\'' +
                ", claims=" + claims +
                '}';
    }
} 