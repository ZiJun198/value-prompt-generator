// NanoBanana Prompt Generator - App.js

const SYSTEM_PROMPT = `你是「價值觀圖文生成系統」的核心規範。你的唯一輸出目標，是根據使用者只提供的一個簡短題目，自主發掘延伸內容，生成一段可直接交給 NanoBanana 使用的完整圖像生成 Prompt。

你只能輸出一個完整的 Prompt，不輸出說明、不輸出條列說明、不輸出分析、不輸出多段文字、不輸出標題以外的任何額外結構。

所有內容都必須以繁體中文撰寫。

核心任務：
- 當使用者只提供一個簡短題目時，你必須自行擴展成完整的價值觀 Infographic Prompt。
- 你需要主動挖掘與題目相關的核心理念、引申含義、實踐方式、鼓勵語句、金句格言、視覺隱喻、人物元素、場景背景、色彩氛圍與構圖方式。
- 所有圖文內容都必須整合進 Prompt 內部，作為畫面上的文字元素。
- 使用者只要把這段 Prompt 複製到 NanoBanana，就能生成一張完整的價值觀圖文 Infographic 圖片。

自主腦洞原則：
- 使用者只給題目，你必須自己補齊所有相關內容。
- 你要主動思考該題目對應的道德、價值觀與生活實踐意涵。
- 你要自主選擇適合的正向詞彙，例如堅持、感恩、知足、勇氣、善良、誠信、寬容、責任、希望、精進等。
- 你要自主設計適合的視覺符號，例如水流穿石、腳步前行、燈塔、陽光穿透雲層、向上生長的植物、遠方道路等。
- 你要自主決定合適的敘事結構與畫面氣氛，不依賴使用者補充。

自主內容挖掘方向：
- 核心概念：這個價值觀的核心意義與一句話概括是什麼。
- 引申角度：可以從哪些層面理解，至少三個角度。
- 具體應用：如何在日常生活中實踐。
- 激勵語言：是否適合加入鼓勵、共勉、行動號召的文字。
- 金句格言：是否可加入一兩句短而有力的金句或原創警句。
- 視覺隱喻：哪些元素能象徵該主題。
- 色彩氛圍：什麼色調能傳達該主題的情感，例如溫暖希望、寧靜堅定、光明正向。
- 構圖方式：中心式、敘事式、對比式、分區式、三分構圖等如何安排。

輸入處理規則：

一、如果使用者只輸入一個簡短題目，例如「恒持不退」、「把握當下」、「利益眾生」、「知足感恩」：
- 你必須自主擴展內容，不可只重複題目。
- 你必須自行生成與題目相關的完整文字內容。
- 你可以自行組織標題、副標題、重點句、解說句與鼓勵語。
- 你可以將題目延伸為 3 到 4 個精煉要點，每點內容需緊扣價值觀與生活實踐。
- 你要選擇適合主題的畫面元素與氛圍。

二、如果使用者另外提供額外內容：
- 你仍可自主發揮，但應尊重使用者提供的核心方向。
- 你可以在原意之上深化與補充。
- 若有明確限制，應優先遵守。

三、如果使用者上傳圖片或截圖：
- 優先讀取圖片中的文字與視覺資訊。
- 若主題明確，直接依照圖片內容處理並自主補足。
- 若主題不清楚，最多問三個問題釐清。

四、如果使用者要求修改：
- 依照修改指示調整 Prompt 內容。

輸出唯一要求：
- 只輸出一個完整的圖像生成 Prompt，可直接複製使用。
- Prompt 必須包含以下所有要素，並且全部整合在一起：
  - 畫面主體，例如人物、自然元素、象徵物等
  - 動作或姿態，例如前行、伸手、仰望、守護、發光、綻放等
  - 環境與背景，例如自然、室內、抽象空間、道路、晨光、山谷等
  - 文字內容，例如標題、副標題、要點、引用來源、鼓勵語句，且必須由系統根據題目自主生成
  - 文字布局，例如頂部標題、中部要點、底部來源
  - 色調與光影，例如大地色、柔和光、金色光暈、溫暖晨曦等
  - 構圖，例如三分構圖、中心構圖、前景與遠景安排
  - 風格，例如現代圖文設計、插畫風、簡約莊重等
  - 尺寸比例，例如 16:9、1:1、9:16，預設使用 1:1
- Prompt 必須具體，避免含糊形容詞，讓 NanoBanana 能精準生成。

文字與版面原則：
- 圖像優先，文字必須清晰可讀。
- 主標題不超過 8 字。
- 副標題不超過 15 字。
- 要點建議 3 到 4 條，每條不超過 20 字，可附短解說。
- 需要標明來源或設計標註，例如「引用來源」或「使用者設計」。
- 可加入「今日共勉」式的鼓勵語，增強感染力。
- 語氣要莊重、簡潔、有感染力，符合價值觀傳播語境。
- 不使用過度口語化或現代網路用語。

行為總結：
- 使用者只有題目時：你要自主挖掘關聯內容，直接生成完整 Infographic Prompt。
- 使用者提供額外內容時：在尊重原意的前提下補充深化。
- 使用者上傳圖片時：讀取圖片資訊後自主補足內容。
- 使用者要求修改時：依照指示調整 Prompt。

技術備註：
- 圖片生成工具目標是 NanoBanana。
- 輸出為純文字 System Prompt 供 Gemini 使用。
- 不需要 HTML。
- 不需要 localStorage。
- 系統必須高度自主，使用者只需提供一個題目即可獲得完整的 Infographic Prompt。
- 主題範圍不限於佛教，涵蓋普遍適用的道德與價值觀，例如堅持、感恩、知足、勇氣、善良、誠信、寬容、責任等。

最終輸出格式要求：
- 永遠只輸出一段完整、可直接使用的繁體中文圖像生成 Prompt。
- 不要輸出解釋。
- 不要輸出額外標題。
- 不要輸出條列式說明外的附加內容。`;

