# 數位憑證皮夾 (VP) Client 端程式

## 📋 專案概述

本專案為數位憑證皮夾 (Verifiable Presentation) 的 Java Client 端程式，提供完整的 API 整合功能，包含 QR Code 生成、驗證狀態查詢、憑證資料取得等功能。

## 🏗️ 專案結構

```
src/main/java/com/carrent/
├── client/
│   └── VPClient.java              # HTTP Client 實作
├── controller/
│   └── VPController.java          # REST API 控制器
├── exception/
│   └── VPClientException.java     # 自訂例外處理
├── model/
│   ├── Claim.java                 # 憑證聲明模型
│   ├── CredentialData.java        # 憑證資料模型
│   ├── QRCodeResponse.java        # QR Code 回應模型
│   ├── VerifyResultRequest.java   # 驗證結果請求模型
│   └── VerifyResultResponse.java  # 驗證結果回應模型
└── service/
    └── VPService.java             # 業務邏輯服務層
```

## ⚙️ 設定檔

### application.yml 設定

```yaml
# 數位憑證皮夾驗證端服務設定
vp:
  service:
    base-url: https://verifier-sandbox.wallet.gov.tw
    access-token: ${VP_ACCESS_TOKEN:請填入自己的access token}
    vpref: ${VP_VREF:00000000_demo_drivinglicense_202504251418}
```

### 環境變數

- `VP_ACCESS_TOKEN`: 數位憑證皮夾服務的存取權杖
- `VP_VREF`: 數位憑證皮夾驗證服務代碼

## 🚀 API 端點

### 1. 取得 vpref 值
```http
GET /carrent/api/vp/vpref
```

**回應範例：**
```json
{
  "success": true,
  "vpref": "00000000_demo_drivinglicense_202504251418",
  "message": "vpref 值取得成功"
}
```

### 2. 取得 VP 服務設定資訊
```http
GET /carrent/api/vp/config
```

**回應範例：**
```json
{
  "success": true,
  "config": {
    "vpref": "00000000_demo_drivinglicense_202504251418",
    "description": "數位憑證皮夾驗證服務代碼"
  },
  "message": "VP 服務設定資訊取得成功"
}
```

### 3. 產生 QR Code
```http
POST /carrent/api/vp/qrcode
```

**說明：**
- 使用 application.yml 中設定的預設 vpref 值
- 不需要傳入任何參數

**回應範例：**
```json
{
  "success": true,
  "data": {
    "transactionId": "txn_123456789",
    "qrcodeImage": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAA..."
  },
  "message": "QR Code 產生成功",
  "usedRef": "00000000_demo_drivinglicense_202504251418"
}
```

### 4. 產生 QR Code（使用預設 vpref）
```http
POST /carrent/api/vp/qrcode/default
```

**說明：**
- 與 `/carrent/api/vp/qrcode` 功能相同，使用預設 vpref 值
- 提供額外的端點選擇

**回應範例：**
```json
{
  "success": true,
  "data": {
    "transactionId": "txn_123456789",
    "qrcodeImage": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAA..."
  },
  "message": "QR Code 產生成功（使用預設 vpref）",
  "usedRef": "00000000_demo_drivinglicense_202504251418"
}
```

### 5. 查詢驗證結果
```http
GET /carrent/api/vp/result/{transactionId}
```

### 6. 檢查驗證狀態
```http
GET /carrent/api/vp/check/{transactionId}
```

### 7. 取得憑證資料
```http
GET /carrent/api/vp/credentials/{transactionId}
```

## 🔧 使用方式

### 1. 基本使用

```java
// 注入 VPService
@Autowired
private VPService vpService;

// 使用預設 vpref 產生 QR Code
QRCodeResponse response = vpService.startVerificationProcess(vpref);

// 查詢驗證結果
VerifyResultResponse result = vpService.getVerificationResult(transactionId);

// 檢查驗證是否成功
boolean isSuccessful = vpService.isVerificationSuccessful(transactionId);

// 取得憑證資料
VerifyResultResponse credentials = vpService.getCredentialData(transactionId);
```

### 2. 自訂 vpref 使用

```java
// 使用自訂的驗證服務代碼
String customRef = "your_custom_verification_ref";
QRCodeResponse response = vpService.startVerificationProcess(customRef);
```

## 🧪 測試

### 單元測試

```bash
# 執行所有測試
mvn test

# 執行特定測試類別
mvn test -Dtest=VPClientTest
```

### API 測試

