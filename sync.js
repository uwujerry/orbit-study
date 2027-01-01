window.orbitSync = (() => {
  const EXACT_KEYS = [
    'orbitStudy81-v1',
    'orbitStudy.timer.v1',
    'orbit-113-logs-v1',
    'orbit.sea.1221.v1',
    'orbit.hazards.v1',
    'orbit.gsat112.v1', 'orbit.climate.v1'
  ];
  const EXTRA_PREFIX = 'orbit:extra:';
  const MIGRATE_CMD = 'copy(JSON.stringify(localStorage))';

  const isOrbitKey = k => EXACT_KEYS.includes(k) || k.startsWith(EXTRA_PREFIX);

  const btnIcon = '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M7 10l5 5 5-5"/><path d="M12 15V3"/></svg>';
  const closeIcon = '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8"><path d="M5 5l14 14M5 19 19 5"/></svg>';

  const syncBtn = document.querySelector('#syncBtn');
  if (syncBtn) syncBtn.innerHTML = btnIcon;

  const panel = document.createElement('dialog');
  panel.id = 'syncPanel';
  panel.setAttribute('aria-labelledby', 'syncTitle');
  panel.innerHTML = `
    <div class="syncHead">
      <h2 id="syncTitle">備份與跨裝置同步</h2>
      <button type="button" class="square" aria-label="關閉" id="syncClose">${closeIcon}</button>
    </div>
    <p class="syncLead">所有作答紀錄皆儲存在本機瀏覽器。透過匯出／匯入 JSON 備份檔或同步碼，即可跨裝置同步或防止快取清除遺失。</p>
    <div class="syncStats" id="syncStats"></div>
    <div class="syncBlock">
      <h3>匯出目前進度</h3>
      <div class="syncRow">
        <button type="button" class="btn" id="syncDownload">下載 JSON 備份檔</button>
        <button type="button" class="outline" id="syncCopy">複製同步碼</button>
      </div>
    </div>
    <div class="syncBlock">
      <div class="syncImportHead">
        <h3>匯入或還原</h3>
        <label class="syncFileBtn">選擇備份檔<input type="file" id="syncFile" accept=".json,application/json,.txt"></label>
      </div>
      <textarea id="syncText" placeholder="貼上同步碼、備份檔內容，或舊站 Console 複製的 localStorage JSON…"></textarea>
      <div class="syncImportActions">
        <div id="syncMsg" role="status" aria-live="polite"></div>
        <button type="button" class="btn" id="syncImport">匯入並還原</button>
      </div>
    </div>
    <details class="syncGuide">
      <summary>如何從舊網址（chatgpt.site）搬移進度？</summary>
      <ol>
        <li>打開原本的 <code>chatgpt.site</code> 網站，按 <b>F12</b>（Mac：<code>Cmd + Option + I</code>）切到 <b>Console</b>。</li>
        <li>點下方按鈕複製指令，貼進 Console 按 <b>Enter</b> 執行（系統會自動複製整份進度）。</li>
        <li>回到這裡，把內容貼進上方輸入框，再按<b>「匯入並還原」</b>即可完成搬家。</li>
      </ol>
      <div class="syncCodeRow">
        <code>${MIGRATE_CMD}</code>
        <button type="button" id="syncCopyCmd">複製舊站指令</button>
      </div>
    </details>
  `;
  document.body.appendChild(panel);

  const $p = s => panel.querySelector(s);

  function notify(msg) {
    if (typeof toast === 'function') toast(msg);
  }

  function setMsg(text, kind = '') {
    const el = $p('#syncMsg');
    el.textContent = text;
    el.className = kind;
  }

  function safeParse(str) {
    try { return JSON.parse(str); } catch { return null; }
  }

  function copyText(text, successToast) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).then(
        () => notify(successToast),
        () => fallbackCopy(text, successToast)
      );
    }
    fallbackCopy(text, successToast);
    return Promise.resolve();
  }

  function fallbackCopy(text, successToast) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      notify(successToast);
    } catch {
      setMsg('無法自動複製，請手動選取內容複製。', 'err');
    } finally {
      ta.remove();
    }
  }

  function collect() {
    const data = {};
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && isOrbitKey(k)) data[k] = localStorage.getItem(k);
      }
    } catch {
      // ignore storage errors
    }
    return {
      format: 'orbit-study-backup',
      version: 1,
      exportedAt: new Date().toISOString(),
      source: location.origin + location.pathname,
      data
    };
  }

  function stats() {
    let mainHist = 0, mainStars = 0, notebookLogs = 0, noteCards = 0;
    try {
      const main = safeParse(localStorage.getItem('orbitStudy81-v1') || '{}') || {};
      if (Array.isArray(main.hist)) mainHist = main.hist.length;
      if (Array.isArray(main.stars)) mainStars = main.stars.length;

      const e113 = safeParse(localStorage.getItem('orbit-113-logs-v1') || '{}') || {};
      if (e113 && typeof e113 === 'object') notebookLogs += Object.keys(e113).length;

      for (const nk of ['orbit.sea.1221.v1', 'orbit.hazards.v1', 'orbit.gsat112.v1', 'orbit.climate.v1']) {
        const nb = safeParse(localStorage.getItem(nk) || '{}') || {};
        if (nb && nb.logs && typeof nb.logs === 'object') notebookLogs += Object.keys(nb.logs).length;
      }

      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && k.startsWith(EXTRA_PREFIX)) {
          const arr = safeParse(localStorage.getItem(k) || '[]');
          if (Array.isArray(arr)) noteCards += arr.length;
        }
      }
    } catch {
      // ignore storage errors
    }
    return { mainHist, mainStars, notebookLogs, noteCards };
  }

  function renderStats() {
    const s = stats();
    $p('#syncStats').innerHTML = `
      <div><b>${s.mainHist} / ${s.mainStars}</b><small>主題庫作答 / 收藏</small></div>
      <div><b>${s.notebookLogs}</b><small>錯題本紀錄</small></div>
      <div><b>${s.noteCards}</b><small>自訂筆記卡</small></div>
    `;
  }

  function parsePayload(raw) {
    const trimmed = String(raw || '').trim();
    if (!trimmed) throw new Error('請先貼上同步碼或選擇備份檔。');
    let obj;
    try {
      obj = JSON.parse(trimmed);
    } catch {
      throw new Error('JSON 格式不正確，請確認內容有完整複製。');
    }
    if (!obj || typeof obj !== 'object' || Array.isArray(obj)) {
      throw new Error('找不到可匯入的星軌學習紀錄，請確認貼上的 JSON 是否完整。');
    }
    const source = (obj.data && typeof obj.data === 'object' && !Array.isArray(obj.data))
      ? obj.data
      : obj;

    const entries = {};
    for (const [k, v] of Object.entries(source)) {
      if (!isOrbitKey(k)) continue;
      if (typeof v === 'string') {
        try {
          JSON.parse(v);
        } catch {
          throw new Error(`欄位「${k}」的內容不是有效 JSON，已取消匯入。`);
        }
        entries[k] = v;
      } else if (v !== null && typeof v === 'object') {
        entries[k] = JSON.stringify(v);
      }
    }
    if (!Object.keys(entries).length) {
      throw new Error('找不到可匯入的星軌學習紀錄，請確認貼上的 JSON 是否完整。');
    }
    return entries;
  }

  function exportFile() {
    const payload = collect();
    const d = new Date();
    const stamp = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `orbit-study-backup-${stamp}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setMsg(`已下載備份檔（共 ${Object.keys(payload.data).length} 項資料）`, 'ok');
    notify('已下載備份檔');
  }

  function copyJson() {
    const payload = collect();
    copyText(JSON.stringify(payload), '已複製同步碼，可貼到另一台裝置匯入');
  }

  function applyImport(raw) {
    let entries;
    try {
      entries = parsePayload(raw);
    } catch (e) {
      setMsg(e.message, 'err');
      return;
    }
    const keys = Object.keys(entries);
    const labels = [];
    if (entries['orbitStudy81-v1']) labels.push('主題庫');
    if (entries['orbit-113-logs-v1'] || entries['orbit.sea.1221.v1'] || entries['orbit.hazards.v1'] || entries['orbit.gsat112.v1'] || entries['orbit.climate.v1']) labels.push('錯題本');
    if (keys.some(k => k.startsWith(EXTRA_PREFIX))) labels.push('筆記卡');
    if (entries['orbitStudy.timer.v1']) labels.push('計時器設定');
    const summary = labels.length ? `（包含${labels.join('／')}）` : '';

    if (!confirm(`偵測到 ${keys.length} 項星軌紀錄${summary}。\n確定要匯入嗎？這會覆蓋目前此瀏覽器的進度並重新載入頁面。`)) {
      return;
    }
    try {
      if (typeof save === 'function') window.removeEventListener('pagehide', save);
      if (keys.some(k => k.startsWith(EXTRA_PREFIX))) {
        const toRemove = [];
        for (let i = 0; i < localStorage.length; i++) {
          const k = localStorage.key(i);
          if (k && k.startsWith(EXTRA_PREFIX)) toRemove.push(k);
        }
        toRemove.forEach(k => localStorage.removeItem(k));
      }
      for (const [k, v] of Object.entries(entries)) {
        localStorage.setItem(k, v);
      }
      if (typeof db === 'object' && db && entries['orbitStudy81-v1']) {
        const importedDb = safeParse(entries['orbitStudy81-v1']);
        if (importedDb && typeof importedDb === 'object') {
          Object.assign(db, { hist: [], stars: [], run: null, dark: false }, importedDb);
        }
      }
      setMsg('匯入成功，正在重新載入…', 'ok');
      location.reload();
    } catch {
      setMsg('寫入瀏覽器儲存空間失敗，請確認儲存空間未滿且未封鎖本地儲存。', 'err');
    }
  }

  function copyMigrateCmd() {
    copyText(MIGRATE_CMD, '已複製指令，請到舊站 Console 貼上執行');
  }

  function open() {
    renderStats();
    setMsg('');
    if (!panel.open) panel.showModal();
  }

  function close() {
    if (panel.open) panel.close();
  }

  $p('#syncClose').onclick = close;
  $p('#syncDownload').onclick = exportFile;
  $p('#syncCopy').onclick = copyJson;
  $p('#syncCopyCmd').onclick = copyMigrateCmd;
  $p('#syncImport').onclick = () => applyImport($p('#syncText').value);
  $p('#syncFile').onchange = e => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      $p('#syncText').value = String(reader.result || '');
      setMsg(`已載入檔案「${file.name}」，請按「匯入並還原」。`, 'ok');
    };
    reader.onerror = () => setMsg('讀取檔案失敗，請重試。', 'err');
    reader.readAsText(file);
    e.target.value = '';
  };
  panel.addEventListener('click', e => {
    if (e.target === panel) close();
  });

  return { open, close, collect, stats, parsePayload, applyImport, exportFile, copyJson, copyMigrateCmd };
})();
