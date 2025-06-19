package com.carrent.service;

import com.carrent.client.VPClient;
import com.carrent.exception.VPClientException;
import com.carrent.model.QRCodeResponse;
import com.carrent.model.VerifyResultResponse;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import java.util.UUID;

/**
 * 數位憑證皮夾服務類別
 * 提供高層級的業務邏輯方法
 */
@Service
public class VPService {
    
    private static final Logger logger = LoggerFactory.getLogger(VPService.class);
    
    private final VPClient vpClient;
    
    public VPService(VPClient vpClient) {
        this.vpClient = vpClient;
    }
    
    /**
     * 產生 QR Code 並開始驗證流程
     * 
     * @param ref 驗證服務代碼
     * @return QR Code 產生結果
     * @throws VPClientException 當 API 呼叫失敗時拋出
     */
    public QRCodeResponse startVerificationProcess(String ref) throws VPClientException {
        logger.info("開始驗證流程，ref: {}", ref);
        
        // 產生唯一的交易序號
        String transactionId = UUID.randomUUID().toString();
        
        // 呼叫 VP Client 產生 QR Code
        QRCodeResponse response = vpClient.generateQRCode(ref, transactionId);
        
        logger.info("驗證流程啟動成功，transactionId: {}", response.getTransactionId());
        return response;
    }
    
    /**
     * 查詢驗證結果
     * 
     * @param transactionId 交易序號
     * @return 驗證結果
     * @throws VPClientException 當 API 呼叫失敗時拋出
     */
    public VerifyResultResponse getVerificationResult(String transactionId) throws VPClientException {
        logger.info("查詢驗證結果，transactionId: {}", transactionId);
        
        VerifyResultResponse response = vpClient.queryVerifyResult(transactionId);
        
        logger.info("驗證結果查詢完成，verifyResult: {}, description: {}", 
                   response.isVerifyResult(), response.getResultDescription());
        
        return response;
    }
    
    /**
     * 檢查驗證是否成功
     * 
     * @param transactionId 交易序號
     * @return 驗證是否成功
     * @throws VPClientException 當 API 呼叫失敗時拋出
     */
    public boolean isVerificationSuccessful(String transactionId) throws VPClientException {
        try {
            VerifyResultResponse response = getVerificationResult(transactionId);
            return response.isVerifyResult();
        } catch (VPClientException e) {
            logger.error("檢查驗證結果時發生錯誤", e);
            throw e;
        }
    }
    
    /**
     * 取得憑證資料
     * 
     * @param transactionId 交易序號
     * @return 憑證資料，如果驗證失敗則回傳 null
     * @throws VPClientException 當 API 呼叫失敗時拋出
     */
    public VerifyResultResponse getCredentialData(String transactionId) throws VPClientException {
        try {
            VerifyResultResponse response = getVerificationResult(transactionId);
            
            if (response.isVerifyResult()) {
                logger.info("取得憑證資料成功，憑證數量: {}", 
                           response.getData() != null ? response.getData().size() : 0);
                return response;
            } else {
                logger.warn("驗證失敗，無法取得憑證資料，transactionId: {}", transactionId);
                return null;
            }
        } catch (VPClientException e) {
            logger.error("取得憑證資料時發生錯誤", e);
            throw e;
        }
    }
} 