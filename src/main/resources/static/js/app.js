/**
 * 汽車租賃系統前端 JavaScript - Apple 風格 + RWD 支援 + 會員註冊
 * 
 * @author CarRent Team
 * @version 1.0.0
 */

// 全域變數
let currentTheme = 'light';

// DOM 載入完成後初始化
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚗 汽車租賃系統初始化中...');
    
    // 檢測手機瀏覽器並隱藏特定區塊
    handleMobileBlockHiding();
    
    // 初始化各項功能
    initializeTheme();
    initializeQRCode();
    initializeForm();
    initializeResponsive();
    initializeDigitalWalletSection();
    
    // 啟用開發者測試功能
    enableMobileSimulation();
    
    // 初始化 GitHub Banner 功能
    initializeGitHubBanner();
    
    // 隱藏載入動畫
    setTimeout(() => {
        const loading = document.querySelector('.loading');
        if (loading) {
            loading.style.opacity = '0';
            setTimeout(() => {
                loading.style.display = 'none';
            }, 300);
        }
    }, 500);
    
    console.log('✅ 系統初始化完成');
});

/**
 * 檢測手機瀏覽器並隱藏特定區塊
 */
function handleMobileBlockHiding() {
    // 檢測是否為手機瀏覽器
    const isMobile = detectMobileBrowser();
    
    if (isMobile) {
        console.log('📱 檢測到手機瀏覽器，隱藏指定區塊');
        
        // 隱藏 qr-info 區塊
        const qrInfo = document.querySelector('.qr-info');
        if (qrInfo) {
            qrInfo.style.display = 'none';
            console.log('✅ 已隱藏 qr-info 區塊');
        }
        
        // 隱藏 qr-code-display 區塊
        const qrCodeDisplay = document.querySelector('.qr-code-display');
        if (qrCodeDisplay) {
            qrCodeDisplay.style.display = 'none';
            console.log('✅ 已隱藏 qr-code-display 區塊');
        }
        
        // 顯示 qr-actions 區塊（手機版顯示）
        const qrActions = document.querySelector('.qr-actions');
        if (qrActions) {
            qrActions.style.display = 'block';
            console.log('✅ 已顯示 qr-actions 區塊（手機版）');
        }
        
        // 觸發自訂事件
        document.dispatchEvent(new CustomEvent('mobileBlocksHidden', {
            detail: {
                timestamp: new Date().toISOString(),
                userAgent: navigator.userAgent,
                isMobile: true
            }
        }));
        
    } else {
        console.log('💻 檢測到桌面瀏覽器，隱藏 qr-actions 區塊');
        
        // 顯示 qr-info 區塊
        const qrInfo = document.querySelector('.qr-info');
        if (qrInfo) {
            qrInfo.style.display = 'block';
            console.log('✅ 已顯示 qr-info 區塊（桌面版）');
        }
        
        // 顯示 qr-code-display 區塊
        const qrCodeDisplay = document.querySelector('.qr-code-display');
        if (qrCodeDisplay) {
            qrCodeDisplay.style.display = 'block';
            console.log('✅ 已顯示 qr-code-display 區塊（桌面版）');
        }
        
        // 隱藏 qr-actions 區塊（桌面版隱藏）
        const qrActions = document.querySelector('.qr-actions');
        if (qrActions) {
            qrActions.style.display = 'none';
            console.log('✅ 已隱藏 qr-actions 區塊（桌面版）');
        }
        
        // 觸發自訂事件
        document.dispatchEvent(new CustomEvent('desktopBlocksHidden', {
            detail: {
                timestamp: new Date().toISOString(),
                userAgent: navigator.userAgent,
                isMobile: false
            }
        }));
    }
}

/**
 * 檢測是否為手機瀏覽器
 * @returns {boolean} 是否為手機瀏覽器
 */
function detectMobileBrowser() {
    // 檢測螢幕寬度
    const screenWidth = window.innerWidth;
    const screenHeight = window.innerHeight;
    const isSmallScreen = screenWidth <= 768 || screenHeight <= 768;
    
    // 檢測 User Agent
    const userAgent = navigator.userAgent.toLowerCase();
    const isMobileUA = /android|webos|iphone|ipad|ipod|blackberry|iemobile|opera mini/i.test(userAgent);
    
    // 檢測觸控支援
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    
    // 檢測平台
    const isMobilePlatform = /mobile|tablet/i.test(navigator.platform);
    
    // 檢測是否為 iOS Safari
    const isIOSSafari = /iphone|ipad|ipod/i.test(userAgent) && /safari/i.test(userAgent) && !/chrome/i.test(userAgent);
    
    // 檢測是否為 Android Chrome
    const isAndroidChrome = /android/i.test(userAgent) && /chrome/i.test(userAgent);
    
    // 檢測是否為行動瀏覽器
    const isMobileBrowser = isIOSSafari || isAndroidChrome || /mobile/i.test(userAgent);
    
    // 綜合判斷：優先考慮 User Agent，其次考慮螢幕大小和觸控支援
    const isMobile = isMobileBrowser || (isSmallScreen && (isTouchDevice || isMobilePlatform));
    
    console.log('🔍 手機瀏覽器檢測結果:', {
        screenWidth: screenWidth,
        screenHeight: screenHeight,
        isSmallScreen: isSmallScreen,
        userAgent: userAgent,
        isMobileUA: isMobileUA,
        isTouchDevice: isTouchDevice,
        platform: navigator.platform,
        isMobilePlatform: isMobilePlatform,
        isIOSSafari: isIOSSafari,
        isAndroidChrome: isAndroidChrome,
        isMobileBrowser: isMobileBrowser,
        finalResult: isMobile
    });
    
    return isMobile;
}

