# 前端控制元件說明文件

## 概述

本文件說明汽車租賃系統前端控制元件的功能和使用方式。系統採用 Apple 風格設計，支援響應式設計和深色/淺色主題切換。

## 主要功能

### 1. 主題管理系統

#### 功能描述
- 自動偵測系統主題偏好
- 手動切換深色/淺色模式
- 主題設定本地儲存
- 平滑切換動畫

#### 使用方式
```javascript
// 切換主題
toggleTheme();

// 取得目前主題
const currentTheme = getCurrentTheme();

// 設定主題
setTheme('dark'); // 或 'light'
```

#### 相關檔案
- `src/main/resources/static/js/app.js` - 主題管理邏輯
- `src/main/resources/static/css/style.css` - 主題樣式

### 2. 響應式設計 (RWD)

#### 支援的螢幕尺寸
- **XL (大螢幕)**: ≥ 1200px - 桌面電腦、大螢幕
- **LG (平板)**: 1024px - 1199px - 平板電腦、小筆電
- **MD (手機)**: 768px - 1023px - 大手機、小平板
- **SM (小手機)**: 480px - 767px - 一般手機
- **XS (超小手機)**: < 480px - 小螢幕手機

#### 功能特色
- 流體佈局 (CSS Grid + Flexbox)
- 響應式字體 (clamp() 函數)
- 觸控優化
- 螢幕方向偵測
- 高解析度支援

#### 測試頁面
- **網址**: `http://localhost:8080/carrent/rwd-test`
- **功能**: 即時裝置資訊顯示、斷點指示器、響應式網格展示

### 3. 數位憑證皮夾整合

#### QR Code 生成
- 動態生成 QR Code
- 支援數位憑證皮夾 APP 掃描
- 即時狀態更新

#### 憑證資料自動填入
- 掃描後自動填入駕照資料
- 表單驗證和格式化
- 錯誤處理

#### 測試頁面
- **網址**: `http://localhost:8080/carrent/vp-test`
- **功能**: 數位憑證皮夾功能測試

### 4. 表單驗證系統

#### 即時驗證
- 輸入時即時檢查格式
- 防抖處理避免過於頻繁的驗證
- 友善的錯誤訊息顯示

#### 支援的驗證類型
- 電子郵件格式
- 電話號碼格式
- 身分證字號格式
- 必填欄位檢查

#### 使用方式
```javascript
// 驗證電子郵件
validateEmail(email);

// 驗證電話號碼
validatePhone(phone);

// 驗證身分證字號
validateIdNumber(idNumber);
```

## 控制元件詳細說明

### 主題切換按鈕

#### HTML 結構
```html
<button id="theme-toggle" class="theme-toggle" aria-label="切換主題">
    <svg class="sun-icon" ...></svg>
    <svg class="moon-icon" ...></svg>
</button>
```

#### CSS 樣式
```css
.theme-toggle {
    position: fixed;
    top: 20px;
    right: 20px;
    z-index: 1000;
    /* 其他樣式... */
}
```

#### JavaScript 功能
```javascript
// 主題切換事件處理
document.getElementById('theme-toggle').addEventListener('click', toggleTheme);
```

### 響應式導航列

#### HTML 結構
```html
<nav class="navbar">
    <div class="nav-brand">汽車租賃系統</div>
    <div class="nav-menu">
        <!-- 導航項目 -->
    </div>
    <button class="nav-toggle" aria-label="切換導航選單">
        <span></span>
        <span></span>
        <span></span>
    </button>
</nav>
```

#### 響應式行為
- 桌面版：水平排列
- 手機版：漢堡選單
- 觸控優化：44px 最小觸控目標

### 表單控制元件

#### 輸入欄位
```html
<div class="form-group">
    <label for="email">電子郵件</label>
    <input type="email" id="email" name="email" required>
    <div class="error-message" id="email-error"></div>
</div>
```

#### 驗證邏輯
```javascript
// 即時驗證
emailInput.addEventListener('input', debounce(() => {
    validateEmailField();
}, 300));
```

## 開發指南

### 新增控制元件

1. **HTML 結構**
   ```html
   <div class="custom-component">
       <!-- 控制元件內容 -->
   </div>
   ```

2. **CSS 樣式**
   ```css
   .custom-component {
       /* 基本樣式 */
   }
   
   /* 深色主題 */
   [data-theme="dark"] .custom-component {
       /* 深色主題樣式 */
   }
   
   /* 響應式設計 */
   @media (max-width: 768px) {
       .custom-component {
           /* 手機版樣式 */
       }
   }
   ```

