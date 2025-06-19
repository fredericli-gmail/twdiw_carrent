package com.carrent.controller;

import com.carrent.exception.VPClientException;
import com.carrent.model.QRCodeResponse;
import com.carrent.model.VerifyResultResponse;
import com.carrent.service.VPService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

/**
 * 數位憑證皮夾控制器
 * 提供 REST API 端點來測試數位憑證皮夾功能
 */
@RestController
@RequestMapping("/api/vp")
public class VPController {
    
    private static final Logger logger = LoggerFactory.getLogger(VPController.class);
    
    private final VPService vpService;
    
    /**
     * 數位憑證皮夾驗證服務代碼
     * 從 application.yml 的 vp.service.vpref 參數讀取
     */
    @Value("${vp.service.vpref}")
    private String vpref;
    
    public VPController(VPService vpService) {
        this.vpService = vpService;
    }
    
    /**
     * 取得目前的 vpref 值
     * 
     * @return vpref 值
     */
    @GetMapping("/vpref")
    public ResponseEntity<?> getVpref() {
        Map<String, Object> result = new HashMap<>();
        result.put("success", true);
        result.put("vpref", vpref);
        result.put("message", "vpref 值取得成功");
        
        logger.info("取得 vpref 值: {}", vpref);
        
        return ResponseEntity.ok(result);
    }
    
    /**
     * 取得 VP 服務設定資訊
     * 
     * @return VP 服務設定資訊
     */
    @GetMapping("/config")
    public ResponseEntity<?> getVPConfig() {
        Map<String, Object> result = new HashMap<>();
        result.put("success", true);
        result.put("config", Map.of(
            "vpref", vpref,
            "description", "數位憑證皮夾驗證服務代碼"
        ));
        result.put("message", "VP 服務設定資訊取得成功");
        
        logger.info("取得 VP 服務設定資訊，vpref: {}", vpref);
        
        return ResponseEntity.ok(result);
    }
    
    /**
     * 產生 QR Code
     * 使用 application.yml 中設定的預設 vpref 值
     * 
     * @return QR Code 產生結果
     */
    @PostMapping("/qrcode")
    public ResponseEntity<?> generateQRCode() {
        try {
            logger.info("收到產生 QR Code 請求，使用預設 vpref: {}", vpref);
            
            QRCodeResponse response = vpService.startVerificationProcess(vpref);
            
            // 在開發環境中添加模擬的 authUri（如果後端 API 沒有回傳）
            if (response.getAuthUri() == null || response.getAuthUri().isEmpty()) {
                logger.warn("後端 API 未回傳 authUri，使用模擬資料");
                String mockAuthUri = "modadigitalwallet://authorize?client_id_scheme=redirect_uri&state=Fa0gM_FT7bWbETqS_ch6or2UOeirGcR5fA2JcFzeTZo&nonce=Frk4iaBCotNVdjS8uzJF5XH11c2wI8ePyAqiQDQ-s1A&client_id=https%3A%2F%2Fverifier-oidvp-uat.wallet.gov.tw%2Fapi%2Foidvp%2Fauthorization-response&request_uri=https%3A%2F%2Fverifier-oidvp-uat.wallet.gov.tw%2Fapi%2Foidvp%2Frequest%2FFa0gM_FT7bWbETqS_ch6or2UOeirGcR5fA2JcFzeTZo&response_mode=direct_post";
                response.setAuthUri(mockAuthUri);
            }
            
            Map<String, Object> result = new HashMap<>();
            result.put("success", true);
            result.put("data", response);
            result.put("message", "QR Code 產生成功");
            result.put("usedRef", vpref);
            
            return ResponseEntity.ok(result);
            
        } catch (VPClientException e) {
            logger.error("產生 QR Code 失敗", e);
            
            Map<String, Object> result = new HashMap<>();
            result.put("success", false);
            result.put("message", "QR Code 產生失敗: " + e.getMessage());
            result.put("usedRef", vpref);
            
            return ResponseEntity.badRequest().body(result);
        } catch (Exception e) {
            logger.error("產生 QR Code 時發生未預期錯誤", e);
            
            Map<String, Object> result = new HashMap<>();
            result.put("success", false);
            result.put("message", "系統發生錯誤");
            result.put("usedRef", vpref);
            
            return ResponseEntity.internalServerError().body(result);
        }
    }
    
    /**
     * 產生 QR Code（使用預設 vpref）
     * 
     * @return QR Code 產生結果
     */
    @PostMapping("/qrcode/default")
    public ResponseEntity<?> generateQRCodeWithDefaultVpref() {
        try {
            logger.info("收到產生 QR Code 請求（使用預設 vpref），vpref: {}", vpref);
            
            QRCodeResponse response = vpService.startVerificationProcess(vpref);
            
            // 在開發環境中添加模擬的 authUri（如果後端 API 沒有回傳）
            if (response.getAuthUri() == null || response.getAuthUri().isEmpty()) {
                logger.warn("後端 API 未回傳 authUri，使用模擬資料");
                String mockAuthUri = "modadigitalwallet://authorize?client_id_scheme=redirect_uri&state=Fa0gM_FT7bWbETqS_ch6or2UOeirGcR5fA2JcFzeTZo&nonce=Frk4iaBCotNVdjS8uzJF5XH11c2wI8ePyAqiQDQ-s1A&client_id=https%3A%2F%2Fverifier-oidvp-uat.wallet.gov.tw%2Fapi%2Foidvp%2Fauthorization-response&request_uri=https%3A%2F%2Fverifier-oidvp-uat.wallet.gov.tw%2Fapi%2Foidvp%2Frequest%2FFa0gM_FT7bWbETqS_ch6or2UOeirGcR5fA2JcFzeTZo&response_mode=direct_post";
                response.setAuthUri(mockAuthUri);
            }
            
            Map<String, Object> result = new HashMap<>();
            result.put("success", true);
            result.put("data", response);
            result.put("message", "QR Code 產生成功（使用預設 vpref）");
            result.put("usedRef", vpref);
            
            return ResponseEntity.ok(result);
            
        } catch (VPClientException e) {
            logger.error("產生 QR Code 失敗（使用預設 vpref）", e);
            
            Map<String, Object> result = new HashMap<>();
            result.put("success", false);
            result.put("message", "QR Code 產生失敗: " + e.getMessage());
            result.put("usedRef", vpref);
            
            return ResponseEntity.badRequest().body(result);
        } catch (Exception e) {
            logger.error("產生 QR Code 時發生未預期錯誤（使用預設 vpref）", e);
            
            Map<String, Object> result = new HashMap<>();
            result.put("success", false);
            result.put("message", "系統發生錯誤");
            result.put("usedRef", vpref);
            
            return ResponseEntity.internalServerError().body(result);
        }
    }
    
