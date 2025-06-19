package com.carrent.client;

import com.carrent.model.*;
import com.carrent.exception.VPClientException;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.client.HttpClientErrorException;
import org.springframework.web.client.HttpServerErrorException;

import java.util.UUID;

/**
 * 數位憑證皮夾驗證端服務 Client
 * 提供與數位發展部數位憑證皮夾驗證端服務的整合功能
 */
@Component
public class VPClient {
    
    private static final Logger logger = LoggerFactory.getLogger(VPClient.class);
    
    @Value("${vp.service.base-url:https://verifier-sandbox.wallet.gov.tw}")
    private String baseUrl;
    
    @Value("${vp.service.access-token}")
    private String accessToken;
    
    private final RestTemplate restTemplate;
    
    public VPClient(RestTemplate restTemplate) {
        this.restTemplate = restTemplate;
    }
    
    /**
     * 產生授權請求 QR Code
     * 
     * @param ref 驗證服務代碼
     * @return QR Code 產生結果
     * @throws VPClientException 當 API 呼叫失敗時拋出
     */
    public QRCodeResponse generateQRCode(String ref) throws VPClientException {
        return generateQRCode(ref, UUID.randomUUID().toString());
    }
    
    /**
     * 產生授權請求 QR Code（指定交易序號）
     * 
     * @param ref 驗證服務代碼
     * @param transactionId 交易序號
     * @return QR Code 產生結果
     * @throws VPClientException 當 API 呼叫失敗時拋出
     */
    public QRCodeResponse generateQRCode(String ref, String transactionId) throws VPClientException {
        try {
            logger.info("開始產生 QR Code，ref: {}, transactionId: {}", ref, transactionId);
            
            String url = baseUrl + "/api/oidvp/qrcode?ref=" + ref + "&transactionId=" + transactionId;
            logger.info("呼叫 API URL: {}", url);
            
            HttpHeaders headers = createHeaders();
            HttpEntity<Void> request = new HttpEntity<>(headers);
            
            ResponseEntity<QRCodeResponse> response = restTemplate.exchange(
                url, 
                HttpMethod.GET, 
                request, 
                QRCodeResponse.class
            );
            
            QRCodeResponse qrCodeResponse = response.getBody();
            logger.info("QR Code 產生成功，transactionId: {}", qrCodeResponse.getTransactionId());
            logger.info("QR Code 回應詳細資訊:");
            logger.info("  - transactionId: {}", qrCodeResponse.getTransactionId());
            logger.info("  - qrcodeImage: {}", qrCodeResponse.getQrcodeImage() != null ? 
                       qrCodeResponse.getQrcodeImage().substring(0, Math.min(100, qrCodeResponse.getQrcodeImage().length())) + "..." : "null");
            logger.info("  - authUri: {}", qrCodeResponse.getAuthUri());
            
            return qrCodeResponse;
            
        } catch (HttpClientErrorException e) {
            logger.error("QR Code 產生失敗 - 用戶端錯誤 (HTTP {}): {}", e.getStatusCode().value(), e.getResponseBodyAsString());
            throw new VPClientException("QR Code 產生失敗 (HTTP " + e.getStatusCode().value() + "): " + e.getMessage(), e);
        } catch (HttpServerErrorException e) {
            logger.error("QR Code 產生失敗 - 伺服器端錯誤: {}", e.getResponseBodyAsString());
            throw new VPClientException("QR Code 產生失敗: " + e.getMessage(), e);
        } catch (Exception e) {
            logger.error("QR Code 產生時發生未預期錯誤", e);
            throw new VPClientException("QR Code 產生時發生未預期錯誤", e);
        }
    }
    
    /**
     * 查詢 VP 展示驗證結果
     * 
     * @param transactionId 交易序號
     * @return 驗證結果
     * @throws VPClientException 當 API 呼叫失敗時拋出
     */
    public VerifyResultResponse queryVerifyResult(String transactionId) throws VPClientException {
        try {
            logger.info("開始查詢驗證結果，transactionId: {}", transactionId);
            
            String url = baseUrl + "/api/oidvp/result";
            
            HttpHeaders headers = createHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);
            
            VerifyResultRequest requestBody = new VerifyResultRequest(transactionId);
            HttpEntity<VerifyResultRequest> request = new HttpEntity<>(requestBody, headers);
            
            ResponseEntity<VerifyResultResponse> response = restTemplate.exchange(
                url, 
                HttpMethod.POST, 
                request, 
                VerifyResultResponse.class
            );
            
            logger.info("驗證結果查詢成功，verifyResult: {}", response.getBody().isVerifyResult());
            return response.getBody();
            
        } catch (HttpClientErrorException e) {
            logger.error("驗證結果查詢失敗 - 用戶端錯誤 (HTTP {}): {}", e.getStatusCode().value(), e.getResponseBodyAsString());
            throw new VPClientException("驗證結果查詢失敗 (HTTP " + e.getStatusCode().value() + "): " + e.getMessage(), e);
        } catch (HttpServerErrorException e) {
            logger.error("驗證結果查詢失敗 - 伺服器端錯誤: {}", e.getResponseBodyAsString());
            throw new VPClientException("驗證結果查詢失敗: " + e.getMessage(), e);
        } catch (Exception e) {
            logger.error("驗證結果查詢時發生未預期錯誤", e);
            throw new VPClientException("驗證結果查詢時發生未預期錯誤", e);
        }
    }
    
    /**
     * 建立 HTTP 標頭
     * 
     * @return 包含認證資訊的 HTTP 標頭
     */
    private HttpHeaders createHeaders() {
        HttpHeaders headers = new HttpHeaders();
        headers.set("Access-Token", accessToken);
        return headers;
    }
} 