3. **JavaScript 功能**
   ```javascript
   // 控制元件初始化
   function initCustomComponent() {
       // 初始化邏輯
   }
   
   // 事件處理
   document.addEventListener('DOMContentLoaded', initCustomComponent);
   ```

### 主題整合

#### CSS 變數
```css
:root {
    --primary-color: #007AFF;
    --background-color: #FFFFFF;
    --text-color: #000000;
}

[data-theme="dark"] {
    --primary-color: #0A84FF;
    --background-color: #000000;
    --text-color: #FFFFFF;
}
```

#### JavaScript 主題管理
```javascript
// 設定主題
function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
}

// 取得系統主題偏好
function getSystemTheme() {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}
```

### 響應式設計最佳實踐

1. **流體單位**
   ```css
   .container {
       width: 90%;
       max-width: 1200px;
       margin: 0 auto;
   }
   ```

2. **響應式圖片**
   ```html
   <img src="image.jpg" 
        srcset="image-small.jpg 300w, image-medium.jpg 600w, image-large.jpg 900w"
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        alt="描述">
   ```

3. **觸控優化**
   ```css
   .touch-target {
       min-width: 44px;
       min-height: 44px;
       padding: 12px;
   }
   ```

## 測試指南

### 手動測試

1. **主題切換測試**
   - 點擊主題切換按鈕
   - 檢查深色/淺色主題切換
   - 驗證本地儲存功能

2. **響應式測試**
   - 調整瀏覽器視窗大小
   - 使用開發者工具模擬不同裝置
   - 測試橫向/直向模式

3. **表單驗證測試**
   - 輸入各種格式的資料
   - 測試錯誤訊息顯示
   - 驗證防抖功能

### 自動化測試

#### 單元測試
```javascript
// 主題管理測試
describe('Theme Management', () => {
    test('should set theme correctly', () => {
        setTheme('dark');
        expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
    });
});
```

#### 整合測試
```javascript
// 表單驗證測試
describe('Form Validation', () => {
    test('should validate email format', () => {
        const isValid = validateEmail('test@example.com');
        expect(isValid).toBe(true);
    });
});
```

## 效能優化

### CSS 優化
- 使用 CSS 變數減少重複
- 避免過度巢狀選擇器
- 使用 transform 進行動畫

### JavaScript 優化
- 使用防抖處理頻繁事件
- 事件委派減少事件監聽器
- 本地儲存避免重複計算

### 載入優化
- CSS 和 JavaScript 預載入
- 圖片懶載入
- 程式碼分割

## 無障礙支援

### 鍵盤導航
- 完整的 Tab 鍵導航
- 焦點指示器
- 鍵盤快捷鍵

### 螢幕閱讀器
- 語義化 HTML 結構
- ARIA 標籤
- 替代文字

### 高對比度
- 支援系統高對比度模式
- 足夠的色彩對比度
- 文字大小調整支援

## 瀏覽器支援

### 現代瀏覽器
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

### 行動瀏覽器
- iOS Safari 14+
- Chrome Mobile 90+
- Samsung Internet 14+

### 舊版瀏覽器
- 提供基本功能支援
- 漸進式增強
- 優雅降級

## 故障排除

### 常見問題

1. **主題切換無效**
   - 檢查 CSS 變數定義
   - 驗證 JavaScript 執行
   - 確認本地儲存權限

2. **響應式設計問題**
   - 檢查 viewport meta 標籤
   - 驗證 CSS 媒體查詢
   - 測試不同裝置

3. **表單驗證錯誤**
   - 檢查 JavaScript 錯誤
   - 驗證正則表達式
   - 確認事件綁定

### 除錯工具

#### 瀏覽器開發者工具
- 元素檢查器
- 網路面板
- 控制台日誌

#### 響應式測試工具
- Chrome DevTools Device Mode
- Firefox Responsive Design Mode
- 第三方響應式測試工具

## 更新日誌

### 版本 1.0.0
- 初始版本發布
- 主題管理系統
- 響應式設計
- 表單驗證
- 數位憑證皮夾整合

### 版本 1.1.0 (計劃中)
- 新增動畫效果
- 改善無障礙支援
- 效能優化
- 新增測試案例

---

**注意**：本文件會隨著系統更新而持續維護。 