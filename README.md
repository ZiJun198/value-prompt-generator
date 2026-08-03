# 價值觀圖文生成器

一個基於 Gemini API 的價值觀圖文 Prompt 生成器。

## 這是什麼？

這是我自製的 Custom ChatGPT / Custom Gemini 版本。

它只能做一件事：根據輸入的主題或格言，自動生成可直接用於 NanoBanana 的價值觀圖文 Prompt。

**沒有其他功能。**

## 使用方式

1. 輸入主題或格言（如：恒持不退、把握當下、知足感恩）
2. 按 Enter 生成
3. 複製輸出的 Prompt
4. 貼到 ChatGPT / NanoBanana 使用

## 範例輸入

```
诸法因缘生, 我师大沙门, 诸法因缘灭。常作如是说。
```

## 範例輸出

```
一張現代圖文設計風格的價值觀 Infographic 資訊圖表，採用 1:1 比例...
```

## 技術

- Gemini API
- 純前端 HTML/JS
- 護眼淺色主題
- 繁體中文介面

## 部署

可透過 GitHub Pages 部署。需設定 GitHub Secrets 注入 API Key。