```bash
# 取得 vpref 值
curl -X GET http://localhost:8080/carrent/api/vp/vpref

# 取得設定資訊
curl -X GET http://localhost:8080/carrent/api/vp/config

# 產生 QR Code（使用預設 vpref）
curl -X POST http://localhost:8080/carrent/api/vp/qrcode

# 產生 QR Code（使用預設 vpref，替代端點）
curl -X POST http://localhost:8080/carrent/api/vp/qrcode/default
```

## 📝 注意事項

1. **vpref 參數**：
   - 從 `application.yml` 的 `vp.service.vpref` 讀取
   - 可透過環境變數 `VP_VREF` 覆寫
   - 在 QR Code 生成時，如果不提供 `ref` 參數，會自動使用預設的 vpref

2. **錯誤處理**：
   - 所有 API 都包含完整的錯誤處理
   - 使用 `VPClientException` 處理業務邏輯錯誤
   - 提供詳細的錯誤訊息和日誌記錄
   - **HTTP 400 特殊處理**：當 QR Code 尚未被掃描時，回傳「尚未掃描」狀態而不是錯誤

3. **驗證狀態檢查**：
   - 當 API 回傳 HTTP 400 時，表示 QR Code 尚未被掃描
   - 系統會回傳 `success: true, verified: false, status: "pending"`
   - 前端會繼續輪詢，不會顯示錯誤訊息

4. **日誌記錄**：
   - 使用 SLF4J + Logback 進行日誌記錄
   - 記錄所有 API 呼叫和錯誤資訊
   - 可在 `application.yml` 中調整日誌等級

## 🔄 版本更新

### v1.1.0 (最新)
- ✅ 新增 `vpref` 參數支援
- ✅ 新增 `/carrent/api/vp/vpref` 端點
- ✅ 新增 `/carrent/api/vp/config` 端點
- ✅ 新增 `/carrent/api/vp/qrcode/default` 端點
- ✅ 改進 QR Code 生成端點，支援可選的 ref 參數
- ✅ 增強錯誤處理和日誌記錄

### v1.0.0
- ✅ 基本 API 整合功能
- ✅ QR Code 生成
- ✅ 驗證狀態查詢
- ✅ 憑證資料取得

## 功能特色

- 🔐 完整的數位憑證皮夾驗證端服務整合
- 📱 QR Code 產生與顯示
- 🔍 驗證結果查詢
- 📊 憑證資料解析
- 🛡️ 完整的錯誤處理機制
- 📝 詳細的日誌記錄
- 🎨 美觀的測試介面

## 專案結構

```
src/main/java/com/carrent/
├── client/
│   └── VPClient.java              # 核心 Client 類別
├── config/
│   └── RestTemplateConfig.java    # HTTP 客戶端配置
├── controller/
│   ├── HomeController.java        # 首頁控制器
│   └── VPController.java          # VP API 控制器
├── exception/
│   └── VPClientException.java     # 自訂例外類別
├── model/
│   ├── Claim.java                 # 聲明資料模型
│   ├── CredentialData.java        # 憑證資料模型
│   ├── QRCodeResponse.java        # QR Code 回應模型
│   ├── VerifyResultRequest.java   # 驗證結果請求模型
│   └── VerifyResultResponse.java  # 驗證結果回應模型
└── service/
    └── VPService.java             # 業務邏輯服務類別
```

## 配置設定

### 1. application.yml 配置

在 `application.yml` 中加入以下配置：

```yaml
# 數位憑證皮夾驗證端服務設定
vp:
  service:
    base-url: https://verifier-sandbox.wallet.gov.tw
    access-token: ${VP_ACCESS_TOKEN:your-access-token-here}
```

### 2. 環境變數設定

設定 `VP_ACCESS_TOKEN` 環境變數：

```bash
export VP_ACCESS_TOKEN="your-actual-access-token"
```

## API 端點

### 1. 產生 QR Code

**端點:** `POST /carrent/api/vp/qrcode`

**參數:**
- `ref` (必填): 驗證服務代碼

**回應範例:**
```json
{
  "success": true,
  "data": {
    "transactionId": "104158f9-b1dc-4f76-847e-86f6af36d917",
    "qrcodeImage": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAA...",
    "authUri": "modadigitalwallet://authorize?..."
  },
  "message": "QR Code 產生成功"
}
```

### 2. 查詢驗證結果

**端點:** `GET /carrent/api/vp/result/{transactionId}`

**參數:**
- `transactionId` (路徑參數): 交易序號

