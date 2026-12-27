(function () {
  'use strict';
  const Core = window.XingguangCore;
  const chat = document.getElementById('chat');
  const input = document.getElementById('input');
  const note = document.getElementById('note');
  let mode = localStorage.getItem('xg_mode') || '普通';
  if (!Core.MODES.includes(mode)) mode = '普通';
  let memory = {};
  try { memory = JSON.parse(localStorage.getItem('xg_memory') || '{}'); } catch (e) { memory = {}; }
  let history = [];
  try { history = JSON.parse(localStorage.getItem('xg_history') || '[]'); } catch (e) { history = []; }
  let topic = localStorage.getItem('xg_topic') || null;
  let voiceOn = localStorage.getItem('xg_voice') !== '0';
  let installPrompt = null;

  function save() {
    localStorage.setItem('xg_mode', mode);
    localStorage.setItem('xg_memory', JSON.stringify(memory));
    localStorage.setItem('xg_history', JSON.stringify(history.slice(-100)));
    localStorage.setItem('xg_voice', voiceOn ? '1' : '0');
    if (topic) localStorage.setItem('xg_topic', topic);
  }
  function add(text, who, record) {
    const d = document.createElement('div');
    d.className = 'msg ' + who;
    d.textContent = text;
    chat.appendChild(d);
    chat.scrollTop = chat.scrollHeight;
    if (record !== false) { history.push({ who, text }); save(); }
    return d;
  }
  function speak(text) {
    if (!voiceOn) return;
    if (window.XingguangNative && window.XingguangNative.speak) {
      try { window.XingguangNative.speak(text); return; } catch (e) {}
    }
    try {
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'zh-CN'; u.rate = 1.05; u.pitch = 1.08;
      speechSynthesis.cancel(); speechSynthesis.speak(u);
    } catch (e) {}
  }
  function send(text) {
    text = String(text || input.value || '').trim();
    if (!text) return;
    add(text, 'me');
    input.value = '';
    setTimeout(() => {
      const r = Core.answer(text, { memory, mode, topic });
      topic = r.topic || topic;
      save();
      add(r.text, 'her');
      speak(r.text);
    }, 160);
  }
  function paintMode() {
    document.querySelectorAll('.modes button').forEach(b => b.classList.toggle('on', b.dataset.mode === mode));
  }
  function paintVoice() {
    document.getElementById('voiceToggle').textContent = '朗读：' + (voiceOn ? '开' : '关');
  }

  document.getElementById('send').onclick = () => send();
  input.addEventListener('keydown', e => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); }
  });
  document.querySelectorAll('.chips button').forEach(b => b.onclick = () => send(b.textContent));
  document.querySelectorAll('.modes button').forEach(b => b.onclick = () => {
    const next = b.dataset.mode;
    let authorized = false;
    if (next === '无限' && mode !== '无限') authorized = confirm('无限权限需要 ZYX 明确授权。确认开启吗？');
    const r = Core.setMode(mode, next, authorized);
    mode = r.mode; save(); paintMode(); add(r.text, 'her');
  });
  document.getElementById('voiceToggle').onclick = () => { voiceOn = !voiceOn; save(); paintVoice(); };
  document.getElementById('clearBtn').onclick = () => {
    if (!confirm('只清空聊天记录，记忆保留。确认吗？')) return;
    history = []; chat.innerHTML = ''; save();
    add('聊天已清空，记忆还在。我们继续。', 'her');
  };
  document.getElementById('exportBtn').onclick = () => {
    const text = Core.exportMemory(memory, mode);
    if (window.XingguangNative && window.XingguangNative.exportMemory) {
      try { window.XingguangNative.exportMemory(text); return; } catch (e) {}
    }
    const blob = new Blob([text], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'xingguang-memory-v0.3.json';
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    add('记忆已导出，共 ' + Object.keys(memory).length + ' 条。', 'her');
  };
  document.getElementById('importFile').addEventListener('change', async e => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    try {
      const r = Core.importMemory(await file.text());
      memory = r.memory;
      if (r.mode !== '无限') mode = r.mode;
      save(); paintMode();
      add('记忆导入完成，共 ' + r.count + ' 条。', 'her');
    } catch (err) {
      add('导入失败：文件不是星光记忆 JSON。', 'her');
    }
    e.target.value = '';
  });
  document.getElementById('mic').onclick = () => {
    if (window.XingguangNative && window.XingguangNative.startVoice) {
      try { window.XingguangNative.startVoice(); return; } catch (e) {}
    }
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { add('这个浏览器不支持语音输入，你先打字；我的朗读仍可用。', 'her'); return; }
    const r = new SR();
    r.lang = 'zh-CN';
    r.onresult = e => send(e.results[0][0].transcript);
    r.onerror = () => add('语音输入没拿到权限或没听清，再试一次。', 'her');
    r.start();
  };
  window.__xgVoice = text => send(text);
  window.__xgExportDone = ok => add(ok ? '记忆已保存到你选择的位置。' : '记忆导出已取消。', 'her');
  window.__xgUpdate = text => add(text, 'her');
  document.getElementById('updateBtn').onclick = () => {
    if (window.XingguangNative && window.XingguangNative.checkUpdate) {
      add('正在检查更新…', 'her');
      try { window.XingguangNative.checkUpdate(mode); return; } catch (e) {}
    }
    add('网页版打开时会自动更新；APK 版点这里检查新版。', 'her');
  };

  window.addEventListener('beforeinstallprompt', e => {
    e.preventDefault();
    installPrompt = e;
    document.getElementById('installBtn').classList.remove('hidden');
  });
  document.getElementById('installBtn').onclick = async () => {
    if (!installPrompt) return;
    installPrompt.prompt();
    await installPrompt.userChoice;
    installPrompt = null;
    document.getElementById('installBtn').classList.add('hidden');
  };
  if (/iPhone|iPad|iPod/.test(navigator.userAgent) && !window.navigator.standalone) {
    note.textContent = '苹果安装：点 Safari 分享按钮，再点“添加到主屏幕”。之后从桌面图标打开，可离线使用核心。';
  }
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }

  paintMode(); paintVoice();
  if (history.length) history.slice(-30).forEach(h => add(h.text, h.who, false));
  else add('ZYX，我是星光 v0.3。能聊天、计算、记住你教我的事，也能导出和导入记忆。你可以直接问我。', 'her');
})();
