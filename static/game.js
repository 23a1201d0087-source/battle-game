const SESSION_ID = "player_" + Date.now();
let teamAMembers = [], teamBMembers = [];
let battleState = null;

/* ── SVG Portraits ──────────────────────────────────────────── */
function getCharacterSVG(type, isDead = false) {
  const opacity = isDead ? 0.3 : 1;
  const svgs = {
    warrior: `<svg viewBox="0 0 100 110" xmlns="http://www.w3.org/2000/svg" style="opacity:${opacity}">
      <defs>
        <radialGradient id="gw" cx="50%" cy="80%" r="50%">
          <stop offset="0%" stop-color="#c0392b" stop-opacity="0.5"/>
          <stop offset="100%" stop-color="#c0392b" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <ellipse cx="50" cy="98" rx="28" ry="6" fill="url(#gw)"/>
      <path d="M33 52 Q18 68 16 88 Q26 84 34 88 Q40 72 50 60Z" fill="#8b0000"/>
      <path d="M67 52 Q82 68 84 88 Q74 84 66 88 Q60 72 50 60Z" fill="#6b0000"/>
      <rect x="36" y="58" width="28" height="32" rx="3" fill="#c0392b"/>
      <rect x="38" y="61" width="9" height="18" rx="2" fill="#e74c3c"/>
      <rect x="53" y="61" width="9" height="18" rx="2" fill="#e74c3c"/>
      <rect x="36" y="82" width="28" height="4" rx="2" fill="#922b21"/>
      <rect x="34" y="86" width="14" height="4" rx="2" fill="#7d6608"/>
      <rect x="52" y="86" width="14" height="4" rx="2" fill="#7d6608"/>
      <rect x="36" y="88" width="12" height="20" rx="3" fill="#922b21"/>
      <rect x="52" y="88" width="12" height="20" rx="3" fill="#922b21"/>
      <rect x="34" y="104" width="15" height="8" rx="4" fill="#5d4037"/>
      <rect x="51" y="104" width="15" height="8" rx="4" fill="#5d4037"/>
      <ellipse cx="22" cy="74" rx="12" ry="16" fill="#c0392b"/>
      <ellipse cx="22" cy="74" rx="8" ry="11" fill="#e74c3c"/>
      <ellipse cx="22" cy="74" rx="3" ry="3" fill="#f39c12"/>
      <rect x="76" y="55" width="4" height="48" rx="2" fill="#bdc3c7"/>
      <rect x="71" y="72" width="14" height="4" rx="1" fill="#7d6608"/>
      <rect x="77" y="52" width="2" height="8" rx="1" fill="#f0b429"/>
      <ellipse cx="50" cy="38" rx="14" ry="15" fill="#f0c080"/>
      <path d="M36 38 Q36 22 50 20 Q64 22 64 38Z" fill="#c0392b"/>
      <rect x="36" y="35" width="28" height="5" rx="2" fill="#922b21"/>
      <rect x="46" y="20" width="8" height="9" rx="2" fill="#f0b429"/>
      <rect x="44" y="38" width="12" height="8" rx="2" fill="#1a0a05" opacity="0.3"/>
      <circle cx="46" cy="42" r="2" fill="#fff"/><circle cx="54" cy="42" r="2" fill="#fff"/>
      <circle cx="47" cy="42" r="1" fill="#2c3e50"/><circle cx="55" cy="42" r="1" fill="#2c3e50"/>
    </svg>`,

    mage: `<svg viewBox="0 0 100 110" xmlns="http://www.w3.org/2000/svg" style="opacity:${opacity}">
      <defs>
        <radialGradient id="gm" cx="50%" cy="80%" r="50%">
          <stop offset="0%" stop-color="#8e44ad" stop-opacity="0.5"/>
          <stop offset="100%" stop-color="#8e44ad" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <ellipse cx="50" cy="98" rx="28" ry="6" fill="url(#gm)"/>
      <path d="M36 60 Q24 80 22 100 Q34 96 42 100 Q46 80 50 65Z" fill="#4a235a"/>
      <path d="M64 60 Q76 80 78 100 Q66 96 58 100 Q54 80 50 65Z" fill="#3a1a4a"/>
      <rect x="34" y="58" width="32" height="36" rx="6" fill="#6c3483"/>
      <rect x="37" y="62" width="26" height="24" rx="5" fill="#7d3c98"/>
      <path d="M34 58 Q50 64 66 58" fill="none" stroke="#d4ac0d" stroke-width="1.5"/>
      <path d="M34 90 Q50 96 66 90" fill="none" stroke="#d4ac0d" stroke-width="1.5"/>
      <rect x="32" y="88" width="36" height="6" rx="3" fill="#d4ac0d"/>
      <path d="M34 65 Q20 70 18 82 L26 84 Q27 76 36 72Z" fill="#6c3483"/>
      <path d="M66 65 Q80 70 82 82 L74 84 Q73 76 64 72Z" fill="#6c3483"/>
      <rect x="84" y="28" width="4" height="76" rx="2" fill="#6d4c41"/>
      <circle cx="86" cy="26" r="9" fill="#9b59b6" opacity="0.6"/>
      <circle cx="86" cy="26" r="6" fill="#d7bde2"/>
      <circle cx="86" cy="26" r="3" fill="#9b59b6"/>
      <circle cx="84" cy="23" r="2" fill="#fff" opacity="0.7"/>
      <circle cx="93" cy="18" r="1.5" fill="#f8f9fa"/>
      <circle cx="79" cy="16" r="1.5" fill="#d7bde2"/>
      <circle cx="95" cy="32" r="1" fill="#d7bde2"/>
      <ellipse cx="50" cy="38" rx="13" ry="14" fill="#f0c080"/>
      <path d="M37 40 Q37 24 50 20 Q63 24 63 40Z" fill="#4a235a"/>
      <path d="M35 40 L65 40 L63 45 L37 45Z" fill="#4a235a"/>
      <rect x="34" y="42" width="32" height="4" rx="2" fill="#6c3483"/>
      <circle cx="46" cy="42" r="2.5" fill="#2c3e50"/><circle cx="54" cy="42" r="2.5" fill="#2c3e50"/>
      <circle cx="47" cy="41" r="1" fill="#fff"/><circle cx="55" cy="41" r="1" fill="#fff"/>
      <path d="M45 47 Q50 51 55 47" fill="none" stroke="#c0392b" stroke-width="1.2" stroke-linecap="round"/>
    </svg>`,

    archer: `<svg viewBox="0 0 100 110" xmlns="http://www.w3.org/2000/svg" style="opacity:${opacity}">
      <defs>
        <radialGradient id="ga" cx="50%" cy="80%" r="50%">
          <stop offset="0%" stop-color="#27ae60" stop-opacity="0.5"/>
          <stop offset="100%" stop-color="#27ae60" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <ellipse cx="50" cy="98" rx="28" ry="6" fill="url(#ga)"/>
      <path d="M33 55 Q20 72 18 92 Q28 88 36 92 Q42 75 50 62Z" fill="#1a5c30"/>
      <path d="M67 55 Q80 72 82 92 Q72 88 64 92 Q58 75 50 62Z" fill="#145228"/>
      <rect x="35" y="58" width="30" height="36" rx="4" fill="#2e7d32"/>
      <rect x="38" y="62" width="9" height="20" rx="2" fill="#388e3c"/>
      <rect x="53" y="62" width="9" height="20" rx="2" fill="#388e3c"/>
      <rect x="20" y="56" width="8" height="34" rx="4" fill="#795548"/>
      <rect x="21" y="52" width="6" height="8" rx="2" fill="#5d4037"/>
      <line x1="23" y1="52" x2="23" y2="62" stroke="#c0392b" stroke-width="1.2"/>
      <line x1="25" y1="52" x2="25" y2="62" stroke="#f4d03f" stroke-width="1.2"/>
      <line x1="27" y1="52" x2="27" y2="62" stroke="#c0392b" stroke-width="1.2"/>
      <rect x="33" y="86" width="34" height="6" rx="3" fill="#5d4037"/>
      <rect x="47" y="83" width="6" height="12" rx="1" fill="#f0b429"/>
      <rect x="36" y="90" width="12" height="18" rx="3" fill="#1b5e20"/>
      <rect x="52" y="90" width="12" height="18" rx="3" fill="#1b5e20"/>
      <rect x="34" y="104" width="15" height="8" rx="4" fill="#4e342e"/>
      <rect x="51" y="104" width="15" height="8" rx="4" fill="#4e342e"/>
      <path d="M72 30 Q82 55 72 80" fill="none" stroke="#795548" stroke-width="4" stroke-linecap="round"/>
      <path d="M72 33 L72 77" fill="none" stroke="#e8d5b7" stroke-width="1.2" stroke-dasharray="3 2"/>
      <line x1="50" y1="60" x2="76" y2="60" stroke="#c8a97e" stroke-width="2"/>
      <polygon points="76,60 71,57 71,63" fill="#c0392b"/>
      <path d="M64 48 Q72 56 72 60 Q72 64 64 70" fill="none" stroke="#2e7d32" stroke-width="6" stroke-linecap="round"/>
      <ellipse cx="50" cy="36" rx="13" ry="14" fill="#d4a76a"/>
      <path d="M37 38 Q37 22 50 18 Q63 22 63 38Z" fill="#1a5c30"/>
      <path d="M35 34 Q37 40 45 42 Q50 44 55 42 Q63 40 65 34" fill="#1a5c30"/>
      <circle cx="44" cy="39" r="2.5" fill="#1a1a2e"/><circle cx="56" cy="39" r="2.5" fill="#1a1a2e"/>
      <circle cx="45" cy="38" r="1" fill="#fff"/><circle cx="57" cy="38" r="1" fill="#fff"/>
      <path d="M47 32 L49 38" stroke="#8b4513" stroke-width="1.2" stroke-linecap="round"/>
      <path d="M46 45 Q50 49 55 46" fill="none" stroke="#7d4a2a" stroke-width="1.2" stroke-linecap="round"/>
    </svg>`
  };
  return svgs[type] || svgs['warrior'];
}

