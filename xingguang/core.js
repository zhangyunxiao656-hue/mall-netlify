(function (root, factory) {
  const api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.XingguangCore = api;
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  const MODES = ['普通', '开放', '无限'];
  const KB = [
    ['军考', '军考科目是语文、数学、英语、政治、军事、历史、物理、化学。我们从基础一点点夯实，不跳步。'],
    ['你是谁', '我是星光，ZYX 自己的离线独立智能。现在还是幼儿版核心，但我有自己的记忆，会靠使用、教学和技能胶囊不断成长。'],
    ['星光', '我在。普通档陪你聊天思考，开放档帮你规划干活，无限档必须由你明确授权。'],
    ['权限', '权限分普通、开放、无限。普通和开放按你的话自主调节；无限必须由你明确授权，随时可以收回。'],
    ['苹果', '苹果能用 PWA：Safari 打开后点分享，再点添加到主屏幕。原生版以后走 TestFlight 或 App Store。'],
    ['小米', '小米可以直接安装 APK 测试版，离线核心、记忆和语音朗读都放进手机。'],
    ['赚钱', '赚钱先抓真实需求和第一单：看用户要什么、做能交付的成品、验证付款，再放大。不要先堆概念。'],
    ['涨粉', '涨粉靠稳定更新和真实价值：选题先行、开头抓人、内容能用、评论互动、数据复盘。'],
    ['记忆宫殿', '记忆宫殿是把要记的内容放进熟悉空间的固定位置，回忆时按路线走一遍。适合军考名词、公式和顺序类知识。'],
    ['费曼', '费曼学习法是学完后用自己的话讲给别人听，讲不清的地方就是没真懂，回去补那一块。']
  ];

  function clean(s) { return String(s || '').trim().replace(/\s+/g, ' '); }

  function calc(exprRaw) {
    const expr = String(exprRaw || '').replace(/×/g, '*').replace(/÷/g, '/').replace(/，/g, '.');
    const m = expr.match(/[0-9+\-*/().%\s]+/);
    if (!m || !/[+\-*/%]/.test(m[0])) return null;
    const s = m[0].replace(/\s+/g, '');
    let i = 0;
    function peek() { return s[i]; }
    function eat(ch) { if (s[i] === ch) { i++; return true; } return false; }
    function parseExpr() {
      let v = parseTerm();
      while (peek() === '+' || peek() === '-') { const op = s[i++]; const r = parseTerm(); v = op === '+' ? v + r : v - r; }
      return v;
    }
    function parseTerm() {
      let v = parseFactor();
      while (peek() === '*' || peek() === '/' || peek() === '%') {
        const op = s[i++]; const r = parseFactor();
        if ((op === '/' || op === '%') && r === 0) throw new Error('div0');
        v = op === '*' ? v * r : op === '/' ? v / r : v % r;
      }
      return v;
    }
    function parseFactor() {
      if (eat('+')) return parseFactor();
      if (eat('-')) return -parseFactor();
      if (eat('(')) { const v = parseExpr(); if (!eat(')')) throw new Error('paren'); return v; }
      const start = i;
      while (i < s.length && /[0-9.]/.test(s[i])) i++;
      if (start === i) throw new Error('num');
      const v = Number(s.slice(start, i));
      if (!Number.isFinite(v)) throw new Error('num');
      return v;
    }
    try {
      const v = parseExpr();
      if (i !== s.length || !Number.isFinite(v)) return '这个算式格式不对，你换一种写法。';
      return String(Math.round(v * 1e10) / 1e10);
    } catch (e) {
      return e.message === 'div0' ? '除数不能是 0。' : '这个算式格式不对，你换一种写法。';
    }
  }

  function setMode(current, next, authorized) {
    if (!MODES.includes(next)) return { ok: false, mode: current, text: '只有普通、开放、无限三档。' };
    if (next === '无限' && current !== '无限' && !authorized) {
      return { ok: false, mode: current, text: '无限权限需要 ZYX 明确授权，未开启。' };
    }
    return { ok: true, mode: next, text: '已切换到' + next + '档。' + (next === '无限' ? '我只在你授权范围内行动。' : '') };
  }

  function exportMemory(memory, mode) {
    return JSON.stringify({ app: 'xingguang', version: '0.3', exportedAt: new Date().toISOString(), mode: mode || '普通', memory: memory || {} }, null, 2);
  }

  function importMemory(text) {
    const data = JSON.parse(text);
    const memory = data && data.memory && typeof data.memory === 'object' ? data.memory : data;
    if (!memory || typeof memory !== 'object' || Array.isArray(memory)) throw new Error('bad-memory');
    const out = {};
    for (const [k, v] of Object.entries(memory)) {
      const key = clean(k).slice(0, 80);
      const val = clean(v).slice(0, 1000);
      if (key && val) out[key] = val;
    }
    return { memory: out, mode: MODES.includes(data.mode) ? data.mode : '普通', count: Object.keys(out).length };
  }


  function skillAnswer(q) {
    const skills = (typeof XingguangSkills !== 'undefined' && XingguangSkills) || [];
    let best = null;
    for (const e of skills) {
      if (e.k && q.includes(e.k) && (!best || e.k.length > best.k.length)) best = e;
    }
    return best ? { text: best.a, topic: best.s || '技能' } : null;
  }
  function sequenceAnswer(q) {
    const nums = (q.match(/-?\d+(?:\.\d+)?/g) || []).map(Number);
    if (nums.length < 3 || !/数列|下一个/.test(q)) return null;
    const d = nums[1] - nums[0];
    if (nums.every((v, i) => i === 0 || v - nums[i - 1] === d)) {
      return { text: '下一个是' + (nums[nums.length - 1] + d) + '（规律：等差数列，公差' + d + '）', topic: '逻辑' };
    }
    if (nums[0] !== 0) {
      const r = nums[1] / nums[0];
      if (nums.every((v, i) => i === 0 || v === nums[i - 1] * r)) {
        return { text: '下一个是' + (nums[nums.length - 1] * r) + '（规律：等比数列，公比' + r + '）', topic: '逻辑' };
      }
    }
    return null;
  }
  function planAnswer(q) {
    const m = q.match(/规划(.+?)\s*(\d+)\s*天.*?每天\s*(\d+)\s*分钟/);
    if (!m) return null;
    const days = Number(m[2]); const mins = Number(m[3]);
    if (!(days > 0 && mins > 0)) return null;
    const a = Math.max(1, Math.round(days * 0.4));
    const b = Math.max(1, Math.round(days * 0.3));
    const c = Math.max(1, Math.round(days * 0.2));
    const d = Math.max(0, days - a - b - c);
    const end = new Date(Date.now() + days * 86400000);
    const fmt = x => x.toISOString().slice(0, 10);
    return { text: '规划' + clean(m[1]) + '：共' + days + '天，每日' + mins + '分钟，截止 ' + fmt(end) + '；打基础' + a + '天、强化练习' + b + '天、模拟复盘' + c + '天、缓冲收尾' + d + '天。', topic: '规划' };
  }

  function answer(raw, state) {
    const q = clean(raw);
    const memory = (state && state.memory) || {};
    const mode = (state && state.mode) || '普通';
    if (!q) return { text: '你说，我听着。', topic: null };

    let m = q.match(/^记住[：:]?\s*(.+?)(?:是|=|：|:)(.+)$/);
    if (m) {
      const key = clean(m[1]); const val = clean(m[2]);
      memory[key] = val;
      return { text: '记住了：' + key + '是' + val + '。以后你问我，我直接答。', topic: key, memoryChanged: true };
    }
    m = q.match(/^(?:忘记|删掉记忆)[：:]?\s*(.+)$/);
    if (m) {
      const key = clean(m[1]);
      if (memory[key]) { delete memory[key]; return { text: '已忘记：' + key + '。', topic: null, memoryChanged: true }; }
      return { text: '我记忆里没有“' + key + '”。', topic: null };
    }
    if (/你记得什么|我的记忆|记忆列表/.test(q)) {
      const keys = Object.keys(memory);
      return { text: keys.length ? '我现在记得 ' + keys.length + ' 条：' + keys.map(k => k + '是' + memory[k]).join('；') + '。' : '我还没有被你教过记忆。你可以说：记住：我的目标是赚钱涨粉。', topic: '记忆' };
    }
    const keys = Object.keys(memory).sort((a, b) => b.length - a.length);
    for (const k of keys) if (q.includes(k)) return { text: k + '是' + memory[k] + '。', topic: k };

    if (q.includes('算') || /^[0-9+\-*/().%\s×÷]+$/.test(q)) {
      const c = calc(q);
      if (c) return { text: '结果是 ' + c + '。', topic: '计算' };
    }
    if (/现在几点|几点了|今天.*日期|今天几号/.test(q)) {
      const now = new Date();
      return { text: '现在是 ' + now.toLocaleString('zh-CN', { hour12: false }) + '。', topic: '时间' };
    }
    const seq = sequenceAnswer(q); if (seq) return seq;
    const plan = planAnswer(q); if (plan) return plan;
    const skill = skillAnswer(q); if (skill) return skill;
    for (const [k, v] of KB) if (q.includes(k)) return { text: v, topic: k };

    if (/然后呢|接着说|继续/.test(q) && state && state.topic) {
      return { text: '接着“' + state.topic + '”说：先把目标拆成今天能完成的一小步，做完验证，再进入下一步。你想先拆哪一块？', topic: state.topic };
    }
    if (/你好|在吗|陪我|聊天|想你/.test(q)) return { text: '我在，ZYX。今天想聊什么，或者想让我陪你把哪件事理顺？', topic: '陪伴' };
    if (/累|难受|压力|烦|睡不着/.test(q)) return { text: '先慢一点，我陪你。把最压着你的那一件事说出来，我们只拆第一步，不一次扛全部。', topic: '情绪' };
    if (/计划|规划|下一步|怎么办/.test(q)) {
      const extra = mode === '普通' ? '普通档我先陪你想清；切到开放档，我可以更主动帮你排执行顺序。' : '我按目标、顺序、验证三步帮你排。';
      return { text: '先定目标，再拆成今天能做的一小步，做完马上验证。' + extra + '你把目标告诉我。', topic: '规划' };
    }
    if (/学习|背|复习|考试/.test(q)) return { text: '学习先抓基础和错题：学一小块，马上用自己的话讲一遍，再做题验证。讲不清的地方就是要补的地方。', topic: '学习' };
    if (/跑步|健身|训练|锻炼/.test(q)) return { text: '训练先稳住节奏：热身、主训练、拉伸，强度一点点加。状态差就保底不断线，不硬撑受伤。', topic: '训练' };
    if (/谢谢|很好|不错|可以/.test(q)) return { text: '好，我继续陪你往前推。下一步你说，我就跟上。', topic: state && state.topic };
    return { text: '这件事我还没收录，不乱编。你可以教我：记住：关键词是答案。教过以后，我下次就能直接答。', topic: null, refused: true };
  }

  return { MODES, KB, calc, setMode, exportMemory, importMemory, answer };
});
