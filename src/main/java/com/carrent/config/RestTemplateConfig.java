package com.carrent.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.client.SimpleClientHttpRequestFactory;
import org.springframework.web.client.RestTemplate;

/**
 * RestTemplate 配置類別
 * 提供 HTTP 客戶端的配置
 */
@Configuration
public class RestTemplateConfig {
    
    /**
     * 建立 RestTemplate Bean
     * 
     * @return 配置好的 RestTemplate 實例
     */
    @Bean
    public RestTemplate restTemplate() {
        SimpleClientHttpRequestFactory factory = new SimpleClientHttpRequestFactory();
        
        // 設定連線超時時間（毫秒）
        factory.setConnectTimeout(10000);
        
        // 設定讀取超時時間（毫秒）
        factory.setReadTimeout(30000);
        
        return new RestTemplate(factory);
    }
} 