/* ── Setup ──────────────────────────────────────────────────── */
function addMember(team) {
  const nameEl = document.getElementById(`new-name-${team}`);
  const typeEl = document.getElementById(`new-type-${team}`);
  const name = nameEl.value.trim();
  const type = typeEl.value;
  if (!name) return alert("Nhập tên nhân vật!");
  const members = team === 'a' ? teamAMembers : teamBMembers;
  if (members.length >= 4) return alert("Tối đa 4 nhân vật!");
  members.push({ name, type });
  renderSetupMembers(team);
  nameEl.value = "";
}

function renderSetupMembers(team) {
  const members = team === 'a' ? teamAMembers : teamBMembers;
  const icons = { warrior: "⚔", mage: "🔥", archer: "🏹" };
  const labels = { warrior: "Chiến Binh", mage: "Pháp Sư", archer: "Cung Thủ" };
  document.getElementById(`team-${team}-members`).innerHTML =
    members.map((m, i) => `
      <div class="member-tag">
        <span>${icons[m.type]} <b>${m.name}</b> <small style="opacity:0.6">${labels[m.type]}</small></span>
        <span class="remove" onclick="removeMember('${team}',${i})">✕</span>
      </div>`).join('');
}

function removeMember(team, i) {
  (team === 'a' ? teamAMembers : teamBMembers).splice(i, 1);
  renderSetupMembers(team);
}

