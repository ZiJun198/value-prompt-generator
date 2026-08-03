# NanoBanana 圖文生成器 - 專案報告

## 概述
一個基於 Gemini API 的價值觀圖文 Prompt 生成器。使用者輸入簡短主題或格言，系統自動生成完整的 NanoBanana 圖像生成 Prompt，可直接複製到 ChatGPT 使用。

## 檔案結構
```
nanobanana-prompts/
├── index.html      # 主介面（護眼淺色主題）
├── app.js          # 核心邏輯與系統提示詞
└── REPORT.md       # 本報告
```

## 功能列表

### 核心功能
- [x] 輸入主題/格言生成 Prompt
- [x] 3 階段處理流程（內容 → 設計 → 排版）
- [x] 即時進度動畫
- [x] 輸出可複製/下載
- [x] 歷史記錄（30 筆）
- [x] 工作區持久化儲存

### API 整合
- [x] 使用者自訂 API Key（優先）
- [x] 後端 API Key 備援（GitHub Actions 注入）
- [x] 模型列表查詢
- [x] 支援所有 Gemini 模型

### 介面功能
- [x] 護眼淺色主題（#FAF9F6 背景）
- [x] 大字體長者友善設計
- [x] 繁體中文介面
- [x] 設定面板（API Key、模型選擇）
- [x] 歷史記錄面板
- [x] 響應式佈局

## 技術細節

### 系統提示詞
使用繁體中文撰寫的完整價值觀圖文生成規範，包含：
- 自主腦洞原則
- 輸入處理規則（4 種情境）
- 輸出格式要求
- 文字與版面原則
- 行為總結

### API 串接
```
端點：generativelanguage.googleapis.com/v1beta/models/{model}:generateContent
模型：gemini-2.0-flash（預設）
溫度：0.7
最大 Token：2048
```

### 儲存機制
| 資料 | Key | 說明 |
|------|-----|------|
| API Key | `nb_api_key` | 使用者自訂金鑰 |
| 模型 | `nb_model` | 選擇的模型 |
| 風格 | `nb_style` | 選擇的風格 |
| 歷史 | `nb_history` | 生成歷史（最多 30 筆）|
| 工作區 | `nb_workspace` | 輸出內容持久化 |

### 後端 API 整合
```javascript
// 優先順序：使用者輸入 > 後端金鑰
const apiKey = (userApiKey && userApiKey.length > 10) 
  ? userApiKey 
  : BACKEND_API_KEY;
```

GitHub Actions 透過 `sed` 替換 `__API_KEY__` 占位符。

## 色彩主題（護眼模式）
```css
--bg: #FAF9F6;        /* 柔和米白 */
--surface: #ffffff;   /* 純白卡片 */
--text: #2C3E50;      /* 深灰文字 */
--accent: #6B8E6B;    /* 柔和鼠尾草綠 */
--border: #D5D2CA;    /* 淺灰邊框 */
```

## 進度流程
```
階段 1：AI 正在思考內容，請稍等...（綠色）
    ↓ 1.5 秒
階段 2：AI 正在設計中（綠色）
    ↓ 1.5 秒
階段 3：AI 已完成排版！（綠色，其餘熄滅）
```

## 使用方式
1. 輸入主題或格言（如：恒持不退、把握當下）
2. 按 Enter 或點擊 ▶ 按鈕
3. 等待進度完成
4. 複製或下載生成的 Prompt
5. 貼到 ChatGPT 使用

## 部署需求
### GitHub Actions 工作流程
需建立 `.github/workflows/build.yml`，包含：
1. 程式碼檢出
2. API Key 注入（`sed` 替換）
3. 部署到 GitHub Pages

### GitHub Secrets
- `OPENROUTER_API_KEY` 或 `GEMINI_API_KEY`

## 已知限制
1. 依賴外部 API（Google Gemini）
2. API Key 暴露於前端（安全性考量）
3. 免費方案有 API 調用限制

## 未來改進
- [ ] 支援圖片上傳分析
- [ ] 多語言支援
- [ ] Prompt 模板庫
- [ ] 批次生成
- [ ] 匯出為圖片