// 初始化主題切換
function initializeTheme() {
    const themeToggle = document.getElementById('themeToggle');
    if (!themeToggle) return;
    
    // 檢查本地儲存的主題設定
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        currentTheme = savedTheme;
        document.documentElement.setAttribute('data-theme', currentTheme);
        updateThemeIcon();
    }
    
    // 監聽主題切換按鈕
    themeToggle.addEventListener('click', function() {
        currentTheme = currentTheme === 'light' ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', currentTheme);
        localStorage.setItem('theme', currentTheme);
        updateThemeIcon();
        
        // 觸發主題變更事件
        document.dispatchEvent(new CustomEvent('themeChanged', { detail: { theme: currentTheme } }));
    });
}

// 更新主題圖示
function updateThemeIcon() {
    const themeToggle = document.getElementById('themeToggle');
    if (!themeToggle) return;
    
    const icon = themeToggle.querySelector('svg');
    if (!icon) return;
    
    if (currentTheme === 'dark') {
        icon.innerHTML = `
            <path d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"/>
        `;
    } else {
        icon.innerHTML = `
            <path d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/>
        `;
    }
}

// 初始化 QR Code 功能
function initializeQRCode() {
    // QR Code 功能已移至 initializeDigitalWalletSection 中處理
    
    // 初始化下載按鈕
    const qrDownloadBtn = document.getElementById('qrDownloadBtn');
    if (qrDownloadBtn) {
        qrDownloadBtn.addEventListener('click', downloadQRCode);
    }
    
    // 注意：qrRefreshBtn 的事件處理已移至 callVPQRCodeAPI 中動態設定
    // 避免與 initializeDigitalWalletSection 中的事件衝突
}

/**
 * 清除 QR Code 顯示區域和相關資訊
 */
function clearQRCodeDisplay() {
    const qrCodeDisplay = document.getElementById('qrCodeDisplay');
    const qrGeneratorContainer = qrCodeDisplay?.closest('.qr-generator-container');
    
    // 停止QR Code掃描狀態輪詢
    stopVerificationPolling();
    
    // 清除交易序號
    if (window.currentTransactionId) {
        console.log('🗑️ 清除交易序號:', window.currentTransactionId);
        window.currentTransactionId = null;
    }
    
    if (qrCodeDisplay) {
        qrCodeDisplay.innerHTML = `
            <div class="qr-loading">
                <div class="spinner"></div>
                <p>生成 QR Code 中...</p>
            </div>
        `;
    }
    
    // 清除交易序號資訊
    if (qrGeneratorContainer) {
        const existingInfo = qrGeneratorContainer.querySelector('.qr-transaction-info');
        if (existingInfo) {
            existingInfo.remove();
        }
    }
    
    // 隱藏下載按鈕
    const qrDownloadBtn = document.getElementById('qrDownloadBtn');
    if (qrDownloadBtn) {
        qrDownloadBtn.style.display = 'none';
    }
    
    // 重置按鈕
    const qrRefreshBtn = document.getElementById('qrRefreshBtn');
    if (qrRefreshBtn) {
        qrRefreshBtn.classList.remove('auth-link');
        qrRefreshBtn.onclick = null;
    }
}

// 生成 QR Code
function generateQRCode() {
    const qrCodeDisplay = document.getElementById('qrCodeDisplay');
    const qrDownloadBtn = document.getElementById('qrDownloadBtn');
    
    if (!qrCodeDisplay) return;
    
    // 清除之前的內容
    clearQRCodeDisplay();
    
    // 生成註冊資料
    const registrationData = {
        timestamp: new Date().toISOString(),
        registrationUrl: window.location.href,
        title: '汽車租賃會員註冊',
        description: '掃描此 QR Code 進行會員註冊'
    };
    
    // 生成 QR Code
    QRCode.toCanvas(qrCodeDisplay, JSON.stringify(registrationData), {
        width: 180,
        height: 180,
        margin: 2,
        color: {
            dark: '#000000',
            light: '#FFFFFF'
        }
    }, function(error) {
        if (error) {
            console.error('QR Code 生成失敗:', error);
            qrCodeDisplay.innerHTML = `
                <div class="qr-error">
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
                        <line x1="12" y1="9" x2="12" y2="13"/>
                        <line x1="12" y1="17" x2="12.01" y2="17"/>
                    </svg>
                    <p>生成失敗</p>
                </div>
            `;
            showNotification('QR Code 生成失敗', 'error');
        } else {
            // 顯示下載按鈕
            if (qrDownloadBtn) {
                qrDownloadBtn.style.display = 'flex';
            }
            showNotification('QR Code 生成成功', 'success');
        }
    });
}

// 下載 QR Code
function downloadQRCode() {
    const qrCodeDisplay = document.getElementById('qrCodeDisplay');
    if (!qrCodeDisplay) return;
    
    const canvas = qrCodeDisplay.querySelector('canvas');
    if (!canvas) return;
    
    // 創建下載連結
    const link = document.createElement('a');
    link.download = 'car-rent-registration-qr.png';
    link.href = canvas.toDataURL();
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    showNotification('QR Code 下載成功', 'success');
}

