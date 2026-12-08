// ===== analog saat =====
(function clock() {
  const hh = document.getElementById('hh');
  const mh = document.getElementById('mh');
  const sh = document.getElementById('sh');
  if (!hh) return;
  function tick() {
    const d = new Date();
    const s = d.getSeconds();
    const m = d.getMinutes() + s / 60;
    const h = (d.getHours() % 12) + m / 60;
    hh.style.transform = `rotate(${h * 30}deg)`;
    mh.style.transform = `rotate(${m * 6}deg)`;
    sh.style.transform = `rotate(${s * 6}deg)`;
  }
  tick();
  setInterval(tick, 1000);
})();

// ===== takvim =====
(function calendar() {
  const title = document.getElementById('cal-title');
  const body = document.getElementById('cal-body');
  if (!title) return;
  const months = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz',
                  'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
  const now = new Date();
  const y = now.getFullYear();
  const mo = now.getMonth();
  title.textContent = `${months[mo]} ${y}`;
  const first = (new Date(y, mo, 1).getDay() + 6) % 7; // pazartesi = 0
  const days = new Date(y, mo + 1, 0).getDate();
  let html = '<tr>';
  for (let i = 0; i < first; i++) html += '<td class="muted"></td>';
  for (let d = 1; d <= days; d++) {
    const col = (first + d - 1) % 7;
    if (col === 0 && d !== 1) html += '</tr><tr>';
    html += `<td${d === now.getDate() ? ' class="today"' : ''}>${d}</td>`;
  }
  html += '</tr>';
  body.innerHTML = html;
})();

// ===== kanal değiştir =====
(function channels() {
  const dial = document.getElementById('dial');
  const screen = document.querySelector('.tv-screen');
  const img = screen && screen.querySelector('img');
  const label = document.getElementById('channel-name');
  if (!dial || !img) return;
  const list = [
    { name: 'KANAL 1 • PATRICK TV', src: img.getAttribute('src') },
    { name: 'KANAL 2 • KARLANMA', src: null },
    { name: 'KANAL 3 • NOKIA FM', src: 'assets/nokia.gif' },
  ];
  let i = 0, angle = 0;
  dial.addEventListener('click', () => {
    i = (i + 1) % list.length;
    angle += 120;
    dial.style.transform = `rotate(${angle}deg)`;
    const ch = list[i];
    screen.classList.add('static');
    label.textContent = ch.name;
    setTimeout(() => {
      if (ch.src) {
        img.src = ch.src;
        screen.classList.remove('static');
      }
    }, 450);
  });
})();

// ===== GitHub projeleri =====
(async function projects() {
  const list = document.getElementById('repo-list');
  const ticker = document.getElementById('ticker-3');
  if (!list) return;
  try {
    const res = await fetch('https://api.github.com/users/yusufaksu5341/repos?sort=updated&per_page=30&type=owner');
    if (!res.ok) throw new Error(res.status);
    const repos = (await res.json()).filter(r =>
      !r.fork &&
      r.owner.login === 'yusufaksu5341' &&
      r.name !== 'yusufaksu5341.github.io'
    );
    if (!repos.length) {
      list.innerHTML = '<li class="loading">henüz proje yok.</li>';
      return;
    }
    const esc = s => String(s).replace(/[&<>"']/g, c =>
      ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    list.innerHTML = repos.slice(0, 10).map(r => `
      <li><a href="${esc(r.html_url)}" target="_blank" rel="noopener">${esc(r.name)}</a>
      ${r.language ? `<small>${esc(r.language)}${r.stargazers_count ? ' · ★ ' + r.stargazers_count : ''}</small>` : ''}</li>
    `).join('');
    if (ticker) {
      ticker.textContent = 'PROJELER | ' + repos.slice(0, 10).map(r => r.name).join(' | ') + ' • ';
    }
  } catch (e) {
    list.innerHTML = '<li><a href="https://github.com/yusufaksu5341?tab=repositories" target="_blank" rel="noopener">GitHub\'da gör →</a></li>';
    if (ticker) ticker.textContent = 'PROJELER | github.com/yusufaksu5341 • ';
  }
})();