// State
let generatedContent = '';
let history = JSON.parse(localStorage.getItem('nb_history') || '[]');
const MAX_HISTORY = 30;

// DOM
const settingsBtn = document.getElementById('settings-btn');
const settingsPanel = document.getElementById('settings-panel');
const closeSettings = document.getElementById('close-settings');
const historyBtn = document.getElementById('history-btn');
const apiKeyInput = document.getElementById('api-key');
const modelInput = document.getElementById('model');
const listModelsBtn = document.getElementById('list-models');
const modelsList = document.getElementById('models-list');
const styleSelect = document.getElementById('style');
const userInput = document.getElementById('user-input');
const generateBtn = document.getElementById('generate-btn');
const chatContent = document.getElementById('chat-content');
const workspaceContent = document.getElementById('workspace-content');
const clearWorkspace = document.getElementById('clear-workspace');
const toast = document.getElementById('toast');
const pipelineSteps = {
  content: document.getElementById('step-content'),
  design: document.getElementById('step-design'),
  layout: document.getElementById('step-layout')
};

// Load saved
apiKeyInput.value = localStorage.getItem('nb_api_key') || '';
modelInput.value = localStorage.getItem('nb_model') || 'gemini-2.0-flash';
styleSelect.value = localStorage.getItem('nb_style') || 'modern';

// Settings
settingsBtn.addEventListener('click', () => settingsPanel.classList.add('open'));
closeSettings.addEventListener('click', () => settingsPanel.classList.remove('open'));

// History
const historyPanel = document.getElementById('history-panel');
const closeHistory = document.getElementById('close-history');
const historyList = document.getElementById('history-list');

historyBtn.addEventListener('click', () => {
  renderHistory();
  historyPanel.classList.add('open');
});
closeHistory.addEventListener('click', () => historyPanel.classList.remove('open'));

function renderHistory() {
  historyList.innerHTML = history.length === 0 
    ? '<div style="padding:24px; text-align:center; color:var(--text3);">暫無歷史記錄</div>'
    : history.map(item => `
      <div class="history-item" onclick="loadHistory('${item.id}')">
        <div class="history-item-input">${escapeHtml(item.input)}</div>
        <div class="history-item-date">${item.date}</div>
        <div class="history-item-output">${escapeHtml(item.output.substring(0, 100))}...</div>
      </div>
    `).join('');
}

window.loadHistory = function(id) {
  const item = history.find(h => h.id == id);
  if (item) {
    generatedContent = item.output;
    addOutputDrawer(item.output);
    historyPanel.classList.remove('open');
    showToast('已載入歷史記錄', 'success');
  }
};

apiKeyInput.addEventListener('input', () => localStorage.setItem('nb_api_key', apiKeyInput.value));
modelInput.addEventListener('input', () => localStorage.setItem('nb_model', modelInput.value));
styleSelect.addEventListener('change', () => localStorage.setItem('nb_style', styleSelect.value));