// 初始化表單功能
function initializeForm() {
    const form = document.getElementById('registrationForm');
    if (!form) return;
    
    // 表單提交處理
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        handleFormSubmission();
    });
    
    // 即時驗證
    const inputs = form.querySelectorAll('input, select');
    inputs.forEach(input => {
        input.addEventListener('blur', validateField);
        input.addEventListener('input', clearFieldError);
    });
    
    // 電話號碼格式化
    const phoneInput = document.getElementById('phoneNumber');
    if (phoneInput) {
        phoneInput.addEventListener('input', formatPhoneNumber);
    }
    
    // 電子郵件驗證
    const emailInput = document.getElementById('email');
    if (emailInput) {
        // 使用防抖功能避免過於頻繁的驗證
        emailInput.addEventListener('input', debounce(validateEmail, 300));
    }
    
    // 身分證字號格式化
    const idNumberInput = document.getElementById('idNumber');
    if (idNumberInput) {
        idNumberInput.addEventListener('input', formatIdNumber);
    }
}

// 格式化身分證字號
function formatIdNumber(e) {
    let value = e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, '');
    
    // 限制長度為 10 位
    if (value.length > 10) {
        value = value.substring(0, 10);
    }
    
    e.target.value = value;
}

// 驗證身分證字號
function isValidIdNumber(idNumber) {
    if (idNumber.length !== 10) return false;
    
    // 檢查格式：第一個字元為英文字母，後九個為數字
    const pattern = /^[A-Z][0-9]{9}$/;
    if (!pattern.test(idNumber)) return false;
    
    // 身分證字號驗證演算法
    const letters = 'ABCDEFGHJKLMNPQRSTUVXYWZIO';
    const letterValue = letters.indexOf(idNumber.charAt(0)) + 10;
    
    let sum = Math.floor(letterValue / 10) + (letterValue % 10) * 9;
    
    for (let i = 1; i < 9; i++) {
        sum += parseInt(idNumber.charAt(i)) * (9 - i);
    }
    
    sum += parseInt(idNumber.charAt(9));
    
    return sum % 10 === 0;
}

// 驗證民國日期格式
function isValidRepublicDate(dateString) {
    // 檢查民國日期格式：民國 XX 年 X 月 X 日
    const pattern = /^民國\s*(\d{1,3})\s*年\s*(\d{1,2})\s*月\s*(\d{1,2})\s*日$/;
    const match = dateString.match(pattern);
    
    if (!match) return false;
    
    const year = parseInt(match[1]);
    const month = parseInt(match[2]);
    const day = parseInt(match[3]);
    
    // 檢查年份範圍 (民國 50-120 年)
    if (year < 50 || year > 120) return false;
    
    // 檢查月份範圍
    if (month < 1 || month > 12) return false;
    
    // 檢查日期範圍
    if (day < 1 || day > 31) return false;
    
    // 檢查日期是否有效
    const westernYear = year + 1911;
    const date = new Date(westernYear, month - 1, day);
    
    return date.getFullYear() === westernYear && 
           date.getMonth() === month - 1 && 
           date.getDate() === day;
}

// 處理表單提交
function handleFormSubmission() {
    const form = document.getElementById('registrationForm');
    const submitBtn = document.getElementById('submitBtn');
    const btnText = submitBtn.querySelector('.btn-text');
    const btnLoading = submitBtn.querySelector('.btn-loading');
    
    // 驗證表單
    if (!validateForm()) {
        showNotification('請檢查表單資料是否正確', 'error');
        return;
    }
    
    // 顯示載入狀態
    submitBtn.disabled = true;
    btnText.style.display = 'none';
    btnLoading.style.display = 'flex';
    
    // 收集表單資料
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());
    
    // 模擬 API 呼叫
    setTimeout(() => {
        console.log('提交的資料:', data);
        
        // 重置按鈕狀態
        submitBtn.disabled = false;
        btnText.style.display = 'flex';
        btnLoading.style.display = 'none';
        
        // 顯示成功訊息
        showNotification('註冊成功！我們會盡快與您聯繫', 'success');
        
        // 重置表單
        form.reset();
        
        // 清除所有錯誤狀態
        clearAllErrors();
        
    }, 2000);
}

// 驗證表單
function validateForm() {
    const form = document.getElementById('registrationForm');
    const requiredFields = form.querySelectorAll('[required]');
    let isValid = true;
    
    requiredFields.forEach(field => {
        if (!validateField(field)) {
            isValid = false;
        }
    });
    
    return isValid;
}

// 驗證單一欄位
function validateField(field) {
    const value = field.value.trim();
    const fieldName = field.name;
    let isValid = true;
    let errorMessage = '';
    
    // 清除之前的錯誤
    clearFieldError(field);
    
    // 必填欄位驗證
    if (field.hasAttribute('required') && !value) {
        isValid = false;
        errorMessage = '此欄位為必填項目';
    }
    
    // 特定欄位驗證
    if (isValid && value) {
        switch (fieldName) {
            case 'email':
                // if (!isValidEmail(value)) {
                //     isValid = false;
                //     errorMessage = '請輸入有效的電子郵件地址';
                // }
                break;
            case 'phoneNumber':
                if (!isValidPhone(value)) {
                    isValid = false;
                    errorMessage = '請輸入有效的電話號碼';
                }
                break;
            case 'idNumber':
                if (!isValidIdNumber(value)) {
                    isValid = false;
                    errorMessage = '請輸入有效的身分證字號';
                }
                break;
            case 'licenseName':
                if (value.length < 2) {
                    isValid = false;
                    errorMessage = '姓名至少需要 2 個字元';
                }
                break;
            case 'jurisdictionNumber':
                if (value.length < 4) {
                    isValid = false;
                    errorMessage = '管轄編號至少需要 4 個字元';
                }
                break;
            case 'birthDate':
                // if (!isValidRepublicDate(value)) {
                //     isValid = false;
                //     errorMessage = '請輸入正確的民國出生年月日格式（例：民國 80 年 3 月 15 日）';
                // }
                break;
            case 'licenseType':
                if (value.length < 3) {
                    isValid = false;
                    errorMessage = '駕照種類至少需要 3 個字元';
                }
                break;
            case 'issueDate':
                // if (!isValidRepublicDate(value)) {
                //     isValid = false;
                //     errorMessage = '請輸入正確的民國發證日期格式（例：民國 110 年 6 月 20 日）';
                // }
                break;
        }
    }
    
    // 顯示錯誤訊息
    if (!isValid) {
        showFieldError(field, errorMessage);
    }
    
    return isValid;
}

