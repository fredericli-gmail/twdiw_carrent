package com.carrent.model;

import com.fasterxml.jackson.annotation.JsonProperty;

/**
 * 聲明資料模型
 * 包含聲明的英文名稱、中文名稱和值
 */
public class Claim {
    
    @JsonProperty("ename")
    private String ename;
    
    @JsonProperty("cname")
    private String cname;
    
    @JsonProperty("value")
    private String value;
    
    // 預設建構函式
    public Claim() {}
    
    // 完整建構函式
    public Claim(String ename, String cname, String value) {
        this.ename = ename;
        this.cname = cname;
        this.value = value;
    }
    
    // Getter 和 Setter 方法
    public String getEname() {
        return ename;
    }
    
    public void setEname(String ename) {
        this.ename = ename;
    }
    
    public String getCname() {
        return cname;
    }
    
    public void setCname(String cname) {
        this.cname = cname;
    }
    
    public String getValue() {
        return value;
    }
    
    public void setValue(String value) {
        this.value = value;
    }
    
    @Override
    public String toString() {
        return "Claim{" +
                "ename='" + ename + '\'' +
                ", cname='" + cname + '\'' +
                ", value='" + value + '\'' +
                '}';
    }
} 