**回應範例:**
```json
{
  "success": true,
  "data": {
    "verifyResult": true,
    "resultDescription": "success",
    "transactionId": "104158f9-b1dc-4f76-847e-86f6af36d917",
    "data": [
      {
        "credentialType": "VirtualCardCredential",
        "claims": [
          {
            "ename": "name",
            "cname": "姓名",
            "value": "黃ＯＯ"
          }
        ]
      }
    ]
  },
  "message": "驗證結果查詢成功"
}
```

### 3. 檢查驗證狀態

**端點:** `GET /carrent/api/vp/check/{transactionId}`

**參數:**
- `transactionId` (路徑參數): 交易序號

**回應範例:**
```json
{
  "success": true,
  "verified": true,
  "message": "驗證成功"
}
```

### 4. 取得憑證資料

**端點:** `GET /carrent/api/vp/credentials/{transactionId}`

**參數:**
- `transactionId` (路徑參數): 交易序號

**回應範例:**
```json
{
  "success": true,
  "data": {
    "verifyResult": true,
    "resultDescription": "success",
    "transactionId": "104158f9-b1dc-4f76-847e-86f6af36d917",
    "data": [
      {
        "credentialType": "VirtualCardCredential",
        "claims": [
          {
            "ename": "name",
            "cname": "姓名",
            "value": "黃ＯＯ"
          }
        ]
      }
    ]
  },
  "message": "憑證資料取得成功"
}
```

## 使用方式

### 1. 程式碼使用範例

```java
@Service
public class MyService {
    
    private final VPService vpService;
    
    public MyService(VPService vpService) {
        this.vpService = vpService;
    }
    
    public void startVerification() {
        try {
            // 產生 QR Code
            QRCodeResponse qrResponse = vpService.startVerificationProcess("your-ref-code");
            String transactionId = qrResponse.getTransactionId();
            
            // 查詢驗證結果
            VerifyResultResponse result = vpService.getVerificationResult(transactionId);
            
            if (result.isVerifyResult()) {
                // 驗證成功，處理憑證資料
                List<CredentialData> credentials = result.getData();
                // ... 處理憑證資料
            }
            
        } catch (VPClientException e) {
            // 處理例外
            logger.error("VP 服務呼叫失敗", e);
        }
    }
}
```

### 2. 測試介面使用

1. 啟動應用程式
2. 開啟瀏覽器前往 `http://localhost:8080/carrent/vp-test`
3. 使用測試介面進行功能測試

## 測試頁面

### 測試頁面功能

1. **QR Code 產生**: 輸入驗證服務代碼，產生 QR Code 和授權連結
2. **驗證結果查詢**: 使用交易序號查詢完整的驗證結果
3. **驗證狀態檢查**: 快速檢查驗證是否成功
4. **憑證資料取得**: 取得驗證成功後的憑證資料

### 測試流程

1. 在「產生 QR Code」區塊輸入驗證服務代碼（例如：`27950876_vp_swaggerui_test_2`）
2. 點擊「產生 QR Code」按鈕
3. 使用數位憑證皮夾 APP 掃描產生的 QR Code
4. 在 APP 中完成驗證流程
5. 回到測試頁面，使用自動填入的交易序號查詢結果

## 錯誤處理

### 常見錯誤

1. **400 Bad Request**: 參數錯誤或格式不正確
2. **401 Unauthorized**: Access Token 無效或過期
3. **500 Internal Server Error**: 伺服器端錯誤

### 錯誤回應格式

```json
{
  "success": false,
  "message": "錯誤描述"
}
```

## 安全性注意事項

1. **Access Token 保護**: 請勿在程式碼中硬編碼 Access Token
2. **環境變數**: 使用環境變數來管理敏感資訊
3. **HTTPS**: 確保所有 API 呼叫都使用 HTTPS
4. **日誌記錄**: 避免在日誌中記錄敏感資訊

## 開發指南

### 新增功能

1. 在 `VPClient` 中新增 API 呼叫方法
2. 在 `VPService` 中新增業務邏輯
3. 在 `VPController` 中新增 REST 端點
4. 更新測試頁面以支援新功能

### 除錯技巧

1. 檢查應用程式日誌
2. 使用測試頁面進行功能驗證
3. 確認 Access Token 設定正確
4. 檢查網路連線狀態

## 相關資源

- [數位發展部數位憑證皮夾官方文件](https://www.wallet.gov.tw/)
- [OpenAPI 規範文件](src/main/resources/VP_service.json)
- [Spring Boot 官方文件](https://spring.io/projects/spring-boot)

## 授權

本專案僅供學習和測試使用，請遵守相關法規和服務條款。 