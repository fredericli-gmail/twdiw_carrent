# 更新日誌

本檔案記錄汽車租賃系統的所有重要變更。

格式基於 [Keep a Changelog](https://keepachangelog.com/zh-TW/1.0.0/)，
本專案遵循 [Semantic Versioning](https://semver.org/lang/zh-TW/)。

## [未發布]

### 變更
- 更新應用程式 URL 為 `http://localhost:8080/carrent/`
- 更新 README.md 中的 API 端點路徑
- 開源專案相關檔案（LICENSE、CONTRIBUTING.md、CODE_OF_CONDUCT.md、SECURITY.md、CHANGELOG.md）
- GitHub Actions CI/CD 工作流程
- Issue 和 Pull Request 模板

## [1.0.0] - 2025-01-XX

### 新增
- 初始版本發布
- Spring Boot 3.2.0 應用程式框架
- 數位憑證皮夾整合功能
  - QR Code 生成
  - 憑證資料自動填入
  - 狀態驗證
- Apple 風格響應式設計
  - 深色/淺色主題支援
  - 多裝置適配
  - 無障礙設計
- 表單驗證功能
  - 即時驗證
  - 防抖處理
  - 錯誤提示
- Docker 容器化支援
- 完整的 API 端點
  - 會員註冊頁面 (`/carrent/`)
  - QR Code 生成 API (`/carrent/api/vp/qrcode`)
  - 驗證狀態查詢 API (`/carrent/api/vp/status/{transactionId}`)
  - 憑證資料取得 API (`/carrent/api/vp/credentials/{transactionId}`)

### 技術特色
- Java 17 程式語言
- Thymeleaf 模板引擎
- Log4j2 日誌框架
- Maven 專案管理
- 原生 JavaScript 前端
- QRCode.js 函式庫
- 響應式 CSS Grid 和 Flexbox

### 文件
- 完整的專案說明文件
- API 文件
- 部署指南
- 開發環境設定說明

---

## 版本說明

### 版本號格式
- **主版本號**：不相容的 API 變更
- **次版本號**：向下相容的功能新增
- **修訂號**：向下相容的問題修復

### 變更類型
- **新增**：新功能
- **變更**：現有功能的變更
- **棄用**：即將移除的功能
- **移除**：已移除的功能
- **修復**：問題修復
- **安全性**：安全相關的變更

### 連結
- [GitHub Releases](https://github.com/fredericli-gmail/twdiw_carrent/releases)
- [完整變更歷史](https://github.com/fredericli-gmail/twdiw_carrent/commits/main)

---

**注意**：本更新日誌會隨著每個版本發布而更新。 