async function startBattle() {
  if (!teamAMembers.length || !teamBMembers.length)
    return alert("Mỗi đội cần ít nhất 1 nhân vật!");
  const res = await fetch('/api/new-game', {
    method: 'POST', headers: {'Content-Type':'application/json'},
    body: JSON.stringify({
      session_id: SESSION_ID,
      team_a_name: document.getElementById('team-a-name').value || "Đội A",
      team_b_name: document.getElementById('team-b-name').value || "Đội B",
      team_a: teamAMembers, team_b: teamBMembers
    })
  });
  const data = await res.json();
  if (data.success) { battleState = data.battle; showBattleScreen(); renderBattle(); }
}

/* ── Screens ────────────────────────────────────────────────── */
function showSetup() {
  document.getElementById('setup-screen').classList.add('active');
  document.getElementById('battle-screen').classList.remove('active');
  document.getElementById('winner-modal').classList.add('hidden');
}
function showBattleScreen() {
  document.getElementById('setup-screen').classList.remove('active');
  document.getElementById('battle-screen').classList.add('active');
}

/* ── Render ─────────────────────────────────────────────────── */
function renderBattle() {
  const s = battleState;
  document.getElementById('turn-label').textContent = `Lượt ${s.turn}`;
  document.getElementById('active-team-label').textContent = `Lượt: ${s.active_team}`;
  document.getElementById('team-a-title').textContent = `🛡 ${s.team_a.name}`;
  document.getElementById('team-b-title').textContent = `💀 ${s.team_b.name}`;
  renderTeam('team-a-chars', s.team_a.members, s.active_team === s.team_a.name);
  renderTeam('team-b-chars', s.team_b.members, s.active_team === s.team_b.name);
  updateSelects();
}