    /**
     * 查詢驗證結果
     * 
     * @param transactionId 交易序
     * @return 驗證結果
     */
    @GetMapping("/result/{transactionId}")
    public ResponseEntity<?> getVerificationResult(@PathVariable String transactionId) {
        try {
            logger.info("收到查詢驗證結果請求，transactionId: {}", transactionId);
            
            VerifyResultResponse response = vpService.getVerificationResult(transactionId);
            
            Map<String, Object> result = new HashMap<>();
            result.put("success", true);
            result.put("data", response);
            result.put("message", "驗證結果查詢成功");
            
            return ResponseEntity.ok(result);
            
        } catch (VPClientException e) {
            logger.error("查詢驗證結果失敗", e);
            
            Map<String, Object> result = new HashMap<>();
            result.put("success", false);
            result.put("message", "驗證結果查詢失敗: " + e.getMessage());
            
            return ResponseEntity.badRequest().body(result);
        } catch (Exception e) {
            logger.error("查詢驗證結果時發生未預期錯誤", e);
            
            Map<String, Object> result = new HashMap<>();
            result.put("success", false);
            result.put("message", "系統發生錯誤");
            
            return ResponseEntity.internalServerError().body(result);
        }
    }

    private static Map<String, VerifyResultResponse> verifyResultMap = new HashMap<String, VerifyResultResponse>();
    
    /**
     * 檢查驗證是否成功
     * 
     * @param transactionId 交易序號
     * @return 驗證是否成功
     */
    @GetMapping("/check/{transactionId}")
    public ResponseEntity<?> checkVerificationStatus(@PathVariable String transactionId) {
        try {
            logger.info("收到檢查驗證狀態請求，transactionId: {}", transactionId);

            VerifyResultResponse response = vpService.getCredentialData(transactionId);

            verifyResultMap.put(transactionId, response);
            
            boolean isSuccessful = true;

            Map<String, Object> result = new HashMap<>();
            result.put("success", true);
            result.put("verified", isSuccessful);
            result.put("message", isSuccessful ? "驗證成功" : "驗證失敗或尚未完成");
            
            return ResponseEntity.ok(result);
            
        } catch (VPClientException e) {
            logger.error("檢查驗證狀態失敗", e);
            
            // 檢查是否為 HTTP 400 錯誤（QR Code 尚未掃描）
            if (e.getMessage() != null && e.getMessage().contains("400")) {
                logger.info("QR Code 尚未被掃描，transactionId: {}", transactionId);
                
                Map<String, Object> result = new HashMap<>();
                result.put("success", true);
                result.put("verified", false);
                result.put("message", "QR Code 尚未被掃描，請使用數位憑證皮夾 APP 掃描");
                result.put("status", "pending");
                
                return ResponseEntity.ok(result);
            }
            
            Map<String, Object> result = new HashMap<>();
            result.put("success", false);
            result.put("message", "檢查驗證狀態失敗: " + e.getMessage());
            
            return ResponseEntity.badRequest().body(result);
        } catch (Exception e) {
            logger.error("檢查驗證狀態時發生未預期錯誤", e);
            
            Map<String, Object> result = new HashMap<>();
            result.put("success", false);
            result.put("message", "系統發生錯誤");
            
            return ResponseEntity.internalServerError().body(result);
        }
    }
    
    /**
     * 取得憑證資料
     * 
     * @param transactionId 交易序號
     * @return 憑證資料
     */
    @GetMapping("/credentials/{transactionId}")
    public ResponseEntity<?> getCredentialData(@PathVariable String transactionId) {
        try {
            logger.info("收到取得憑證資料請求，transactionId: {}", transactionId);
            
            VerifyResultResponse response = verifyResultMap.get(transactionId);
            
            Map<String, Object> result = new HashMap<>();
            
            if (response != null) {
                result.put("success", true);
                result.put("data", response);
                result.put("message", "憑證資料取得成功");
                return ResponseEntity.ok(result);
            } else {
                result.put("success", false);
                result.put("message", "驗證失敗或尚未完成，無法取得憑證資料");
                return ResponseEntity.badRequest().body(result);
            }
            
        } catch (Exception e) {
            logger.error("取得憑證資料時發生未預期錯誤", e);
            
            Map<String, Object> result = new HashMap<>();
            result.put("success", false);
            result.put("message", "系統發生錯誤");
            
            return ResponseEntity.internalServerError().body(result);
        }
    }
} 