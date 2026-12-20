const pages = [
  "🏠 Home","🔐 Login","✨ Dashboard","🛏️ Rooms","💌 Request Room",
  "🎀 My Room","📝 Submit Complaint","📋 Complaints","📢 Notices","👑 Warden Panel"
];
const defaultState = {
  name: "Anosha Infirad",
  regNo: "FA24B1-CS-028",
  email: "anosha.infirad@fjwu.edu.pk",
  role: "Student",
  room: "B-204 (Fatima Block)",
  requests: [{ student: "Anosha Infirad (FA24B1-CS-028)", room: "A-102", status: "Pending" }],
  complaints: [{ id: "C-101", type: "Wi-Fi", priority: "High", status: "In Progress" }]
};
const state = JSON.parse(localStorage.getItem("fjwuHostelState") || JSON.stringify(defaultState));
const save = () => localStorage.setItem("fjwuHostelState", JSON.stringify(state));
let current = pages[0];

const navEl = document.getElementById("nav");
const viewEl = document.getElementById("view");
document.getElementById("userLabel").textContent = `${state.name} • ${state.regNo} (${state.role})`;

function renderNav() {
  navEl.innerHTML = pages.map((p) =>
    `<button class="${p === current ? 'active' : ''}" onclick="go('${p}')">${p}</button>`
  ).join("");
}

function go(p) {
  current = p;
  renderNav();
  renderView();
}

function renderView() {
  if (current.includes("Home")) {
    viewEl.innerHTML = `<div class="card">
      <h2>Welcome, ${state.name}! 🌸</h2>
      <p>Fatima Jinnah Women University — Hostel Room Allocation & Complaint System</p>
      <p><b>Reg No:</b> ${state.regNo} &nbsp;|&nbsp; <b>Email:</b> ${state.email}</p>
      <button class="btn" onclick="go(pages[3])">Explore Available Rooms ✨</button>
    </div>`;
  } else if (current.includes("Login")) {
    viewEl.innerHTML = `<div class="card"><h3>Student / Warden Login</h3>
      <label>Full Name</label><input id="uName" value="${state.name}">
      <label>Registration No.</label><input id="uReg" value="${state.regNo}">
      <label>University Email</label><input id="uEmail" value="${state.email}">
      <label>Role</label><select id="uRole"><option ${state.role==='Student'?'selected':''}>Student</option><option ${state.role==='Warden'?'selected':''}>Warden</option></select>
      <button class="btn" onclick="state.name=uName.value;state.regNo=uReg.value;state.email=uEmail.value;state.role=uRole.value;save();location.reload()">Save & Continue 💕</button></div>`;
  } else if (current.includes("Dashboard")) {
    viewEl.innerHTML = `<div class="grid">
      <div class="card stat-card"><small>Assigned Room</small><div class="stat-num" style="font-size:20px;">${state.room}</div></div>
      <div class="card stat-card"><small>Active Complaints</small><div class="stat-num">${state.complaints.length}</div></div>
      <div class="card stat-card"><small>Pending Requests</small><div class="stat-num">${state.requests.filter(r=>r.status==='Pending').length}</div></div>
    </div>
    <div class="card"><h4>Student Profile</h4><p><b>${state.name}</b> • ${state.regNo} • ${state.email}</p></div>`;
  } else if (current.includes("Rooms")) {
    viewEl.innerHTML = `<div class="card"><h3>Available Hostel Rooms</h3><table><tr><th>Room</th><th>Block</th><th>Type</th><th>Status</th></tr>
      <tr><td>A-102</td><td>Ayesha Block</td><td>Shared (2 Bed)</td><td><span class="badge green">Available</span></td></tr>
      <tr><td>B-204</td><td>Fatima Block</td><td>Single</td><td><span class="badge purple">Allocated</span></td></tr>
      <tr><td>C-305</td><td>Zainab Block</td><td>AC Shared</td><td><span class="badge green">Available</span></td></tr></table></div>`;
  } else if (current.includes("Request Room")) {
    viewEl.innerHTML = `<div class="card"><h3>Request Room Allocation</h3>
      <label>Student</label><input value="${state.name} (${state.regNo})" readonly>
      <label>Preferred Room</label><input id="reqRoom" placeholder="e.g. A-102 or C-305">
      <button class="btn" onclick="state.requests.push({student:state.name+' ('+state.regNo+')',room:reqRoom.value||'A-102',status:'Pending'});save();go(pages[9])">Submit Request 💌</button></div>`;
  } else if (current.includes("My Room")) {
    viewEl.innerHTML = `<div class="card"><h3>My Room — ${state.room}</h3>
      <p><b>Allottee:</b> ${state.name} (${state.regNo})</p>
      <p><b>Email:</b> ${state.email}</p>
      <p><b>Inventory Checklist:</b> Bed, Study Table, Chair, Wardrobe, Ceiling Fan — <span class="badge green">Verified ✓</span></p></div>`;
  } else if (current.includes("Submit Complaint")) {
    viewEl.innerHTML = `<div class="card"><h3>Lodge a Complaint</h3>
      <label>Category</label><select id="cType"><option>Wi-Fi</option><option>Electricity</option><option>Plumbing</option><option>Mess</option><option>Cleaning</option></select>
      <label>Priority</label><select id="cPrio"><option>Low</option><option>Medium</option><option>High</option></select>
      <label>Details</label><textarea id="cDesc" placeholder="Write your issue clearly..."></textarea>
      <button class="btn" onclick="state.complaints.push({id:'C-'+(102+state.complaints.length),type:cType.value,priority:cPrio.value,status:'Pending'});save();go(pages[7])">Submit Complaint</button></div>`;
  } else if (current.includes("Complaints")) {
    viewEl.innerHTML = `<div class="card"><h3>Complaint History</h3><table><tr><th>ID</th><th>Category</th><th>Priority</th><th>Status</th></tr>
      ${state.complaints.map(c=>`<tr><td>${c.id}</td><td>${c.type}</td><td>${c.priority}</td><td><span class="badge">${c.status}</span></td></tr>`).join("")}</table></div>`;
  } else if (current.includes("Notices")) {
    viewEl.innerHTML = `<div class="card"><h3>Hostel Notices & Mess Menu 🌷</h3>
      <p>• <b>Quiet Hours:</b> 10:30 PM – 6:30 AM</p>
      <p>• <b>Mess Highlight:</b> Friday Special — Chicken Biryani & Raita</p>
      <p>• <b>Contact:</b> hostel.office@fjwu.edu.pk</p></div>`;
  } else {
    viewEl.innerHTML = `<div class="card"><h3>Warden Admin Panel 👑</h3><table><tr><th>Student</th><th>Room</th><th>Status</th><th>Action</th></tr>
      ${state.requests.map((r,idx)=>`<tr><td>${r.student}</td><td>${r.room}</td><td><span class="badge ${r.status==='Approved'?'green':''}">${r.status}</span></td><td><button class="btn" style="padding:6px 12px;font-size:12px;" onclick="state.requests[${idx}].status='Approved';save();renderView()">Approve</button></td></tr>`).join("")}</table></div>`;
  }
}

renderNav();
renderView();