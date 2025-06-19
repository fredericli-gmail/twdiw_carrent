package com.carrent.controller;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;

/**
 * 首頁控制器
 * 
 * @author CarRent Team
 * @version 1.0.0
 */
@Controller
public class HomeController {

    private static final Logger logger = LogManager.getLogger(HomeController.class);

    /**
     * 首頁請求處理 - 會員註冊頁面
     * 
     * @param model 模型物件
     * @return 首頁模板名稱
     */
    @GetMapping("/")
    public String home(Model model) {
        logger.info("會員註冊頁面請求已接收");
        return "index";
    }

    /**
     * RWD 測試頁面
     * 
     * @param model 模型物件
     * @return RWD 測試頁面模板名稱
     */
    @GetMapping("/rwd-test")
    public String rwdTest(Model model) {
        logger.info("RWD 測試頁面請求已接收");
        return "rwd-test";
    }

    /**
     * 數位憑證皮夾測試頁面
     */
    @GetMapping("/vp-test")
    public String vpTest() {
        return "vp-test";
    }

    /**
     * 數位憑證皮夾功能示範頁面
     */
    @GetMapping("/digital-wallet-demo")
    public String digitalWalletDemo() {
        return "digital-wallet-demo";
    }
} 