// AWS AIF-C01: pemilih mode Exam / Practice
(function () {
  const BANK = () => (window.QUESTION_BANK && window.QUESTION_BANK.aws_aif) || [];
  const DOMAINS = window.AIF_DOMAINS || {};
  const WEIGHTS = window.AIF_WEIGHTS || { 1: 0.2, 2: 0.24, 3: 0.28, 4: 0.14, 5: 0.14 };
  const shuffle = (arr) => { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  // Ambil soal per domain sesuai bobot resmi AWS (largest remainder)
  function stratified(pool, total, domains) {
    const ds = domains.filter(d => pool.some(q => q.domain == d));
    const wsum = ds.reduce((s, d) => s + WEIGHTS[d], 0);
    const raw = ds.map(d => ({ d, v: total * WEIGHTS[d] / wsum }));
    raw.forEach(r => r.n = Math.floor(r.v));
    let left = total - raw.reduce((s, r) => s + r.n, 0);
    [...raw].sort((x, y) => (y.v - y.n) - (x.v - x.n)).forEach(r => { if (left > 0) { r.n++; left--; } });
    let picked = [];
    raw.forEach(r => picked = picked.concat(shuffle(pool.filter(q => q.domain == r.d)).slice(0, r.n)));
    return shuffle(picked);
  }

  function closeModal() { const m = document.getElementById('aifModeModal'); if (m) m.remove(); }

  app.openAifChooser = function () {
    closeModal();
    const bank = BANK();
    const count = d => bank.filter(q => q.domain == d).length;
    const domRows = Object.keys(DOMAINS).map(d => `
      <label class="flex items-start gap-2 text-xs text-slate-300 py-1 cursor-pointer">
        <input type="checkbox" class="aif-dom mt-0.5" value="${d}" checked>
        <span>Domain ${d}: ${DOMAINS[d]} <span class="text-slate-500">(${Math.round(WEIGHTS[d] * 100)}% · ${count(d)} soal)</span></span>
      </label>`).join('');
    const el = document.createElement('div');
    el.id = 'aifModeModal';
    el.className = 'fixed inset-0 z-[100] bg-black/70 flex items-center justify-center p-4';
    el.innerHTML = `
    <div class="bg-slate-900 border border-violet-500/40 rounded-2xl w-full max-w-2xl p-6 shadow-2xl text-slate-100 max-h-[90vh] overflow-y-auto">
      <div class="flex items-center justify-between mb-4">
        <h3 class="text-lg font-bold">🤖 AWS AI Practitioner (AIF-C01) — Pilih Mode</h3>
        <button onclick="document.getElementById('aifModeModal').remove()" class="text-slate-400 hover:text-white">✕</button>
      </div>
      <div class="grid md:grid-cols-2 gap-4">
        <div class="border border-violet-500/40 rounded-xl p-4 flex flex-col gap-3">
          <div class="font-bold text-violet-300">📝 Exam Mode</div>
          <p class="text-xs text-slate-400 leading-relaxed">Simulasi ujian asli: 65 soal acak dibagi sesuai bobot domain resmi AWS (D1 20% · D2 24% · D3 28% · D4 14% · D5 14%), timer 90 menit, pembahasan baru muncul setelah submit. Passing 70% (setara 700/1000).</p>
          <button id="aifExamBtn" class="mt-auto px-4 py-2 rounded-lg bg-violet-600 hover:bg-violet-500 text-sm font-semibold">Mulai Exam (65 Soal)</button>
        </div>
        <div class="border border-emerald-500/40 rounded-xl p-4 flex flex-col gap-3">
          <div class="font-bold text-emerald-300">📚 Practice Mode</div>
          <p class="text-xs text-slate-400 leading-relaxed">Latihan santai tanpa batas waktu. Jawaban benar/salah dan pembahasan langsung muncul setelah memilih jawaban.</p>
          <div>${domRows}</div>
          <label class="text-xs text-slate-300 flex items-center gap-2">Jumlah soal:
            <select id="aifPracticeCount" class="bg-slate-800 border border-slate-700 rounded px-2 py-1">
              <option value="10">10</option><option value="20" selected>20</option><option value="30">30</option><option value="50">50</option><option value="0">Semua dari domain terpilih</option>
            </select>
          </label>
          <button id="aifPracticeBtn" class="mt-auto px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-sm font-semibold">Mulai Practice</button>
        </div>
      </div>
    </div>`;
    document.body.appendChild(el);
    el.addEventListener('click', e => { if (e.target === el) closeModal(); });
    document.getElementById('aifExamBtn').onclick = () => {
      closeModal();
      app.startTest('aws_aif', stratified(BANK(), 65, Object.keys(DOMAINS)));
    };
    document.getElementById('aifPracticeBtn').onclick = () => {
      const doms = [...document.querySelectorAll('.aif-dom:checked')].map(c => c.value);
      if (!doms.length) { alert('Pilih minimal satu domain.'); return; }
      const pool = BANK().filter(q => doms.includes(String(q.domain)));
      let n = parseInt(document.getElementById('aifPracticeCount').value, 10);
      if (!n || n > pool.length) n = pool.length;
      closeModal();
      app.startTest('aws_aif_practice', stratified(pool, n, doms));
    };
  };

  // Practice Mode: feedback & pembahasan langsung
  const origRender = app.renderQuestion.bind(app);
  app.renderQuestion = function () {
    origRender();
    if (this.state.currentTestType !== 'aws_aif_practice') return;
    const q = this.state.questions[this.state.currentIndex];
    const ans = this.state.answers[this.state.currentIndex];
    const container = document.getElementById('optionsContainer');
    if (!q || !container || ans === undefined) return;
    const multi = Array.isArray(q.answer);
    if (multi && (!Array.isArray(ans) || ans.length < q.answer.length)) return;
    const correctSet = multi ? q.answer : [q.answer];
    const userSet = Array.isArray(ans) ? ans : [ans];
    const ok = correctSet.length === userSet.length && correctSet.every(x => userSet.includes(x));
    [...container.children].forEach((card, idx) => {
      if (correctSet.includes(idx)) card.classList.add('!border-emerald-500', 'ring-2', 'ring-emerald-500/40');
      else if (userSet.includes(idx)) card.classList.add('!border-rose-500', 'ring-2', 'ring-rose-500/40');
    });
    const letters = correctSet.map(i => String.fromCharCode(65 + i)).join(', ');
    const box = document.createElement('div');
    box.className = `mt-2 p-4 rounded-xl border text-sm leading-relaxed ${ok ? 'border-emerald-600 bg-emerald-950/40 text-emerald-100' : 'border-rose-600 bg-rose-950/40 text-rose-100'}`;
    box.innerHTML = `<div class="font-bold mb-1">${ok ? '✅ Benar' : '❌ Kurang tepat'} — Jawaban: ${letters}</div>
      <div class="text-[11px] opacity-70 mb-2">${q.domainName || ''}</div>
      <div>${(q.explanation || '').replace(/\n/g, '<br>')}</div>`;
    container.appendChild(box);
  };
})();