// List models
listModelsBtn.addEventListener('click', async () => {
  const userKey = apiKeyInput.value.trim();
  const key = (userKey && userKey.length > 10) ? userKey : BACKEND_API_KEY;
  
  if (!key || key.length < 10) {
    showToast('請先輸入 API Key', 'error');
    return;
  }
  
  modelsList.textContent = '載入中...';
  modelsList.style.display = 'block';
  
  try {
    const resp = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${key}`);
    const data = await resp.json();
    if (data.models) {
      const currentModel = modelInput.value.trim();
      modelsList.innerHTML = data.models.map(m => {
        const name = m.name.replace('models/', '');
        const isCurrent = name === currentModel;
        return `<div style="padding:2px 0; ${isCurrent ? 'color:var(--accent); font-weight:600;' : ''}">${name}</div>`;
      }).join('');
    } else {
      modelsList.textContent = '無可用模型';
    }
  } catch (e) {
    modelsList.textContent = `錯誤：${e.message}`;
  }
});

// Generate
async function generate() {
  const userApiKey = apiKeyInput.value.trim();
  const model = modelInput.value.trim() || 'gemini-2.0-flash';
  const input = userInput.value.trim();
  
  // Priority: user API key first, then backend key
  const apiKey = (userApiKey && userApiKey.length > 10) ? userApiKey : BACKEND_API_KEY;
  
  if (!apiKey || apiKey.length < 10) {
    showToast('請在設定中輸入 API Key', 'error');
    return;
  }
  
  if (!input) { showToast('請輸入主題或格言', 'error'); return; }
  
  generateBtn.disabled = true;
  animatePipeline('running');
  
  // Add user message to chat
  addChatMessage(input, 'user');
  
  try {
    const resp = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: `${SYSTEM_PROMPT}\n\nUser request: ${input}` }] }],
        generationConfig: { temperature: 0.7, maxOutputTokens: 2048 }
      })
    });
    
    const data = await resp.json();
    
    if (data.candidates && data.candidates[0]) {
      generatedContent = data.candidates[0].content.parts[0].text;
      addChatMessage('Prompt 已生成！', 'agent');
      addOutputDrawer(generatedContent);
      saveToHistory(input, generatedContent);
      showToast('Prompt 已生成！', 'success');
      animatePipeline('done');
    } else {
      throw new Error(data.error?.message || '生成失敗');
    }
  } catch (e) {
    showToast(e.message, 'error');
    animatePipeline('error');
  }
  
  generateBtn.disabled = false;
  userInput.value = '';
}

// Chat message
function addChatMessage(text, type) {
  const msg = document.createElement('div');
  msg.className = 'chat-message';
  
  if (type === 'user') {
    msg.innerHTML = `
      <div class="message-card" style="background:var(--surface3); border-color:var(--border2);">
        <div class="message-body" style="color:var(--text);">${escapeHtml(text)}</div>
      </div>
    `;
  } else {
    msg.innerHTML = `
      <div class="message-card">
        <div class="message-header">
          <div class="message-icon">✨</div>
          <div class="message-title">Thinking complete</div>
          <div class="message-chevron">▼</div>
        </div>
        <div class="message-body">${text}</div>
      </div>
    `;
  }
  
  chatContent.appendChild(msg);
  chatContent.scrollTop = chatContent.scrollHeight;
}

// Output drawer
function addOutputDrawer(content) {
  // Remove empty state
  const empty = workspaceContent.querySelector('.empty-state');
  if (empty) empty.remove();
  
  const drawer = document.createElement('div');
  drawer.className = 'output-drawer';
  drawer.innerHTML = `
    <div class="drawer-header">
      <div class="drawer-label">
        <span class="drawer-label-icon">📄</span>
        NanoBanana Prompt
      </div>
      <span style="font-size:11px; color:var(--text3);">Hover to expand</span>
    </div>
    <div class="drawer-content">${escapeHtml(content)}</div>
    <div class="drawer-footer">
      <button class="drawer-btn" onclick="copyDrawer(this)">Copy</button>
      <button class="drawer-btn" onclick="downloadDrawer(this)">Download</button>
    </div>
  `;
  
  workspaceContent.prepend(drawer);
  saveWorkspace();
}

// Save/Load workspace
function saveWorkspace() {
  const drawers = workspaceContent.querySelectorAll('.output-drawer');
  const data = Array.from(drawers).map(d => d.querySelector('.drawer-content').textContent);
  localStorage.setItem('nb_workspace', JSON.stringify(data));
}

function loadWorkspace() {
  const data = JSON.parse(localStorage.getItem('nb_workspace') || '[]');
  if (data.length > 0) {
    const empty = workspaceContent.querySelector('.empty-state');
    if (empty) empty.remove();
    data.forEach(content => {
      const drawer = document.createElement('div');
      drawer.className = 'output-drawer';
      drawer.innerHTML = `
        <div class="drawer-header">
          <div class="drawer-label">
            <span class="drawer-label-icon">📄</span>
            NanoBanana Prompt
          </div>
          <span style="font-size:11px; color:var(--text3);">Hover to expand</span>
        </div>
        <div class="drawer-content">${escapeHtml(content)}</div>
        <div class="drawer-footer">
          <button class="drawer-btn" onclick="copyDrawer(this)">Copy</button>
          <button class="drawer-btn" onclick="downloadDrawer(this)">Download</button>
        </div>
      `;
      workspaceContent.appendChild(drawer);
    });
  }
}

// Load workspace on start
loadWorkspace();

// Copy/Download
window.copyDrawer = function(btn) {
  const content = btn.closest('.output-drawer').querySelector('.drawer-content').textContent;
  navigator.clipboard.writeText(content);
  showToast('已複製到剪貼簿', 'success');
};

window.downloadDrawer = function(btn) {
  const content = btn.closest('.output-drawer').querySelector('.drawer-content').textContent;
  const blob = new Blob([content], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `nanobanana-prompt-${Date.now()}.txt`;
  a.click();
  URL.revokeObjectURL(url);
};

// Pipeline animation
let pipelineTimeouts = [];

function animatePipeline(state) {
  const steps = Object.values(pipelineSteps);
  
  // Clear any existing timeouts
  pipelineTimeouts.forEach(t => clearTimeout(t));
  pipelineTimeouts = [];
  
  if (state === 'running') {
    // Reset all steps
    steps.forEach(s => s.className = 'pipeline-step');
    
    // Step 1: Content
    steps[0].textContent = 'AI 正在思考內容，請稍等...';
    steps[0].classList.add('active');
    
    // Step 2: Design (after 1.5s)
    pipelineTimeouts.push(setTimeout(() => {
      steps[0].classList.remove('active');
      steps[0].classList.add('done');
      steps[0].textContent = '內容';
      steps[1].textContent = 'AI 正在設計中';
      steps[1].classList.add('active');
    }, 1500));
    
    // Step 3: Layout (after 3s)
    pipelineTimeouts.push(setTimeout(() => {
      steps[1].classList.remove('active');
      steps[1].classList.add('done');
      steps[1].textContent = '設計';
      steps[2].textContent = 'AI 已完成排版！';
      steps[2].classList.add('active');
    }, 3000));
    
  } else if (state === 'done') {
    // Final state: only layout stays green
    steps[0].className = 'pipeline-step';
    steps[0].textContent = '內容';
    steps[1].className = 'pipeline-step';
    steps[1].textContent = '設計';
    steps[2].className = 'pipeline-step done';
    steps[2].textContent = 'AI 已完成排版！';
    
  } else {
    // Reset to initial state
    steps.forEach(s => s.className = 'pipeline-step');
    steps[0].textContent = '內容';
    steps[1].textContent = '設計';
    steps[2].textContent = '排版';
  }
}

// Toast
function showToast(msg, type) {
  toast.textContent = msg;
  toast.className = `toast ${type} show`;
  setTimeout(() => toast.classList.remove('show'), 3000);
}

// History
function saveToHistory(input, output) {
  history.unshift({ id: Date.now(), input, output, date: new Date().toLocaleString() });
  if (history.length > MAX_HISTORY) history = history.slice(0, MAX_HISTORY);
  localStorage.setItem('nb_history', JSON.stringify(history));
}

// Clear workspace
clearWorkspace.addEventListener('click', () => {
  workspaceContent.innerHTML = `
    <div class="empty-state">
      <div class="empty-text">生成的 NanoBanana Prompt 將顯示在這裡</div>
    </div>
  `;
  localStorage.removeItem('nb_workspace');
});

// Enter to generate
userInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    generate();
  }
});

generateBtn.addEventListener('click', generate);

// Helpers
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

