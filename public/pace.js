// Tonight's targets. These show scheduled position, not proof of learning.
(function () {
  const stamp = (time) => Date.parse(`2026-12-02T${time}:00-08:00`);
  const sections = [];
  function add(id, label, start, end, number) {
    sections.push({ id, label: number ? `${number}. ${label}` : label, start: stamp(start), end: stamp(end) });
  }
  function group(start, rows) {
    let cursor = stamp(start);
    rows.forEach(([id, label, minutes, number]) => {
      sections.push({ id, label: `${number}. ${label}`, start: cursor, end: cursor + minutes * 60000 });
      cursor += minutes * 60000;
    });
  }
  add('reset', 'Reset', '20:55', '21:00');
  add('math', 'Funnel math', '21:00', '21:20');
  group('21:20', [
    ['funnel', 'Funnel / landing page', 8, 8],
    ['persona', 'Target persona', 9, 9],
    ['hero', "Hero's journey", 10, 10],
    ['media', 'Owned / earned / paid', 6, 11],
    ['fb-ad', 'Ad anatomy', 7, 12],
    ['funnel-stages', 'TOFU / MOFU / BOFU', 7, 13],
    ['super-ads', 'Super Ads', 7, 14],
    ['audiences', 'Audience creation', 9, 15],
    ['zero-budget', 'Zero-budget traffic', 9, 16],
    ['ctr', 'CTR', 9, 17],
    ['cvr', 'CVR', 9, 18],
  ]);
  group('22:50', [
    ['pillars', 'Visual components', 3, 1],
    ['contrast-affinity', 'Contrast / affinity', 2, 2],
    ['linear-motif', 'Linear motif', 3, 3],
    ['color', 'Hue / brightness / saturation', 3, 4],
    ['color-story', 'Color storytelling', 3, 5],
    ['movement', 'Movement', 3, 6],
    ['rhythm', 'Rhythm', 3, 7],
  ]);
  add('lists', 'Lock the lists', '23:10', '23:25');
  add('keywords', 'What / Why / How key words', '23:25', '23:40');
  add('mock', 'Mini mock in chat', '23:40', '24:00');
  const clock = (ms) => new Intl.DateTimeFormat('en-US', { timeZone: 'America/Los_Angeles', hour: 'numeric', minute: '2-digit' }).format(ms).replace(' PM', '').replace(' AM', '');
  const duration = (section) => Math.round((section.end - section.start) / 60000);
  function currentPage() {
    if (/\/math\.html$/.test(location.pathname)) return 'math';
    if (/\/cram\.html$/.test(location.pathname)) return 'lists';
    if (/\/skeleton\.html$/.test(location.pathname)) return 'keywords';
    const title = document.querySelector('#root .lesson-title')?.textContent;
    if (title && typeof C !== 'undefined') { const concept = C.find(item => item.title === title.trim()); if (concept) return concept.id; }
    if (title && typeof S !== 'undefined') return S.session?.id;
    return null;
  }
  const bar = document.createElement('aside');
  bar.className = 'pace'; bar.setAttribute('aria-label', 'Study pacing');
  bar.innerHTML = '<div class="pace-line"><b class="pace-current"></b><span class="pace-time"></span></div><div class="pace-expected"></div><details><summary>All section targets</summary><div class="pace-targets"></div></details>';
  const style = document.createElement('style');
  style.textContent = '.pace{position:fixed;left:12px;right:12px;bottom:12px;z-index:60;font:13px Inter,system-ui,sans-serif;color:#c9c2b9;padding:10px 12px;border-radius:10px;background:#161412;border:1px solid #ffffff35;box-shadow:0 4px 20px #0008}.pace-line{display:flex;justify-content:space-between;gap:12px;align-items:baseline}.pace b{color:#f1ece4}.pace-time{color:#f4b24a;white-space:nowrap}.pace-expected{margin-top:4px;font-size:12px}.pace summary{cursor:pointer;margin-top:6px;font-size:12px}.pace-targets{max-height:45vh;overflow:auto;margin-top:8px}.pace-target{display:flex;justify-content:space-between;gap:12px;padding:5px 2px;border-top:1px solid #ffffff12}.pace-target.now{color:#f4b24a;font-weight:700}.pace-chip-target{color:#f4b24a;font-size:12px}body{padding-bottom:110px}@media(min-width:760px){.pace{left:50%;right:auto;transform:translateX(-50%);width:min(900px,calc(100% - 24px))}}';
  document.head.appendChild(style);
  const rows = sections.map(section => {
    const row = document.createElement('div'); row.className = 'pace-target';
    const name = document.createElement('span'); name.textContent = section.label;
    const time = document.createElement('span'); time.textContent = `${clock(section.start)}-${clock(section.end)} (${duration(section)}m)`;
    row.append(name, time); bar.querySelector('.pace-targets').appendChild(row);
    return row;
  });
  function render() {
    const now = Date.now();
    const expected = sections.find(section => now >= section.start && now < section.end);
    const opened = sections.find(section => section.id === currentPage());
    const shown = opened || expected;
    let title, timing, context;
    if (now < sections[0].start) {
      title = 'Tonight\'s plan'; timing = `Starts ${clock(sections[0].start)}`; context = 'Targets below are planned times, not completed work.';
    } else if (now >= sections.at(-1).end) {
      title = 'Planned session ended'; timing = 'Target was midnight'; context = 'This timer does not mark unfinished work complete.';
    } else {
      title = shown.label;
      timing = now >= shown.end ? `${Math.ceil((now - shown.end) / 60000)}m past target ${clock(shown.end)}` : now < shown.start ? `Target ${clock(shown.end)} (${duration(shown)}m budget)` : `${Math.ceil((shown.end - now) / 60000)}m left · target ${clock(shown.end)}`;
      context = opened && opened.id !== expected.id ? `Scheduled now: ${expected.label} (${clock(expected.start)}-${clock(expected.end)})` : `Scheduled ${clock(shown.start)}-${clock(shown.end)} · ${duration(shown)}m for this section`;
    }
    bar.querySelector('.pace-current').textContent = title;
    bar.querySelector('.pace-time').textContent = timing;
    bar.querySelector('.pace-expected').textContent = context;
    rows.forEach((row, index) => row.classList.toggle('now', sections[index] === expected));
    const nav = document.querySelector('#nav:not(.hide)');
    bar.style.bottom = `${nav ? Math.ceil(nav.getBoundingClientRect().height) + 10 : 12}px`;
    document.querySelectorAll('.tonight .link:not([data-pace-target])').forEach(chip => {
      const number = Number(chip.textContent.replace('✓', '').trim().match(/^(\d+)\./)?.[1]);
      const section = sections.find(item => item.label.startsWith(`${number}. `));
      if (!section) return;
      chip.dataset.paceTarget = section.id;
      const target = document.createElement('span'); target.className = 'pace-chip-target'; target.textContent = ` · by ${clock(section.end)}`;
      chip.appendChild(target);
    });
  }
  function mount() {
    document.body.appendChild(bar); render(); setInterval(render, 1000);
    const root = document.getElementById('root');
    if (root) new MutationObserver(render).observe(root, {childList:true,subtree:true});
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
})();