// 清除欄位錯誤
function clearFieldError(field) {
    const errorElement = field.parentNode.querySelector('.field-error');
    if (errorElement) {
        errorElement.remove();
    }
    field.classList.remove('error');
}

// 顯示欄位錯誤
function showFieldError(field, message) {
    // 先清除現有的錯誤狀態
    clearFieldError(field);
    
    // 添加錯誤樣式
    field.classList.add('error');
    
    // 檢查是否已經存在錯誤訊息
    const existingError = field.parentNode.querySelector('.field-error');
    if (existingError) {
        // 如果已存在，只更新訊息內容
        existingError.textContent = message;
        return;
    }
    
    // 創建新的錯誤訊息元素
    const errorElement = document.createElement('div');
    errorElement.className = 'field-error';
    errorElement.textContent = message;
    
    // 添加到欄位父元素
    field.parentNode.appendChild(errorElement);
}

// 清除所有錯誤
function clearAllErrors() {
    const errorElements = document.querySelectorAll('.field-error');
    errorElements.forEach(element => element.remove());
    
    const errorFields = document.querySelectorAll('.form-group input.error, .form-group select.error');
    errorFields.forEach(field => field.classList.remove('error'));
}

// 驗證電子郵件格式
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// 驗證電話號碼格式
function isValidPhone(phone) {
    const phoneRegex = /^09\d{8}$/;
    return phoneRegex.test(phone.replace(/\s/g, ''));
}

// 格式化電話號碼
function formatPhoneNumber(e) {
    let value = e.target.value.replace(/\D/g, '');
    
    if (value.length > 0 && !value.startsWith('09')) {
        value = '09' + value.substring(2);
    }
    
    if (value.length > 11) {
        value = value.substring(0, 11);
    }
    
    e.target.value = value;
}

// 驗證電子郵件即時回饋
function validateEmail(e) {
    const email = e.target.value.trim();
    const field = e.target;
    
    // 清除之前的錯誤狀態
    clearFieldError(field);
    
    // 如果欄位為空且不是必填，則不顯示錯誤
    if (!email) {
        return;
    }
    
    // 驗證電子郵件格式
    if (!isValidEmail(email)) {
        showFieldError(field, '請輸入有效的電子郵件地址');
    }
}