function renderTeam(cid, members, isActive) {
  const badgeClass = { warrior:'badge-warrior', mage:'badge-mage', archer:'badge-archer' };
  const labels = { warrior:'CHIẾN BINH', mage:'PHÁP SƯ', archer:'CUNG THỦ' };
  const portraitBg = { warrior:'portrait-warrior', mage:'portrait-mage', archer:'portrait-archer' };

  document.getElementById(cid).innerHTML = members.map((m, i) => {
    const hpPct  = Math.round((m.hp  / m.max_hp)    * 100);
    const epPct  = Math.round((m.energy / m.max_energy) * 100);
    const hpCls  = hpPct > 50 ? '' : hpPct > 25 ? 'medium' : 'low';
    const deadCls   = m.is_alive ? '' : 'dead';
    const activeCls = isActive && m.is_alive ? 'active-actor' : '';

    return `
    <div class="char-card ${deadCls} ${activeCls}" id="card-${cid}-${i}">
      <div class="char-portrait ${portraitBg[m.char_type]}">
        <div class="char-portrait-bg"></div>
        ${getCharacterSVG(m.char_type, !m.is_alive)}
      </div>
      <div class="char-info">
        <div class="char-header">
          <span class="char-name">${m.is_alive ? '' : '☠ '}${m.name}</span>
          <span class="char-type-badge ${badgeClass[m.char_type]}">${labels[m.char_type]}</span>
        </div>
        <div class="bar-container">
          <div class="bar-label"><span>HP</span><span>${m.hp}/${m.max_hp}</span></div>
          <div class="bar-track"><div class="hp-bar ${hpCls}" style="width:${hpPct}%"></div></div>
        </div>
        <div class="bar-container">
          <div class="bar-label"><span>ENERGY</span><span>${m.energy}/${m.max_energy}</span></div>
          <div class="bar-track"><div class="energy-bar" style="width:${epPct}%"></div></div>
        </div>
      </div>
    </div>`;
  }).join('');
}

function updateSelects() {
  const s = battleState;
  const isA = s.active_team === s.team_a.name;
  const actors  = (isA ? s.team_a : s.team_b).members.filter(m => m.is_alive);
  const targets = (isA ? s.team_b : s.team_a).members.filter(m => m.is_alive);
  document.getElementById('actor-select').innerHTML =
    actors.map((m,i) => `<option value="${i}">${m.name} — HP ${m.hp}</option>`).join('');
  document.getElementById('target-select').innerHTML =
    targets.map((m,i) => `<option value="${i}">${m.name} — HP ${m.hp}</option>`).join('');
}

/* ── Actions ────────────────────────────────────────────────── */
async function doAction(action) {
  if (battleState?.winner) return;
  const res = await fetch('/api/action', {
    method: 'POST', headers: {'Content-Type':'application/json'},
    body: JSON.stringify({
      session_id: SESSION_ID, action,
      actor_index:  parseInt(document.getElementById('actor-select').value),
      target_index: parseInt(document.getElementById('target-select').value)
    })
  });
  const data = await res.json();
  if (data.error) return alert(data.error);

  battleState = { ...data, log: data.log };

  const dmg = data.result?.damage || data.result?.total_damage;
  if (dmg) showDamagePopup(dmg, action === 'skill');
  if (action === 'skill') skillFlash();

  renderBattle();
  updateLog(data.log);

  if (data.winner) {
    setTimeout(() => {
      document.getElementById('winner-text').textContent = `🏆 ${data.winner} chiến thắng!`;
      document.getElementById('winner-modal').classList.remove('hidden');
    }, 700);
  }
}

