# 汽車租賃系統 - 會員註冊展示系統

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Java](https://img.shields.io/badge/Java-17-orange.svg)](https://openjdk.java.net/)
[![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.2.0-brightgreen.svg)](https://spring.io/projects/spring-boot)
[![Thymeleaf](https://img.shields.io/badge/Thymeleaf-3.1-green.svg)](https://www.thymeleaf.org/)

## 📋 專案概述

這是一個現代化的汽車租賃會員註冊系統，整合了政府數位憑證皮夾服務，提供便捷的資料填入體驗。專案採用 Spring Boot 3.2.0 與 Java 17，前端使用 Thymeleaf 模板和原生 JavaScript，設計風格為 Apple 風格並支援響應式設計。

## ✨ 主要功能

### 🔐 數位憑證皮夾整合
- **QR Code 生成**：動態生成 QR Code 供數位憑證皮夾 APP 掃描
- **憑證資料自動填入**：掃描後自動填入駕照資料到表單
- **狀態驗證**：即時檢查憑證驗證狀態
- **跨平台支援**：支援 iOS 和 Android 數位憑證皮夾 APP

### 📱 響應式設計
- **Apple 風格 UI**：現代化的設計語言
- **多裝置支援**：桌面、平板、手機完整適配
- **深色/淺色主題**：支援主題切換
- **無障礙設計**：符合 WCAG 2.1 標準

### 🛡️ 表單驗證
- **即時驗證**：輸入時即時檢查格式
- **防抖處理**：避免過於頻繁的驗證
- **錯誤提示**：友善的錯誤訊息顯示
- **資料格式化**：自動格式化電話號碼、身分證字號

## 🚀 技術棧

### 後端技術
- **Java 17** - 程式語言
- **Spring Boot 3.2.0** - 應用程式框架
- **Spring Web** - Web 開發
- **Thymeleaf** - 模板引擎
- **Maven** - 專案管理

### 前端技術
- **HTML5** - 標記語言
- **CSS3** - 樣式表
- **JavaScript (ES6+)** - 客戶端腳本
- **QRCode.js** - QR Code 生成
- **Apple 風格設計** - UI/UX 設計

### 開發工具
- **Maven** - 依賴管理
- **Docker** - 容器化部署
- **Git** - 版本控制

## 📦 安裝與執行

### 前置需求
- Java 17 或更高版本
- Maven 3.6 或更高版本
- Git

### 快速開始

1. **克隆專案**
   ```bash
   git clone https://github.com/fredericli-gmail/twdiw_carrent.git
   cd twdiw_carrent
   ```

2. **編譯專案**
   ```bash
   mvn clean compile
   ```

3. **執行應用程式**
   ```bash
   mvn spring-boot:run
   ```

4. **開啟瀏覽器**
   訪問 `http://localhost:8080/carrent/`

### Docker 部署

1. **建置映像檔**
   ```bash
   docker build -t carrent-system .
   ```

2. **執行容器**
   ```bash
   docker run -p 8080:8080 carrent-system
   ```

3. **開啟瀏覽器**
   訪問 `http://localhost:8080/carrent/`

## 🏗️ 專案結構

```
CarRent/
├── src/
│   ├── main/
│   │   ├── java/com/carrent/
│   │   │   ├── CarRentApplication.java      # 應用程式入口
│   │   │   ├── controller/                  # 控制器層
│   │   │   │   ├── HomeController.java
│   │   │   │   └── VPController.java
│   │   │   ├── service/                     # 服務層
│   │   │   │   └── VPService.java
│   │   │   ├── client/                      # 客戶端
│   │   │   │   └── VPClient.java
│   │   │   ├── model/                       # 資料模型
│   │   │   │   ├── Claim.java
│   │   │   │   ├── CredentialData.java
│   │   │   │   └── ...
│   │   │   ├── config/                      # 配置類
│   │   │   │   └── RestTemplateConfig.java
│   │   │   └── exception/                   # 異常處理
│   │   │       └── VPClientException.java
│   │   └── resources/
│   │       ├── application.yml              # 應用程式配置
│   │       ├── static/                      # 靜態資源
│   │       │   ├── css/style.css
│   │       │   └── js/app.js
│   │       └── templates/                   # 模板檔案
│   │           └── index.html
│   └── test/                                # 測試程式碼
├── pom.xml                                  # Maven 配置
├── Dockerfile                               # Docker 配置
├── docker-compose.yml                       # Docker Compose 配置
├── README.md                                # 專案說明
├── LICENSE                                  # 授權條款
├── CONTRIBUTING.md                          # 貢獻指南
├── CODE_OF_CONDUCT.md                       # 行為準則
├── SECURITY.md                              # 安全政策
├── CHANGELOG.md                             # 更新日誌
└── .github/                                 # GitHub 配置
    ├── ISSUE_TEMPLATE/                      # Issue 模板
    └── workflows/                           # CI/CD 工作流程
```

## 🔧 配置說明

### 應用程式配置
主要配置檔案位於 `src/main/resources/application.yml`：

```yaml
server:
  port: 8080
  servlet:
    context-path: /carrent

spring:
  application:
    name: car-rent-system
  
  # 日誌配置
logging:
  level:
    com.carrent: INFO
    org.springframework.web: DEBUG
```

### 數位憑證皮夾配置
在 `src/main/resources/VP_service.json` 中配置數位憑證皮夾服務參數。

## 🧪 測試

### 執行測試
```bash
# 執行所有測試
mvn test

# 執行特定測試類別
mvn test -Dtest=VPControllerTest

# 生成測試報告
mvn surefire-report:report
```

### 測試覆蓋率
```bash
mvn jacoco:report
```

## 📚 API 文件

### 主要端點

| 方法 | 端點 | 描述 |
|------|------|------|
| GET | `/carrent/` | 會員註冊頁面 |
| POST | `/carrent/api/vp/qrcode` | 生成 QR Code |
| GET | `/carrent/api/vp/status/{transactionId}` | 檢查驗證狀態 |
| GET | `/carrent/api/vp/credentials/{transactionId}` | 取得憑證資料 |

### 數位憑證皮夾 API

詳細的 API 文件請參考 [VP_CLIENT_README.md](VP_CLIENT_README.md)。

## 🤝 貢獻指南

我們歡迎所有形式的貢獻！請查看 [CONTRIBUTING.md](CONTRIBUTING.md) 了解詳細的貢獻流程。

### 貢獻類型
- 🐛 Bug 回報
- 💡 功能建議
- 📝 文件改進
- 🔧 程式碼優化
- 🧪 測試案例

## 📄 授權條款

本專案採用 MIT 授權條款 - 查看 [LICENSE](LICENSE) 檔案了解詳細內容。

## 🛡️ 安全政策

如果您發現安全漏洞，請不要公開回報。請查看 [SECURITY.md](SECURITY.md) 了解安全回報流程。

## 📞 支援與聯絡

### 問題回報
- 使用 [GitHub Issues](https://github.com/fredericli-gmail/twdiw_carrent/issues) 回報問題
- 提供詳細的重現步驟和環境資訊

### 討論
- 使用 [GitHub Discussions](https://github.com/fredericli-gmail/twdiw_carrent/discussions) 進行討論

### 聯絡資訊
- 專案維護者：Frederic

## 🙏 致謝

感謝以下開源專案和工具：

- [Spring Boot](https://spring.io/projects/spring-boot) - 應用程式框架
- [Thymeleaf](https://www.thymeleaf.org/) - 模板引擎
- [QRCode.js](https://github.com/davidshimjs/qrcodejs) - QR Code 生成
- [Apple Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines/) - 設計指南

## 📈 專案狀態

![GitHub last commit](https://img.shields.io/github/last-commit/fredericli-gmail/twdiw_carrent)
![GitHub issues](https://img.shields.io/github/issues/fredericli-gmail/twdiw_carrent)
![GitHub pull requests](https://img.shields.io/github/issues-pr/fredericli-gmail/twdiw_carrent)
![GitHub stars](https://img.shields.io/github/stars/fredericli-gmail/twdiw_carrent)

---