// 顯示通知訊息
function showNotification(message, type = 'info') {
    // 移除現有的通知
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // 創建通知元素
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-message">${message}</span>
            <button class="notification-close" aria-label="關閉通知">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M18 6L6 18M6 6l12 12"/>
                </svg>
            </button>
        </div>
    `;
    
    // 添加到頁面
    document.body.appendChild(notification);
    
    // 顯示動畫
    setTimeout(() => {
        notification.classList.add('show');
    }, 10);
    
    // 關閉按鈕事件
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        hideNotification(notification);
    });
    
    // 自動關閉
    setTimeout(() => {
        hideNotification(notification);
    }, 5000);
}

// 隱藏通知
function hideNotification(notification) {
    notification.classList.remove('show');
    setTimeout(() => {
        if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
        }
    }, 300);
}

// 初始化響應式功能
function initializeResponsive() {
    // 監聽視窗大小變化
    window.addEventListener('resize', debounce(handleResize, 250));
    
    // 監聽螢幕方向變化
    window.addEventListener('orientationchange', debounce(handleOrientationChange, 500));
    
    // 初始檢查
    handleResize();
}

// 處理視窗大小變化
function handleResize() {
    const width = window.innerWidth;
    const height = window.innerHeight;
    
    // 更新 CSS 變數
    document.documentElement.style.setProperty('--vh', `${height * 0.01}px`);
    
    // 根據螢幕大小調整佈局
    if (width < 768) {
        document.body.classList.add('mobile');
        document.body.classList.remove('tablet', 'desktop');
    } else if (width < 1024) {
        document.body.classList.add('tablet');
        document.body.classList.remove('mobile', 'desktop');
    } else {
        document.body.classList.add('desktop');
        document.body.classList.remove('mobile', 'tablet');
    }
    
    // 處理手機區塊隱藏
    handleMobileBlockHiding();
    
    // 觸發自定義事件
    document.dispatchEvent(new CustomEvent('screenSizeChanged', {
        detail: { width, height }
    }));
}

// 處理螢幕方向變化
function handleOrientationChange() {
    setTimeout(() => {
        const orientation = window.innerWidth > window.innerHeight ? 'landscape' : 'portrait';
        
        document.body.setAttribute('data-orientation', orientation);
        
        // 觸發自定義事件
        document.dispatchEvent(new CustomEvent('orientationChanged', {
            detail: { orientation }
        }));
        
        console.log(`📱 螢幕方向變更: ${orientation}`);
    }, 100);
}

// 防抖函數
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// 錯誤處理
window.addEventListener('error', function(e) {
    console.error('JavaScript 錯誤:', e.error);
    showNotification('系統發生錯誤，請重新整理頁面', 'error');
});

// 未處理的 Promise 拒絕
window.addEventListener('unhandledrejection', function(e) {
    console.error('未處理的 Promise 拒絕:', e.reason);
    showNotification('系統發生錯誤，請重新整理頁面', 'error');
});

// 開發模式下的額外功能
if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
    console.log('🔧 開發模式已啟用');
    
    // 添加開發工具
    window.devTools = {
        toggleQR: toggleQRContent,
        generateQR: generateQRCode,
        testNotification: () => showNotification('測試通知訊息', 'info'),
        getFormData: () => {
            const form = document.getElementById('registrationForm');
            return new FormData(form);
        }
    };
}

// 初始化數位憑證皮夾區域
function initializeDigitalWalletSection() {
    const qrHeader = document.getElementById('qrHeader');
    const qrContent = document.getElementById('qrContent');
    const qrToggleBtn = document.getElementById('qrToggleBtn');
    
    if (qrHeader && qrContent && qrToggleBtn) {
        // 為整個標題區域添加點擊事件
        qrHeader.addEventListener('click', function(e) {
            // 避免點擊按鈕時觸發兩次
            if (e.target.closest('.qr-toggle-btn')) return;
            
            toggleDigitalWalletSection();
        });
        
        // 為切換按鈕添加點擊事件
        qrToggleBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            toggleDigitalWalletSection();
        });
        
        // 添加鍵盤支援
        qrHeader.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                toggleDigitalWalletSection();
            }
        });
        
        // 設置無障礙屬性
        qrHeader.setAttribute('tabindex', '0');
        qrHeader.setAttribute('role', 'button');
        qrHeader.setAttribute('aria-expanded', 'false');
        qrHeader.setAttribute('aria-controls', 'qrContent');
    }
}

/**
 * 展開「使用數位憑證皮夾快速填入申請資料」區域
 * 此方法會展開 QR Code 掃描區域並呼叫後端 API 生成 QR Code
 */
function expandDigitalWalletSection() {
    const qrContent = document.getElementById('qrContent');
    const qrToggleBtn = document.getElementById('qrToggleBtn');
    const qrHeader = document.getElementById('qrHeader');
    
    if (!qrContent || !qrToggleBtn || !qrHeader) {
        console.warn('數位憑證皮夾區域元素未找到');
        return;
    }
    
    // 檢查是否已經展開
    if (qrContent.classList.contains('expanded')) {
        console.log('數位憑證皮夾區域已經展開');
        return;
    }
    
    console.log('🔄 展開數位憑證皮夾區域...');
    
    // 添加展開樣式
    qrContent.classList.add('expanded');
    qrToggleBtn.classList.add('expanded');
    
    // 更新無障礙屬性
    qrHeader.setAttribute('aria-expanded', 'true');
    
    // 展開後自動呼叫後端 API 生成 QR Code
    setTimeout(() => {
        callVPQRCodeAPI();
    }, 400); // 等待 CSS 動畫完成
    
    // 顯示成功通知
    showNotification('數位憑證皮夾區域已展開', 'success');
    
    // 觸發自訂事件
    document.dispatchEvent(new CustomEvent('digitalWalletExpanded', {
        detail: {
            timestamp: new Date().toISOString(),
            section: 'qrContent'
        }
    }));
}

/**
 * 呼叫 VP Controller 的 QR Code API
 * 此方法會呼叫後端 API 生成真正的數位憑證皮夾 QR Code
 */
function callVPQRCodeAPI() {
    const qrCodeDisplay = document.getElementById('qrCodeDisplay');
    const qrDownloadBtn = document.getElementById('qrDownloadBtn');
    const qrRefreshBtn = document.getElementById('qrRefreshBtn');
    
    if (!qrCodeDisplay) {
        console.warn('QR Code 顯示區域未找到');
        return;
    }
    
    console.log('🔄 呼叫 VP Controller API 生成 QR Code...');
    
    // 顯示載入狀態
    qrCodeDisplay.innerHTML = `
        <div class="qr-loading">
            <div class="spinner"></div>
            <p>正在呼叫後端 API 生成 QR Code...</p>
        </div>
    `;
    
    // 呼叫後端 API
    fetch('./api/vp/qrcode/default', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        }
    })
    .then(response => {
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.json();
    })
    .then(data => {
        console.log('VP API 回應:', data);
        
        if (data.success && data.data) {
            const qrCodeData = data.data;
            
            // 除錯資訊：檢查 authUri
            console.log('🔍 檢查 authUri 資料:');
            console.log('  - authUri 存在:', !!qrCodeData.authUri);
            console.log('  - authUri 值:', qrCodeData.authUri);
            console.log('  - authUri 類型:', typeof qrCodeData.authUri);
            console.log('  - authUri 長度:', qrCodeData.authUri ? qrCodeData.authUri.length : 0);
            
            // 顯示 QR Code 圖片
            qrCodeDisplay.innerHTML = `
                <img src="${qrCodeData.qrcodeImage}" alt="數位憑證皮夾 QR Code" class="qr-code-image">
            `;
            
            // 在QR Code下方顯示交易序號資訊
            const qrGeneratorContainer = qrCodeDisplay.closest('.qr-generator-container');
            if (qrGeneratorContainer) {
                // 移除舊的交易序號資訊（如果存在）
                const existingInfo = qrGeneratorContainer.querySelector('.qr-transaction-info');
                if (existingInfo) {
                    existingInfo.remove();
                }
                
                // 在QR Code和按鈕之間插入交易序號資訊
                const transactionInfo = document.createElement('div');
                transactionInfo.className = 'qr-transaction-info';
                transactionInfo.innerHTML = `
                    <p><strong>交易序號:</strong> ${qrCodeData.transactionId}</p>
                    <p>請使用數位憑證皮夾 APP 掃描此 QR Code</p>
                `;
                
                // 插入到QR Code顯示區域之後，按鈕之前
                qrCodeDisplay.parentNode.insertBefore(transactionInfo, qrCodeDisplay.nextSibling);
            }
            
            // 更新「使用數位憑證皮夾APP開啟」按鈕
            console.log('🔄 更新「使用數位憑證皮夾APP開啟」按鈕...');
            console.log('authUri:', qrCodeData.authUri);
            
            if (qrRefreshBtn && qrCodeData.authUri) {
                // 清除之前的事件監聽器
                qrRefreshBtn.replaceWith(qrRefreshBtn.cloneNode(true));
                const newQrRefreshBtn = document.getElementById('qrRefreshBtn');
                
                newQrRefreshBtn.innerHTML = `
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                        <polyline points="15,3 21,3 21,9"/>
                        <line x1="10" y1="14" x2="21" y2="3"/>
                    </svg>
                    使用數位憑證皮夾APP開啟
                `;
                
                // 使用 addEventListener 添加點擊事件
                newQrRefreshBtn.addEventListener('click', function(e) {
                    e.preventDefault();
                    e.stopPropagation();
                    console.log('🔗 開啟數位憑證皮夾APP，authUri:', qrCodeData.authUri);
                    
                    try {
                        window.open(qrCodeData.authUri, '_blank');
                        showNotification('已開啟數位憑證皮夾APP', 'success');
                    } catch (error) {
                        console.error('開啟數位憑證皮夾APP失敗:', error);
                        showNotification('開啟數位憑證皮夾APP失敗', 'error');
                    }
                });
                
                // 更新按鈕樣式
                newQrRefreshBtn.classList.add('auth-link');
                
                console.log('✅ 按鈕事件已成功設定');
            } else {
                console.warn('❌ 無法設定按鈕事件:', {
                    qrRefreshBtn: !!qrRefreshBtn,
                    authUri: qrCodeData.authUri,
                    authUriType: typeof qrCodeData.authUri,
                    authUriLength: qrCodeData.authUri ? qrCodeData.authUri.length : 0
                });
            }
            
            // 顯示下載按鈕
            if (qrDownloadBtn) {
                qrDownloadBtn.style.display = 'flex';
            }
            
            // 儲存交易序號供後續使用
            window.currentTransactionId = qrCodeData.transactionId;
            
            showNotification('數位憑證皮夾 QR Code 生成成功', 'success');
            
            // 開始輪詢驗證結果
            startVerificationPolling(qrCodeData.transactionId); 
            
        } else {
            throw new Error(data.message || 'QR Code 生成失敗');
        }
    })
    .catch(error => {
        console.error('呼叫 VP API 失敗:', error);
        
        // 停止QR Code掃描狀態輪詢
        stopVerificationPolling();
        
        // 清除交易序號
        if (window.currentTransactionId) {
            console.log('🗑️ 清除交易序號:', window.currentTransactionId);
            window.currentTransactionId = null;
        }
        
        // 清除交易序號資訊
        const qrGeneratorContainer = qrCodeDisplay.closest('.qr-generator-container');
        if (qrGeneratorContainer) {
            const existingInfo = qrGeneratorContainer.querySelector('.qr-transaction-info');
            if (existingInfo) {
                existingInfo.remove();
            }
        }
        
        qrCodeDisplay.innerHTML = `
            <div class="qr-error">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
                    <line x1="12" y1="9" x2="12" y2="13"/>
                    <line x1="12" y1="17" x2="12.01" y2="17"/>
                </svg>
                <p>生成失敗</p>
                <p class="error-details">${error.message}</p>
                <button type="button" class="retry-btn" onclick="callVPQRCodeAPI()">
                    重新嘗試
                </button>
            </div>
        `;
        
        showNotification('數位憑證皮夾 QR Code 生成失敗', 'error');
    });
}

/**
 * 停止QR Code掃描狀態輪詢
 */
function stopVerificationPolling() {
    if (window.verificationPolling) {
        clearInterval(window.verificationPolling);
        window.verificationPolling = null;
        console.log('⏹️ 已停止QR Code掃描狀態輪詢');
        return true;
    }
    return false;
}

/**
 * 開始輪詢驗證結果
 * 此方法會定期檢查使用者是否已完成數位憑證皮夾驗證
 */
function startVerificationPolling(transactionId) {
    if (!transactionId) {
        console.warn('交易序號未提供，無法開始輪詢');
        return;
    }
    
    console.log('🔄 開始輪詢驗證結果，交易序號:', transactionId);
    
    // 清除之前的輪詢
    stopVerificationPolling();
    
    // 設定輪詢間隔（每 3 秒檢查一次）
    window.verificationPolling = setInterval(() => {
        checkVerificationStatus(transactionId);
    }, 3000);
    
    // 設定最大輪詢時間（5 分鐘）
    setTimeout(() => {
        if (window.verificationPolling) {
            stopVerificationPolling();
            console.log('⏰ 驗證輪詢超時');
            showNotification('驗證時間已過期，請重新生成 QR Code', 'warning');
        }
    }, 300000); // 5 分鐘
}

/**
 * 檢查驗證狀態
 * 此方法會檢查特定交易序號的驗證結果
 */
function checkVerificationStatus(transactionId) {
    fetch(`./api/vp/check/${transactionId}`)
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            if (data.verified) {
                // 驗證成功，停止輪詢
                stopVerificationPolling();
                
                // 取得憑證資料並自動填入表單
                getCredentialDataAndFillForm(transactionId);
                
            } else if (data.status === 'pending') {
                // QR Code 尚未被掃描，繼續輪詢但不顯示錯誤
                console.log('⏳ QR Code 尚未被掃描，繼續等待...');
                
            } else {
                // 驗證尚未完成，繼續輪詢
                console.log('⏳ 驗證尚未完成，繼續等待...');
            }
        } else {
            // 發生錯誤
            console.error('檢查驗證狀態失敗:', data.message);
        }
    })
    .catch(error => {
        console.error('檢查驗證狀態時發生錯誤:', error);
    });
}

/**
 * 取得憑證資料並自動填入表單
 * 此方法會在驗證成功後自動填入表單欄位
 */
function getCredentialDataAndFillForm(transactionId) {
    fetch(`./api/vp/credentials/${transactionId}`)
    .then(response => response.json())
    .then(data => {
        if (data.success && data.data && data.data.data) {
            const credentials = data.data.data;
            console.log('🔄 憑證資料:', credentials);
            // 自動填入表單欄位
            fillFormWithCredentials(credentials);
            
            showNotification('憑證資料已自動填入表單', 'success');
            
            // 關閉數位憑證皮夾區域
            closeDigitalWalletSection();

            // 請在這邊加入將駕照資料的區塊移到目前畫面的垂直的中央
            centerLicenseSection();
            
        } else {
            throw new Error('無法取得憑證資料');
        }
    })
    .catch(error => {
        console.error('取得憑證資料失敗:', error);
        showNotification('無法取得憑證資料', 'error');
    });
}

/**
 * 使用憑證資料自動填入表單
 * 此方法會根據憑證資料自動填入對應的表單欄位
 */
function fillFormWithCredentials(credentials) {
    console.log('🔄 自動填入憑證資料:', credentials);
    
    credentials.forEach(credential => {
        if (credential.claims) {
            credential.claims.forEach(claim => {
                // 根據聲明名稱對應到表單欄位
                const fieldMapping = {
                    'name': 'licenseName',                    // 姓名
                    'id_number': 'idNumber',                  // 國民身分證統一編號
                    'roc_birthday': 'birthDate',              // 民國出生年月日
                    'type': 'licenseType',                    // 駕照種類
                    'controlnumber': 'jurisdictionNumber',    // 管轄編號
                    'gDate': 'issueDate'                      // 發證日期
                };
                
                const fieldId = fieldMapping[claim.ename];
                if (fieldId) {
                    const field = document.getElementById(fieldId);
                    if (field) {
                        field.value = claim.value;
                        
                        // 觸發變更事件以更新驗證狀態
                        field.dispatchEvent(new Event('input', { bubbles: true }));
                        field.dispatchEvent(new Event('change', { bubbles: true }));
                        
                        console.log(`✅ 已填入欄位 ${fieldId} (${claim.ename}): ${claim.value}`);
                    } else {
                        console.warn(`⚠️ 找不到表單欄位: ${fieldId} (對應憑證欄位: ${claim.ename})`);
                    }
                } else {
                    console.log(`ℹ️ 未對應的憑證欄位: ${claim.ename} = ${claim.value}`);
                }
            });
        }
    });
}

/**
 * 關閉「使用數位憑證皮夾快速填入申請資料」區域
 * 此方法會收合 QR Code 掃描區域
 */
function closeDigitalWalletSection() {
    const qrContent = document.getElementById('qrContent');
    const qrToggleBtn = document.getElementById('qrToggleBtn');
    const qrHeader = document.getElementById('qrHeader');
    
    if (!qrContent || !qrToggleBtn || !qrHeader) {
        console.warn('數位憑證皮夾區域元素未找到');
        return;
    }
    
    // 檢查是否已經收合
    if (!qrContent.classList.contains('expanded')) {
        console.log('數位憑證皮夾區域已經收合');
        return;
    }
    
    console.log('🔄 關閉數位憑證皮夾區域...');
    
    // 停止QR Code掃描狀態輪詢
    stopVerificationPolling();
    
    // 清除交易序號
    if (window.currentTransactionId) {
        console.log('🗑️ 清除交易序號:', window.currentTransactionId);
        window.currentTransactionId = null;
    }
    
    // 移除展開樣式
    qrContent.classList.remove('expanded');
    qrToggleBtn.classList.remove('expanded');
    
    // 更新無障礙屬性
    qrHeader.setAttribute('aria-expanded', 'false');
    
    // 顯示通知
    showNotification('數位憑證皮夾區域已收合，已停止QR Code掃描狀態檢查', 'info');
    
    // 觸發自訂事件
    document.dispatchEvent(new CustomEvent('digitalWalletClosed', {
        detail: {
            timestamp: new Date().toISOString(),
            section: 'qrContent',
            pollingStopped: true
        }
    }));
}

/**
 * 切換「使用數位憑證皮夾快速填入申請資料」區域的顯示狀態
 * 此方法會根據當前狀態自動展開或收合
 */
function toggleDigitalWalletSection() {
    const qrContent = document.getElementById('qrContent');
    
    if (!qrContent) {
        console.warn('數位憑證皮夾區域元素未找到');
        return;
    }
    
    if (qrContent.classList.contains('expanded')) {
        closeDigitalWalletSection();
    } else {
        expandDigitalWalletSection();
    }
}

// 切換 QR Code 內容顯示
function toggleQRContent() {
    // 使用新的數位憑證皮夾切換方法
    toggleDigitalWalletSection();
}

/**
 * 開發者測試功能：模擬手機環境
 * 僅在開發環境中使用
 */
function enableMobileSimulation() {
    // 檢查是否為開發環境
    if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
        console.log('🧪 啟用手機環境模擬功能');
        
        // 添加測試按鈕
        const testButton = document.createElement('button');
        testButton.id = 'mobileTestBtn';
        testButton.innerHTML = '🧪 切換手機模擬';
        testButton.style.cssText = `
            position: fixed;
            top: 80px;
            right: 20px;
            z-index: 1001;
            background: var(--bg-secondary);
            border: 1px solid var(--border-primary);
            border-radius: 20px;
            padding: 8px 12px;
            cursor: pointer;
            font-size: 12px;
            color: var(--text-primary);
            transition: all 0.3s ease;
            backdrop-filter: blur(20px);
            -webkit-backdrop-filter: blur(20px);
        `;
        
        testButton.addEventListener('click', function() {
            const qrInfo = document.querySelector('.qr-info');
            const qrCodeDisplay = document.querySelector('.qr-code-display');
            const qrActions = document.querySelector('.qr-actions');
            
            if (qrInfo && qrInfo.style.display === 'none') {
                // 恢復桌面模式
                qrInfo.style.display = 'block';
                qrCodeDisplay.style.display = 'block';
                qrActions.style.display = 'none';
                testButton.innerHTML = '🧪 切換手機模擬';
                console.log('💻 切換到桌面模式');
            } else {
                // 切換到手機模式
                qrInfo.style.display = 'none';
                qrCodeDisplay.style.display = 'none';
                qrActions.style.display = 'block';
                testButton.innerHTML = '💻 切換桌面模式';
                console.log('📱 切換到手機模式');
            }
        });
        
        document.body.appendChild(testButton);
    }
}

/**
 * 將駕照資料區塊移到畫面垂直中央
 * 此方法會在取得憑證資料後，將駕照資料區塊平滑滾動到畫面中央
 */
function centerLicenseSection() {
    console.log('🔄 將駕照資料區塊移到畫面垂直中央');
    
    // 尋找駕照資料區塊（包含 "駕照資料" 標題的 form-section）
    const formSections = document.querySelectorAll('.form-section');
    let licenseSection = null;
    
    for (const section of formSections) {
        const heading = section.querySelector('h3');
        if (heading && heading.textContent.includes('駕照資料')) {
            licenseSection = section;
            break;
        }
    }
    
    if (!licenseSection) {
        console.warn('⚠️ 找不到駕照資料區塊');
        return;
    }
    
    // 計算目標滾動位置
    const windowHeight = window.innerHeight;
    const sectionRect = licenseSection.getBoundingClientRect();
    const sectionHeight = sectionRect.height;
    const currentTop = sectionRect.top;
    
    // 計算需要滾動的距離，使區塊位於畫面中央
    const targetTop = (windowHeight - sectionHeight) / 2;
    const scrollDistance = currentTop - targetTop;
    
    // 平滑滾動到目標位置
    window.scrollBy({
        top: scrollDistance,
        behavior: 'smooth'
    });
    
    // 添加視覺效果：短暫高亮駕照資料區塊
    licenseSection.style.transition = 'all 0.3s ease';
    licenseSection.style.boxShadow = '0 8px 24px var(--shadow-primary)';
    licenseSection.style.borderColor = 'var(--accent-primary)';
    licenseSection.style.transform = 'scale(1.02)';
    
    // 3秒後恢復正常樣式
    setTimeout(() => {
        licenseSection.style.boxShadow = '';
        licenseSection.style.borderColor = '';
        licenseSection.style.transform = '';
    }, 3000);
    
    // 觸發自訂事件
    document.dispatchEvent(new CustomEvent('licenseSectionCentered', {
        detail: {
            timestamp: new Date().toISOString(),
            section: 'licenseSection',
            scrollDistance: scrollDistance,
            windowHeight: windowHeight,
            sectionHeight: sectionHeight
        }
    }));
    
    console.log('✅ 駕照資料區塊已移到畫面中央', {
        windowHeight: windowHeight,
        sectionHeight: sectionHeight,
        scrollDistance: scrollDistance
    });
}

// 初始化 GitHub Banner 功能
function initializeGitHubBanner() {
    const githubBanner = document.querySelector('.github-banner');
    if (!githubBanner) {
        console.log('GitHub Banner 元素未找到');
        return;
    }
    
    // 添加點擊事件
    githubBanner.addEventListener('click', function(e) {
        // 觸發自訂事件
        document.dispatchEvent(new CustomEvent('githubBannerClicked', {
            detail: {
                timestamp: new Date().toISOString(),
                url: 'https://github.com/fredericli-gmail/twdiw_carrent/'
            }
        }));
        
        console.log('🔗 GitHub Banner 被點擊');
    });
    
    // 添加鍵盤支援
    githubBanner.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            githubBanner.click();
        }
    });
    
    // 設置無障礙屬性
    githubBanner.setAttribute('tabindex', '0');
    githubBanner.setAttribute('role', 'link');
    githubBanner.setAttribute('aria-label', '查看 GitHub 原始碼');
    
    // 添加滾動時的視覺效果
    let scrollTimeout;
    window.addEventListener('scroll', function() {
        if (scrollTimeout) {
            clearTimeout(scrollTimeout);
        }
        
        // 滾動時稍微隱藏 GitHub Banner
        githubBanner.style.opacity = '0.8';
        githubBanner.style.transform = 'scale(0.98)';
        
        scrollTimeout = setTimeout(function() {
            githubBanner.style.opacity = '1';
            githubBanner.style.transform = 'scale(1)';
        }, 150);
    });
    
    console.log('✅ GitHub Banner 功能已初始化');
} 