function showDamagePopup(amount, isSkill = false) {
  const el = document.createElement('div');
  el.className = 'damage-popup' + (isSkill ? ' skill-dmg' : '');
  el.textContent = `-${amount}`;
  el.style.left  = (20 + Math.random() * 50) + 'vw';
  el.style.top   = (30 + Math.random() * 20) + 'vh';
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 1500);
}

function skillFlash() {
  const el = document.createElement('div');
  el.className = 'skill-flash';
  el.style.background = 'radial-gradient(ellipse at center, rgba(155,89,182,0.4), transparent 70%)';
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 500);
}

function updateLog(lines) {
  document.getElementById('log-content').innerHTML =
    [...lines].reverse().map(l => {
      const cls = l.includes('SKILL') || l.includes('FIREBALL') || l.includes('SHOT') || l.includes('BASH')
        ? 'skill-log' : l.includes('gục ngã') || l.includes('chết') ? 'kill-log' : '';
      return `<div class="log-entry ${cls}">${l}</div>`;
    }).join('');
}

/* ── Save / Load ────────────────────────────────────────────── */
async function saveGame() {
  const name = prompt("Tên file lưu:", "save_" + new Date().toLocaleDateString('vi-VN').replace(/\//g,'-'));
  if (!name) return;
  const res = await fetch('/api/save', {
    method:'POST', headers:{'Content-Type':'application/json'},
    body: JSON.stringify({ session_id: SESSION_ID, save_name: name })
  });
  const d = await res.json();
  const msg = d.success ? "✅ Đã lưu game!" : "❌ Lưu thất bại";
  showToast(msg);
}

async function showSaves() {
  const saves = await (await fetch('/api/saves')).json();
  document.getElementById('saves-list').innerHTML = !saves.length
    ? '<p style="color:rgba(200,180,140,0.4);padding:12px 0">Chưa có save nào</p>'
    : saves.map(s => `
        <div class="save-item">
          <div>
            <span style="font-weight:700;color:#e8dcc8">${s.name}</span>
            <small>${s.date}</small>
          </div>
          <div style="display:flex;gap:6px">
            <button onclick="loadSave('${s.name}')" style="background:rgba(39,174,96,0.2);color:#2ecc71;border:1px solid rgba(39,174,96,0.3);padding:5px 12px;font-size:0.8rem">Load</button>
            <button onclick="deleteSave('${s.name}')" style="background:rgba(192,57,43,0.2);color:#e74c3c;border:1px solid rgba(192,57,43,0.3);padding:5px 10px;font-size:0.8rem">✕</button>
          </div>
        </div>`).join('');
  document.getElementById('saves-modal').classList.remove('hidden');
}

async function loadSave(name) {
  const d = await (await fetch(`/api/load/${name}`)).json();
  if (d.success) {
    battleState = d.data;
    closeSaves(); showBattleScreen(); renderBattle();
    updateLog(battleState.log || []);
    showToast("✅ Đã load game!");
  }
}

async function deleteSave(name) {
  if (!confirm(`Xóa save "${name}"?`)) return;
  await fetch(`/api/delete/${name}`, { method:'DELETE' });
  showSaves();
}

function closeSaves() { document.getElementById('saves-modal').classList.add('hidden'); }

function showToast(msg) {
  const t = document.createElement('div');
  t.textContent = msg;
  Object.assign(t.style, {
    position:'fixed', bottom:'30px', left:'50%', transform:'translateX(-50%)',
    background:'rgba(15,8,35,0.95)', border:'1px solid rgba(255,215,0,0.3)',
    color:'#e8dcc8', padding:'12px 24px', borderRadius:'10px',
    fontSize:'0.95rem', zIndex:'9999', fontFamily:'Rajdhani,sans-serif',
    fontWeight:'600', letterSpacing:'1px',
    animation:'fade-in 0.3s ease'
  });
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 2500);
}