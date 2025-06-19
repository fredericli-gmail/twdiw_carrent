# 貢獻指南

感謝您對汽車租賃系統專案的關注！我們歡迎所有形式的貢獻，無論是程式碼、文件、測試、回報問題還是功能建議。

## 🤝 如何貢獻

### 回報 Bug

如果您發現了 Bug，請：

1. **搜尋現有問題**：在 [Issues](https://github.com/fredericli-gmail/twdiw_carrent/issues) 中搜尋是否已經有人回報過
2. **建立新 Issue**：如果沒有找到相關問題，請建立新的 Issue
3. **提供詳細資訊**：
   - 清楚的標題描述問題
   - 詳細的重現步驟
   - 預期行為和實際行為
   - 環境資訊（作業系統、瀏覽器、Java 版本等）
   - 錯誤訊息或截圖

### 功能建議

如果您有功能建議，請：

1. **搜尋現有討論**：在 [Discussions](https://github.com/fredericli-gmail/twdiw_carrent/discussions) 中搜尋相關討論
2. **建立新討論**：如果沒有找到相關討論，請建立新的 Discussion
3. **詳細描述**：
   - 功能的目的和價值
   - 使用場景
   - 實作建議（如果有的話）

### 程式碼貢獻

#### 開發環境設定

1. **Fork 專案**：在 GitHub 上 Fork 本專案
2. **克隆專案**：
   ```bash
   git clone https://github.com/fredericli-gmail/twdiw_carrent.git
   cd twdiw_carrent
   ```
3. **建立分支**：
   ```bash
   git checkout -b feature/your-feature-name
   # 或
   git checkout -b fix/your-bug-fix
   ```

#### 開發規範

##### 程式碼風格

- **Java 程式碼**：遵循 Google Java Style Guide
- **JavaScript 程式碼**：使用 ESLint 配置
- **HTML/CSS**：遵循語義化原則
- **註解**：使用繁體中文撰寫註解

##### 提交訊息規範

使用 [Conventional Commits](https://www.conventionalcommits.org/) 格式：

```
<type>[optional scope]: <description>

[optional body]

[optional footer(s)]
```

類型說明：
- `feat`: 新功能
- `fix`: Bug 修復
- `docs`: 文件更新
- `style`: 程式碼格式調整
- `refactor`: 程式碼重構
- `test`: 測試相關
- `chore`: 建置過程或輔助工具的變動

範例：
```
feat: 新增深色主題支援

- 新增主題切換功能
- 支援系統主題自動偵測
- 新增主題本地儲存

Closes #123
```

#### 測試要求

- **單元測試**：新增功能需要包含單元測試
- **整合測試**：API 端點需要整合測試
- **前端測試**：JavaScript 功能需要測試
- **測試覆蓋率**：維持至少 80% 的測試覆蓋率

#### 文件更新

- **README.md**：如果新增功能，請更新 README
- **API 文件**：新增 API 端點時更新文件
- **CHANGELOG.md**：記錄所有變更

#### 提交 Pull Request

1. **確保測試通過**：
   ```bash
   mvn clean test
   ```

2. **檢查程式碼風格**：
   ```bash
   mvn checkstyle:check
   ```

3. **提交變更**：
   ```bash
   git add .
   git commit -m "feat: 新增功能描述"
   git push origin feature/your-feature-name
   ```

4. **建立 Pull Request**：
   - 使用清楚的標題描述變更
   - 在描述中詳細說明變更內容
   - 連結相關的 Issue 或 Discussion
   - 提供測試結果截圖（如果適用）

### 文件貢獻

我們歡迎文件改進，包括：

- **拼字錯誤修正**
- **語法改進**
- **新增範例**
- **翻譯改進**
- **新增說明文件**

### 翻譯貢獻

如果您想貢獻翻譯，請：

1. 建立新的語言分支
2. 翻譯所有使用者介面文字
3. 更新語言配置
4. 提供測試截圖

## 📋 Pull Request 檢查清單

在提交 Pull Request 之前，請確認：

- [ ] 程式碼遵循專案風格指南
- [ ] 新增了必要的測試
- [ ] 所有測試都通過
- [ ] 更新了相關文件
- [ ] 提交訊息符合規範
- [ ] 沒有引入新的警告
- [ ] 程式碼經過自我審查

## 🔍 程式碼審查流程

1. **自動檢查**：GitHub Actions 會自動執行測試和程式碼檢查
2. **維護者審查**：至少需要一位維護者審查並核准
3. **合併**：審查通過後，變更會被合併到主分支

## 🏷️ 標籤說明

我們使用以下標籤來分類 Issue 和 Pull Request：

### Issue 標籤
- `bug`：Bug 回報
- `enhancement`：功能建議
- `documentation`：文件相關
- `good first issue`：適合新手的問題
- `help wanted`：需要幫助的問題

### Pull Request 標籤
- `ready for review`：準備審查
- `work in progress`：開發中
- `breaking change`：破壞性變更
- `bug fix`：Bug 修復
- `feature`：新功能

## 🎯 開發重點

### 優先級功能
- 數位憑證皮夾整合改進
- 效能優化
- 安全性增強
- 無障礙功能改進

### 技術債務
- 程式碼重構
- 測試覆蓋率提升
- 文件完善
- 依賴更新

## 📞 聯絡方式

如果您在貢獻過程中遇到問題，可以：

- 在 [Discussions](https://github.com/fredericli-gmail/twdiw_carrent/discussions) 中提問
- 建立 [Issue](https://github.com/fredericli-gmail/twdiw_carrent/issues) 尋求幫助
- 聯絡維護者：frederic62.li@gmail.com

## 🙏 致謝

感謝所有為這個專案做出貢獻的開發者！您的貢獻讓這個專案變得更好。

---

**注意**：參與本專案即表示您同意遵守 [行為準則](CODE_OF_CONDUCT.md)。 