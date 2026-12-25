const screens = ["Splash","Login","Home","Rooms","Room Detail","My Room","Complaint","Status","Notices","Profile"];
let idx = 0;
const d = {
  name: "Anosha Infirad",
  roll: "FA24B1-CS-028",
  email: "anosha.infirad@fjwu.edu.pk",
  room: "B-204 (Fatima Block)",
  complaints: [{ id:"C-101", cat:"Wi-Fi", status:"In Progress" }]
};
const hdr = document.getElementById("hdr");
const body = document.getElementById("body");
const tabs = document.getElementById("tabs");

function updateClock() {
  const now = new Date();
  const h = now.getHours() % 12 || 12;
  const m = String(now.getMinutes()).padStart(2, "0");
  document.getElementById("clock").textContent = `${h}:${m}`;
}
updateClock();
setInterval(updateClock, 30000);

function go(i) {
  idx = i;
  render();
}

function render() {
  hdr.textContent = `🌸 ${idx+1}. ${screens[idx]}`;
  const mainTabs = [2,3,6,7,9];
  const tabIcons = ["🏠","🛏️","📝","📋","👤"];
  tabs.innerHTML = mainTabs.map((t,i) => `<button class="${idx===t?'active':''}" onclick="go(${t})"><div>${tabIcons[i]}</div>${screens[t].split(' ')[0]}</button>`).join("");
  const chips = `<div class="chips">${screens.map((s,i)=>`<button class="chip" onclick="go(${i})">${i+1}. ${s}</button>`).join("")}</div>`;

  const views = [
    `<div class="card" style="text-align:center;"><h3>FJWU Hostel Connect</h3><p>Welcome, <b>${d.name}</b></p><p>${d.roll}<br>${d.email}</p><button class="btn" onclick="go(1)">Get Started ✨</button></div>`,
    `<div class="card"><h3>Student Login</h3><input value="${d.email}"><input type="password" value="••••••••"><button class="btn" onclick="go(2)">Login 💕</button></div>`,
    `<div class="card"><h3>Hi, ${d.name} 🌸</h3><p>Room: <b>${d.room}</b> • Complaints: <b>${d.complaints.length}</b></p>
      <div class="app-grid">
        <div class="app-tile" onclick="go(3)"><span>🛏️</span>Rooms</div>
        <div class="app-tile" onclick="go(5)"><span>🎀</span>My Room</div>
        <div class="app-tile" onclick="go(6)"><span>📝</span>Complain</div>
        <div class="app-tile" onclick="go(7)"><span>📋</span>Status</div>
        <div class="app-tile" onclick="go(8)"><span>📢</span>Notices</div>
        <div class="app-tile" onclick="go(9)"><span>👤</span>Profile</div>
      </div>
    </div>`,
    `<div class="card"><h3>Available Rooms</h3><p><b>A-102</b> — Ayesha Block (Shared)</p><button class="btn" onclick="go(4)">View Details</button></div>`,
    `<div class="card"><h3>Room A-102</h3><p>2 Beds, Study Desks, Attached Bath, Wi-Fi.</p><button class="btn" onclick="go(5)">Request Allocation 💌</button></div>`,
    `<div class="card"><h3>My Room</h3><p><b>${d.room}</b></p><p>Allottee: ${d.name} (${d.roll})</p><p>Status: Verified ✓</p></div>`,
    `<div class="card"><h3>New Complaint</h3><select id="cat"><option>Wi-Fi</option><option>Electricity</option><option>Plumbing</option><option>Mess</option></select><textarea placeholder="Describe your issue..."></textarea><button class="btn" onclick="d.complaints.push({id:'C-'+(102+d.complaints.length),cat:cat.value,status:'Pending'});go(7)">Submit</button></div>`,
    `<div class="card"><h3>Complaint Status</h3>${d.complaints.map(c=>`<p><b>${c.id}</b> — ${c.cat} (<i>${c.status}</i>)</p>`).join("")}</div>`,
    `<div class="card"><h3>Notices 🌷</h3><p>Mess menu updated. Quiet hours from 10:30 PM.</p></div>`,
    `<div class="card"><h3>Profile</h3><p><b>${d.name}</b></p><p>${d.roll}</p><p>${d.email}</p><p>Warden Helpline: Ext. 402</p></div>`
  ];
  body.innerHTML = chips + views[idx];
}

render();