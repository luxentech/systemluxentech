/* ═══════════════════════════════════════════════════════
   LUXEN TECH — Complete App (Vanilla JS)
   All data stored in localStorage
═══════════════════════════════════════════════════════ */

'use strict';

// ──────────────────────────────────────────
// CONSTANTS
// ──────────────────────────────────────────
const ADMIN_USERNAME = 'LUXEN TECH';
const ADMIN_PASSWORD = 'LUXEN TECH';

// ──────────────────────────────────────────
// STORAGE HELPERS
// ──────────────────────────────────────────
function lsGet(key, def = null) {
  try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : def; } catch { return def; }
}
function lsSet(key, val) { localStorage.setItem(key, JSON.stringify(val)); }

// ──────────────────────────────────────────
// DATA STORES
// ──────────────────────────────────────────
function getEmployees() { return lsGet('luxen_employees', []); }
function setEmployees(v) { lsSet('luxen_employees', v); }
function getProjects() { return lsGet('luxen_projects', []); }
function setProjects(v) { lsSet('luxen_projects', v); }
function getTasks() { return lsGet('luxen_tasks', []); }
function setTasks(v) { lsSet('luxen_tasks', v); }
function getClients() { return lsGet('luxen_clients', []); }
function setClients(v) { lsSet('luxen_clients', v); }
function getSalaries() { return lsGet('luxen_salaries', []); }
function setSalaries(v) { lsSet('luxen_salaries', v); }
function getAttendance() { return lsGet('luxen_attendance', []); }
function setAttendance(v) { lsSet('luxen_attendance', v); }
function getChats() { return lsGet('luxen_chats', {}); }
function setChats(v) { lsSet('luxen_chats', v); }
function getEmpFiles() { return lsGet('luxen_empfiles', []); }
function setEmpFiles(v) { lsSet('luxen_empfiles', v); }
function getRobots() { return lsGet('luxen_robots', []); }
function setRobots(v) { lsSet('luxen_robots', v); }
function getFiles() { return lsGet('luxen_files', []); }
function setFiles(v) { lsSet('luxen_files', v); }
function getNotifications() {
  return lsGet('luxen_notifications', [{id:'1',title:'مرحباً بك في LUXEN TECH',message:'تم إعداد حسابك بنجاح. يمكنك الآن البدء في استخدام النظام.',time:'منذ ساعة',isRead:false}]);
}
function setNotifications(v) { lsSet('luxen_notifications', v); }
function getProfile() {
  return lsGet('luxen_profile', {name:'المدير العام',title:'مدير تنفيذي',email:'admin@luxentech.com',phone:'+20 10 0000 0000'});
}
function setProfile(v) { lsSet('luxen_profile', v); }

let nextId = lsGet('luxen_next_id', 1000);
function newId() { nextId++; lsSet('luxen_next_id', nextId); return nextId; }

// ──────────────────────────────────────────
// AUTH
// ──────────────────────────────────────────
function getAuth() { return lsGet('luxen_auth', {isAuthenticated:false,role:null}); }
function setAuth(v) { lsSet('luxen_auth', v); }

// ──────────────────────────────────────────
// THEME
// ──────────────────────────────────────────
function applyTheme() {
  const stored = localStorage.getItem('luxen_theme');
  const isDark = stored === 'dark';
  document.documentElement.classList.toggle('dark', isDark);
  updateThemeButtons(isDark);
}
function updateThemeButtons(isDark) {
  const moonIcon = `<i data-lucide="moon" style="width:15px;height:15px"></i>`;
  const sunIcon = `<i data-lucide="sun" style="width:15px;height:15px"></i>`;
  const el1 = document.getElementById('sidebar-theme-btn');
  const el2 = document.getElementById('topbar-theme-btn');
  const el3 = document.getElementById('login-theme-btn');
  const lbl = document.getElementById('sidebar-theme-label');
  if (el1) { el1.innerHTML = (isDark ? sunIcon : moonIcon) + '<span id="sidebar-theme-label">' + (isDark ? 'وضع فاتح' : 'وضع داكن') + '</span>'; }
  if (el2) el2.innerHTML = isDark ? sunIcon : moonIcon;
  if (el3) el3.innerHTML = isDark ? `<i data-lucide="sun" style="width:16px;height:16px"></i>` : `<i data-lucide="moon" style="width:16px;height:16px"></i>`;
  lucide.createIcons();
}
function toggleTheme() {
  const isDark = document.documentElement.classList.contains('dark');
  localStorage.setItem('luxen_theme', isDark ? 'light' : 'dark');
  applyTheme();
}

// ──────────────────────────────────────────
// TOAST
// ──────────────────────────────────────────
function showToast(title, desc = '', type = '') {
  const c = document.getElementById('toast-container');
  const t = document.createElement('div');
  t.className = 'toast' + (type === 'destructive' ? ' destructive' : '') + ' animate-slide-in';
  t.innerHTML = `<div class="toast-title">${title}</div>${desc ? `<div class="toast-desc">${desc}</div>` : ''}`;
  c.appendChild(t);
  setTimeout(() => { t.style.opacity='0'; t.style.transform='translateX(20px)'; t.style.transition='all 0.3s'; setTimeout(()=>t.remove(),300); }, 3000);
}

// ──────────────────────────────────────────
// LOGIN
// ──────────────────────────────────────────
let loginTab = 'admin';
let foundEmployee = null;
let codeTimer = null;

function switchLoginTab(tab) {
  loginTab = tab;
  document.querySelectorAll('.tab-trigger[data-tab]').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
  document.getElementById('login-admin-tab').classList.toggle('active', tab === 'admin');
  document.getElementById('login-employee-tab').classList.toggle('active', tab === 'employee');
  document.getElementById('login-admin-tab').style.display = tab === 'admin' ? '' : 'none';
  document.getElementById('login-employee-tab').style.display = tab === 'employee' ? '' : 'none';
}

function handleAdminLogin(e) {
  e.preventDefault();
  const user = document.getElementById('admin-user').value.trim();
  const pass = document.getElementById('admin-pass').value.trim();
  const err = document.getElementById('admin-error');
  if (user === ADMIN_USERNAME && pass === ADMIN_PASSWORD) {
    setAuth({isAuthenticated:true, role:'admin'});
    showMainApp();
  } else {
    err.innerHTML = `<i data-lucide="alert-circle" style="width:14px;height:14px"></i> اسم المستخدم أو كلمة المرور غير صحيحة`;
    err.classList.remove('hidden'); err.style.display = 'flex';
    lucide.createIcons();
  }
}

function onEmployeeCodeInput(val) {
  clearTimeout(codeTimer);
  foundEmployee = null;
  document.getElementById('emp-found-card').classList.add('hidden');
  document.getElementById('emp-found-card').style.display = 'none';
  document.getElementById('emp-pass-group').classList.add('hidden');
  document.getElementById('emp-login-btn').disabled = true;
  document.getElementById('emp-code-error').classList.add('hidden');
  const statusEl = document.getElementById('emp-code-status');
  const trimmed = val.trim().toUpperCase();
  if (!trimmed || trimmed.length < 4) { statusEl.innerHTML = ''; return; }
  statusEl.innerHTML = `<i data-lucide="loader-2" style="width:14px;height:14px;animation:spin 1s linear infinite;color:var(--muted-foreground)"></i>`;
  lucide.createIcons();
  codeTimer = setTimeout(() => {
    const emp = getEmployees().find(e => e.code === trimmed);
    if (emp) {
      foundEmployee = emp;
      document.getElementById('emp-found-avatar').textContent = emp.name.charAt(0);
      document.getElementById('emp-found-name').textContent = emp.name;
      document.getElementById('emp-found-title').textContent = emp.jobTitle;
      document.getElementById('emp-found-dept').textContent = emp.department;
      document.getElementById('emp-found-card').classList.remove('hidden');
      document.getElementById('emp-found-card').style.display = 'flex';
      document.getElementById('emp-pass-group').classList.remove('hidden');
      document.getElementById('emp-login-btn').disabled = false;
      statusEl.innerHTML = `<i data-lucide="check-circle-2" style="width:14px;height:14px;color:var(--success)"></i>`;
      document.getElementById('emp-pass').focus();
    } else {
      statusEl.innerHTML = '';
      document.getElementById('emp-code-error').textContent = 'لم يتم العثور على موظف بهذا الكود';
      document.getElementById('emp-code-error').classList.remove('hidden');
    }
    lucide.createIcons();
  }, 400);
}

function resetCodeSearch() {
  foundEmployee = null;
  document.getElementById('emp-code').value = '';
  document.getElementById('emp-found-card').classList.add('hidden');
  document.getElementById('emp-found-card').style.display = 'none';
  document.getElementById('emp-pass-group').classList.add('hidden');
  document.getElementById('emp-login-btn').disabled = true;
  document.getElementById('emp-code-error').classList.add('hidden');
  document.getElementById('emp-code-status').innerHTML = '';
}

async function handleEmployeeLogin(e) {
  e.preventDefault();
  const errEl = document.getElementById('emp-error');
  if (!foundEmployee) { errEl.textContent = 'أدخل كود الموظف أولاً'; errEl.style.display='flex'; errEl.classList.remove('hidden'); return; }
  const pass = document.getElementById('emp-pass').value.trim();
  if (!pass) { errEl.textContent = 'أدخل كلمة المرور'; errEl.style.display='flex'; errEl.classList.remove('hidden'); return; }
  if (foundEmployee.password && foundEmployee.password === pass) {
    setAuth({isAuthenticated:true,role:'employee',employeeId:String(foundEmployee.id),employeeName:foundEmployee.name});
    showEmployeePortal();
  } else {
    errEl.innerHTML = `<i data-lucide="alert-circle" style="width:14px;height:14px"></i> كلمة المرور غير صحيحة`;
    errEl.style.display = 'flex'; errEl.classList.remove('hidden');
    lucide.createIcons();
  }
}

function handleLogout() {
  setAuth({isAuthenticated:false,role:null});
  document.getElementById('main-app').classList.add('hidden');
  document.getElementById('employee-portal').classList.add('hidden');
  document.getElementById('login-page').style.display = '';
  resetCodeSearch();
  document.getElementById('admin-user').value = '';
  document.getElementById('admin-pass').value = '';
}

// ──────────────────────────────────────────
// APP ROUTING
// ──────────────────────────────────────────
let currentPage = 'dashboard';
let currentEmployeeId = null;
let sidebarCollapsed = false;

function showMainApp() {
  document.getElementById('login-page').style.display = 'none';
  document.getElementById('main-app').classList.remove('hidden');
  navigateTo('dashboard');
  applyTheme();
}

function showEmployeePortal() {
  document.getElementById('login-page').style.display = 'none';
  document.getElementById('employee-portal').classList.remove('hidden');
  renderEmployeePortal();
  applyTheme();
}

function navigateTo(page, empId) {
  currentPage = page;
  currentEmployeeId = empId || null;
  document.querySelectorAll('.nav-item').forEach(n => n.classList.toggle('active', n.dataset.page === page));
  renderPage(page);
}

function toggleSidebar() {
  sidebarCollapsed = !sidebarCollapsed;
  document.getElementById('sidebar').classList.toggle('collapsed', sidebarCollapsed);
  const logo = document.getElementById('sidebar-logo');
  if (logo) logo.style.display = sidebarCollapsed ? 'none' : '';
}

// ──────────────────────────────────────────
// PAGE RENDERER
// ──────────────────────────────────────────
function renderPage(page) {
  const content = document.getElementById('page-content');
  content.classList.remove('animate-fade-in');
  void content.offsetWidth;
  content.classList.add('animate-fade-in');

  switch(page) {
    case 'dashboard': content.innerHTML = renderDashboard(); break;
    case 'projects': content.innerHTML = renderProjects(); break;
    case 'tasks': content.innerHTML = renderTasks(); break;
    case 'team': content.innerHTML = renderTeam(); break;
    case 'clients': content.innerHTML = renderClients(); break;
    case 'reports': content.innerHTML = renderReports(); break;
    case 'files': content.innerHTML = renderFiles(); break;
    case 'attendance': content.innerHTML = renderAttendance(); break;
    case 'payroll': content.innerHTML = renderPayroll(); break;
    case 'messages': content.innerHTML = renderMessages(); break;
    case 'notifications': content.innerHTML = renderNotifications(); break;
    case 'robots': content.innerHTML = renderRobots(); break;
    case 'profile': content.innerHTML = renderProfile(); break;
    case 'settings': content.innerHTML = renderSettings(); break;
    case 'employee-profile': content.innerHTML = renderEmployeeProfile(currentEmployeeId); break;
    default: content.innerHTML = '<h2>الصفحة غير موجودة</h2>';
  }
  lucide.createIcons();
  if (page === 'dashboard') initDashboardChart();
  if (page === 'reports') initReportsCharts();
  if (page === 'payroll') initPayrollChart();
  if (page === 'messages' && !currentEmployeeId) initMessagesChat();
}

// ──────────────────────────────────────────
// HELPERS
// ──────────────────────────────────────────
function statusBadgeClass(s) {
  if (s==='مكتمل'||s==='مكتملة'||s==='حاضر'||s==='مدفوع'||s==='نشط') return 'badge-success';
  if (s==='قيد التنفيذ'||s==='قيد المراجعة'||s==='مأذون') return 'badge-primary';
  if (s==='متوقف'||s==='غائب'||s==='غير نشط') return 'badge-destructive';
  if (s==='إجازة'||s==='محتمل') return 'badge-warning';
  return 'badge-muted';
}
function priorityBadgeClass(p) {
  if (p==='عالية'||p==='high') return 'badge-destructive';
  if (p==='متوسطة'||p==='medium') return 'badge-warning';
  return 'badge-muted';
}
function todayStr() { return new Date().toISOString().split('T')[0]; }
function todayAr() { return new Date().toLocaleDateString('ar-SA',{weekday:'long',year:'numeric',month:'long',day:'numeric'}); }
function nowTime() { return new Date().toTimeString().slice(0,5); }
function nowTimeAr() { return new Date().toLocaleTimeString('ar-SA',{hour:'2-digit',minute:'2-digit'}); }
function generateCode(existing) {
  const s = new Set(existing.map(e=>e.code));
  let c=''; let a=0;
  do { c=`LT-${Math.floor(1000+Math.random()*9000)}`; a++; } while(s.has(c)&&a<100);
  return c;
}
function progressBar(val, cls='') {
  return `<div class="progress-bar"><div class="progress-fill ${cls}" style="width:${val}%"></div></div>`;
}
function sanitize(str) {
  return String(str||'').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

// ──────────────────────────────────────────
// MODAL
// ──────────────────────────────────────────
function openModal(title, bodyHtml, width) {
  document.getElementById('modal-title').textContent = title;
  document.getElementById('modal-body').innerHTML = bodyHtml;
  if (width) document.getElementById('generic-modal-inner').style.maxWidth = width;
  else document.getElementById('generic-modal-inner').style.maxWidth = '520px';
  document.getElementById('generic-modal').classList.remove('hidden');
  lucide.createIcons();
}
function closeModal() {
  document.getElementById('generic-modal').classList.add('hidden');
}

// ──────────────────────────────────────────
// CALCULATOR
// ──────────────────────────────────────────
let calcExpr = '';
let calcResultVal = '0';
let calcNewNum = true;

function openCalculator() { document.getElementById('calc-modal').classList.remove('hidden'); }
function closeCalculator() { document.getElementById('calc-modal').classList.add('hidden'); }
function calcUpdate() {
  document.getElementById('calc-expr').textContent = calcExpr;
  document.getElementById('calc-result').textContent = calcResultVal;
}
function calcNum(n) {
  if (calcNewNum) { calcResultVal = n; calcNewNum = false; }
  else { calcResultVal = calcResultVal === '0' ? n : calcResultVal + n; }
  calcUpdate();
}
function calcDot() {
  if (calcNewNum) { calcResultVal = '0.'; calcNewNum = false; }
  else if (!calcResultVal.includes('.')) calcResultVal += '.';
  calcUpdate();
}
function calcOp(op) {
  if (op === '%') { calcResultVal = String(parseFloat(calcResultVal) / 100); calcUpdate(); return; }
  if (op === '√') { calcResultVal = String(Math.sqrt(parseFloat(calcResultVal))); calcUpdate(); return; }
  calcExpr = calcResultVal + ' ' + op + ' ';
  calcNewNum = true;
  calcUpdate();
}
function calcEquals() {
  if (!calcExpr) return;
  try {
    const expr = calcExpr + calcResultVal;
    const result = Function('"use strict";return (' + expr + ')')();
    calcExpr = expr + ' =';
    calcResultVal = String(Math.round(result * 1e10) / 1e10);
    calcNewNum = true;
    calcUpdate();
  } catch { calcResultVal = 'خطأ'; calcUpdate(); }
}
function calcClear() { calcExpr=''; calcResultVal='0'; calcNewNum=true; calcUpdate(); }
function calcBackspace() {
  if (calcNewNum) return;
  calcResultVal = calcResultVal.length > 1 ? calcResultVal.slice(0,-1) : '0';
  if (calcResultVal === '-') calcResultVal = '0';
  calcUpdate();
}
function calcToggleSign() {
  calcResultVal = calcResultVal.startsWith('-') ? calcResultVal.slice(1) : '-' + calcResultVal;
  calcUpdate();
}

// ──────────────────────────────────────────
// DASHBOARD
// ──────────────────────────────────────────
function renderDashboard() {
  const projects = getProjects();
  const clients = getClients();
  const employees = getEmployees();
  const salaries = getSalaries();
  const tasks = getTasks();
  const totalRevenue = clients.reduce((s,c)=>s+(c.totalAmount||0),0);
  const totalSalary = salaries.reduce((s,v)=>s+v.net,0);
  const activeProjects = projects.filter(p=>p.status==='قيد التنفيذ').length;
  const completedTasks = tasks.filter(t=>t.status==='مكتملة').length;
  const recentTasks = [...tasks].sort((a,b)=>b.id-a.id).slice(0,5);
  const recentProjects = [...projects].sort((a,b)=>b.id-a.id).slice(0,3);

  return `
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <h1 class="font-bold" style="font-size:1.5rem">لوحة التحكم</h1>
      <span class="badge badge-outline" style="font-size:11px;color:var(--primary);border-color:rgba(59,130,246,0.3)">${todayAr()}</span>
    </div>

    <div class="stats-grid stats-grid-4">
      <div class="card stat-card animate-fade-in stagger-1">
        <div class="flex items-center justify-between mb-2">
          <p class="label">إجمالي المشاريع</p>
          <i data-lucide="briefcase" style="width:16px;height:16px;color:var(--primary)"></i>
        </div>
        <div class="value text-primary">${projects.length}</div>
        <div class="sub">${activeProjects} نشطة</div>
      </div>
      <div class="card stat-card animate-fade-in stagger-2">
        <div class="flex items-center justify-between mb-2">
          <p class="label">إجمالي العملاء</p>
          <i data-lucide="users-round" style="width:16px;height:16px;color:var(--success)"></i>
        </div>
        <div class="value text-success">${clients.length}</div>
        <div class="sub">${totalRevenue.toLocaleString()} ج.م إجمالي</div>
      </div>
      <div class="card stat-card animate-fade-in stagger-3">
        <div class="flex items-center justify-between mb-2">
          <p class="label">الموظفين</p>
          <i data-lucide="users" style="width:16px;height:16px;color:var(--warning)"></i>
        </div>
        <div class="value text-warning">${employees.length}</div>
        <div class="sub">${tasks.length} مهمة مسندة</div>
      </div>
      <div class="card stat-card animate-fade-in stagger-4">
        <div class="flex items-center justify-between mb-2">
          <p class="label">صافي الرواتب</p>
          <i data-lucide="dollar-sign" style="width:16px;height:16px;color:var(--destructive)"></i>
        </div>
        <div class="value text-destructive">${totalSalary.toLocaleString()}</div>
        <div class="sub">ج.م هذه الفترة</div>
      </div>
    </div>

    <div class="grid-3">
      ${[
        {label:'مهام مكتملة',val:completedTasks,total:tasks.length,cls:'success'},
        {label:'مشاريع نشطة',val:activeProjects,total:projects.length,cls:''},
        {label:'عملاء نشطون',val:clients.filter(c=>c.status==='نشط').length,total:clients.length,cls:'warning'},
      ].map(s=>`
        <div class="card p-4 animate-fade-in">
          <div class="flex items-center justify-between mb-2">
            <p class="text-sm text-muted">${s.label}</p>
            <i data-lucide="check-square" style="width:15px;height:15px;color:var(--muted-foreground)"></i>
          </div>
          <p class="font-bold" style="font-size:1.4rem">${s.val}<span class="text-sm text-muted font-medium">/${s.total}</span></p>
          <div class="mt-2">${progressBar(s.total>0?Math.round((s.val/s.total)*100):0,s.cls)}</div>
        </div>`).join('')}
    </div>

    <div style="display:grid;grid-template-columns:3fr 2fr;gap:24px">
      <div class="card animate-fade-in">
        <div class="card-header">
          <h3 class="card-title flex items-center gap-2">
            <i data-lucide="trending-up" style="width:18px;height:18px;color:var(--primary)"></i>
            نظرة عامة مالية (أول 6 أشهر)
          </h3>
        </div>
        <div class="card-content" style="height:280px">
          <canvas id="dashboard-chart"></canvas>
        </div>
      </div>
      <div class="card animate-fade-in">
        <div class="card-header"><h3 class="card-title">أحدث المهام</h3></div>
        <div class="card-content" style="padding-top:4px">
          ${recentTasks.length===0?`<div class="text-center text-muted" style="padding:32px 0">
            <i data-lucide="check-square" style="width:32px;height:32px;opacity:0.2;margin:0 auto 8px;display:block"></i>
            <p class="text-sm">لا توجد مهام بعد</p></div>`
          :recentTasks.map(t=>`
            <div class="flex items-start justify-between gap-2" style="padding:8px 0;border-bottom:1px solid var(--border)">
              <div class="flex-1 min-w-0">
                <p class="text-sm font-medium truncate">${sanitize(t.title)}</p>
                <p class="text-xs text-muted">${t.dueDate||'بدون موعد'}</p>
              </div>
              <span class="badge ${statusBadgeClass(t.status)}" style="font-size:10px;white-space:nowrap">${t.status}</span>
            </div>`).join('')}
          ${recentProjects.length>0?`<div class="pt-2 space-y-2">
            <p class="text-xs font-semibold text-muted">أحدث المشاريع</p>
            ${recentProjects.map(p=>`
              <div class="flex items-center justify-between gap-2">
                <p class="text-sm truncate flex-1">${sanitize(p.name)}</p>
                <div class="flex items-center gap-2 shrink-0">
                  <div style="width:64px">${progressBar(p.progress)}</div>
                  <span class="text-xs text-muted">${p.progress}%</span>
                </div>
              </div>`).join('')}
          </div>`:''}
        </div>
      </div>
    </div>
  </div>`;
}

const MONTHS = ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
let dashChart = null;

function initDashboardChart() {
  const ctx = document.getElementById('dashboard-chart');
  if (!ctx) return;
  if (dashChart) { dashChart.destroy(); dashChart = null; }
  const clients = getClients();
  const salaries = getSalaries();
  const totalRevenue = clients.reduce((s,c)=>s+(c.totalAmount||0),0);
  const labels = MONTHS.slice(0,6);
  const revenues = labels.map(()=>clients.length>0?Math.round(totalRevenue/12):0);
  const expenses = labels.map((_,i)=>{
    const m = String(i+1).padStart(2,'0');
    return salaries.filter(s=>s.month&&s.month.slice(5,7)===m).reduce((sum,s)=>sum+s.net,0);
  });
  const isDark = document.documentElement.classList.contains('dark');
  const borderColor = isDark?'rgba(255,255,255,0.1)':'rgba(0,0,0,0.08)';
  const textColor = isDark?'rgba(255,255,255,0.5)':'rgba(0,0,0,0.4)';
  dashChart = new Chart(ctx, {
    type:'bar', data:{labels,datasets:[
      {label:'الإيرادات',data:revenues,backgroundColor:'hsl(221,83%,53%)',borderRadius:4},
      {label:'المصروفات',data:expenses,backgroundColor:'rgba(239,68,68,0.7)',borderRadius:4}
    ]},
    options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false},tooltip:{rtl:true}},
      scales:{x:{grid:{color:borderColor},ticks:{color:textColor,font:{family:'Cairo'}}},
              y:{grid:{color:borderColor},ticks:{color:textColor,font:{family:'Cairo'}}}}}
  });
}

// ──────────────────────────────────────────
// PROJECTS
// ──────────────────────────────────────────
function renderProjects() {
  const projects = getProjects();
  return `
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <div>
        <h1 class="font-bold flex items-center gap-2" style="font-size:1.5rem">
          <i data-lucide="folder-open" style="width:24px;height:24px;color:var(--primary)"></i> المشاريع
        </h1>
        <p class="text-sm text-muted mt-1">${projects.length} مشروع</p>
      </div>
      <button class="btn btn-primary" onclick="openProjectModal()">
        <i data-lucide="plus" style="width:15px;height:15px"></i> مشروع جديد
      </button>
    </div>
    <div class="card overflow-hidden animate-fade-in">
      <div class="table-wrapper">
        <table>
          <thead><tr><th>المشروع</th><th>العميل</th><th>البدء</th><th>الانتهاء</th><th>الإنجاز</th><th>الحالة</th><th></th></tr></thead>
          <tbody>
            ${projects.length===0?`<tr><td colspan="7" style="text-align:center;color:var(--muted-foreground);padding:40px">لا توجد مشاريع</td></tr>`
            :projects.map(p=>`
              <tr class="animate-fade-in">
                <td><p class="font-semibold">${sanitize(p.name)}</p>${p.description?`<p class="text-xs text-muted">${sanitize(p.description)}</p>`:''}</td>
                <td class="text-sm">${sanitize(p.client||'—')}</td>
                <td class="text-sm text-muted">${p.startDate||'—'}</td>
                <td class="text-sm text-muted">${p.endDate||'—'}</td>
                <td>
                  <div style="display:flex;align-items:center;gap:8px">
                    <div style="flex:1">${progressBar(p.progress)}</div>
                    <span class="text-xs text-muted" style="width:32px">${p.progress}%</span>
                  </div>
                </td>
                <td><span class="badge ${statusBadgeClass(p.status)}">${p.status}</span></td>
                <td>
                  <div style="display:flex;gap:4px">
                    <button class="btn btn-ghost btn-icon-sm" style="color:var(--primary)" onclick="openProjectModal(${p.id})" title="تعديل">
                      <i data-lucide="pencil" style="width:13px;height:13px"></i>
                    </button>
                    <button class="btn btn-ghost btn-icon-sm" style="color:var(--destructive)" onclick="deleteProject(${p.id})" title="حذف">
                      <i data-lucide="trash-2" style="width:13px;height:13px"></i>
                    </button>
                  </div>
                </td>
              </tr>`).join('')}
          </tbody>
        </table>
      </div>
    </div>
  </div>`;
}

function openProjectModal(id) {
  const p = id ? getProjects().find(x=>x.id===id) : null;
  const title = p ? 'تعديل المشروع' : 'إضافة مشروع جديد';
  const html = `
    <div class="space-y-4">
      <div class="form-group"><label class="form-label">اسم المشروع</label>
        <input class="input" id="pf-name" value="${sanitize(p?.name||'')}" required /></div>
      <div class="grid-2">
        <div class="form-group"><label class="form-label">العميل</label>
          <input class="input" id="pf-client" value="${sanitize(p?.client||'')}" /></div>
        <div class="form-group"><label class="form-label">الحالة</label>
          <div class="select-wrapper"><select class="select" id="pf-status">
            ${['جديد','قيد التنفيذ','مكتمل','متوقف'].map(s=>`<option ${(p?.status||'جديد')===s?'selected':''}>${s}</option>`).join('')}
          </select></div></div>
      </div>
      <div class="grid-2">
        <div class="form-group"><label class="form-label">تاريخ البدء</label>
          <input class="input" type="date" id="pf-start" value="${p?.startDate||''}" /></div>
        <div class="form-group"><label class="form-label">تاريخ الانتهاء</label>
          <input class="input" type="date" id="pf-end" value="${p?.endDate||''}" /></div>
      </div>
      <div class="form-group"><label class="form-label">نسبة الإنجاز (%)</label>
        <input class="input" type="number" id="pf-progress" min="0" max="100" dir="ltr" value="${p?.progress||0}" /></div>
      <div class="form-group"><label class="form-label">الوصف</label>
        <input class="input" id="pf-desc" value="${sanitize(p?.description||'')}" /></div>
      <button class="btn btn-primary w-full" onclick="saveProject(${id||'null'})">${p?'حفظ التغييرات':'إضافة'}</button>
    </div>`;
  openModal(title, html);
}

function saveProject(id) {
  const name = document.getElementById('pf-name').value.trim();
  if (!name) { showToast('اسم المشروع مطلوب','','destructive'); return; }
  const data = {
    id: id||newId(), name,
    client: document.getElementById('pf-client').value.trim(),
    status: document.getElementById('pf-status').value,
    startDate: document.getElementById('pf-start').value,
    endDate: document.getElementById('pf-end').value,
    progress: parseInt(document.getElementById('pf-progress').value)||0,
    description: document.getElementById('pf-desc').value.trim(),
  };
  const projects = getProjects();
  if (id) { const idx = projects.findIndex(x=>x.id===id); if(idx>=0) projects[idx]=data; }
  else projects.push(data);
  setProjects(projects);
  closeModal(); navigateTo('projects');
  showToast(id?'تم تحديث المشروع':'تم إضافة المشروع');
}

function deleteProject(id) {
  if (!confirm('هل تريد حذف هذا المشروع؟')) return;
  setProjects(getProjects().filter(p=>p.id!==id));
  navigateTo('projects');
  showToast('تم حذف المشروع','','destructive');
}

// ──────────────────────────────────────────
// TASKS
// ──────────────────────────────────────────
let taskFilter = 'all';

function renderTasks() {
  const tasks = getTasks();
  const employees = getEmployees();
  const filtered = tasks.filter(t=>{
    if(taskFilter==='pending') return t.status!=='مكتملة';
    if(taskFilter==='done') return t.status==='مكتملة';
    return true;
  });
  const getEmpName = (id) => employees.find(e=>String(e.id)===String(id))?.name||id;

  return `
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <div>
        <h1 class="font-bold flex items-center gap-2" style="font-size:1.5rem">
          <i data-lucide="clipboard-list" style="width:24px;height:24px;color:var(--primary)"></i> المهام
        </h1>
        <p class="text-sm text-muted mt-1">${tasks.length} مهمة إجمالاً</p>
      </div>
      <button class="btn btn-primary" onclick="openTaskModal()">
        <i data-lucide="plus" style="width:15px;height:15px"></i> إضافة مهمة
      </button>
    </div>

    <div class="grid-3">
      ${[{label:'الكل',val:tasks.length,key:'all'},{label:'قيد التنفيذ',val:tasks.filter(t=>t.status!=='مكتملة').length,key:'pending'},{label:'مكتملة',val:tasks.filter(t=>t.status==='مكتملة').length,key:'done'}]
        .map(s=>`<div class="card p-4 cursor-pointer transition-all ${taskFilter===s.key?'border-primary bg-primary-10':''}" onclick="setTaskFilter('${s.key}')">
          <p class="font-bold" style="font-size:1.5rem;${taskFilter===s.key?'color:var(--primary)':''}">${s.val}</p>
          <p class="text-sm text-muted">${s.label}</p>
        </div>`).join('')}
    </div>

    <div class="card overflow-hidden animate-fade-in">
      <div class="table-wrapper">
        <table>
          <thead><tr><th>المهمة</th><th>الموظف</th><th>الأولوية</th><th>التسليم</th><th>الحالة</th><th></th></tr></thead>
          <tbody>
            ${filtered.length===0?`<tr><td colspan="6" style="text-align:center;color:var(--muted-foreground);padding:40px">لا توجد مهام</td></tr>`
            :filtered.map(t=>`
              <tr class="animate-fade-in">
                <td><p class="font-medium">${sanitize(t.title)}</p>${t.description?`<p class="text-xs text-muted mt-1">${sanitize(t.description)}</p>`:''}</td>
                <td class="text-sm">${sanitize(getEmpName(t.employeeId))}</td>
                <td><span class="badge ${priorityBadgeClass(t.priority)}">${t.priority}</span></td>
                <td class="text-sm text-muted">${t.dueDate||'—'}</td>
                <td><span class="badge ${statusBadgeClass(t.status)}">${t.status}</span></td>
                <td>
                  <div style="display:flex;gap:4px;align-items:center">
                    ${t.status!=='مكتملة'?`<button class="btn btn-ghost btn-sm" style="color:var(--success);font-size:11px" onclick="completeTask(${t.id})">
                      <i data-lucide="check-circle-2" style="width:12px;height:12px"></i> إنهاء
                    </button>`:''}
                    <button class="btn btn-ghost btn-icon-sm" style="color:var(--primary)" onclick="openTaskModal(${t.id})">
                      <i data-lucide="pencil" style="width:13px;height:13px"></i>
                    </button>
                    <button class="btn btn-ghost btn-icon-sm" style="color:var(--destructive)" onclick="deleteTask(${t.id})">
                      <i data-lucide="trash-2" style="width:13px;height:13px"></i>
                    </button>
                  </div>
                </td>
              </tr>`).join('')}
          </tbody>
        </table>
      </div>
    </div>
  </div>`;
}

function setTaskFilter(f) { taskFilter=f; navigateTo('tasks'); }

function openTaskModal(id) {
  const t = id ? getTasks().find(x=>x.id===id) : null;
  const employees = getEmployees();
  const html = `
    <div class="space-y-4">
      <div class="form-group"><label class="form-label">عنوان المهمة</label>
        <input class="input" id="tf-title" value="${sanitize(t?.title||'')}" required /></div>
      <div class="form-group"><label class="form-label">الوصف (اختياري)</label>
        <input class="input" id="tf-desc" value="${sanitize(t?.description||'')}" /></div>
      <div class="form-group"><label class="form-label">الموظف المسؤول</label>
        <div class="select-wrapper"><select class="select" id="tf-emp">
          <option value="">اختر موظفاً</option>
          ${employees.map(e=>`<option value="${e.id}" ${String(t?.employeeId)===String(e.id)?'selected':''}>${sanitize(e.name)} — ${sanitize(e.jobTitle)}</option>`).join('')}
        </select></div></div>
      <div class="grid-2">
        <div class="form-group"><label class="form-label">تاريخ التسليم</label>
          <input class="input" type="date" id="tf-due" value="${t?.dueDate||''}" /></div>
        <div class="form-group"><label class="form-label">الأولوية</label>
          <div class="select-wrapper"><select class="select" id="tf-priority">
            ${['عالية','متوسطة','منخفضة'].map(p=>`<option ${(t?.priority||'متوسطة')===p?'selected':''}>${p}</option>`).join('')}
          </select></div></div>
      </div>
      <div class="form-group"><label class="form-label">الحالة</label>
        <div class="select-wrapper"><select class="select" id="tf-status">
          ${['قيد الانتظار','قيد التنفيذ','مكتملة'].map(s=>`<option ${(t?.status||'قيد الانتظار')===s?'selected':''}>${s}</option>`).join('')}
        </select></div></div>
      <button class="btn btn-primary w-full" onclick="saveTask(${id||'null'})">${t?'حفظ التغييرات':'إضافة'}</button>
    </div>`;
  openModal(t?'تعديل المهمة':'إضافة مهمة جديدة', html);
}

function saveTask(id) {
  const title = document.getElementById('tf-title').value.trim();
  const empId = document.getElementById('tf-emp').value;
  if (!title) { showToast('عنوان المهمة مطلوب','','destructive'); return; }
  if (!empId) { showToast('يجب تحديد موظف','','destructive'); return; }
  const data = {id:id||newId(),title,description:document.getElementById('tf-desc').value.trim(),
    employeeId:empId,dueDate:document.getElementById('tf-due').value,
    priority:document.getElementById('tf-priority').value,status:document.getElementById('tf-status').value};
  const tasks = getTasks();
  if(id){const i=tasks.findIndex(x=>x.id===id);if(i>=0)tasks[i]=data;}else tasks.push(data);
  setTasks(tasks); closeModal(); navigateTo('tasks');
  showToast(id?'تم تحديث المهمة':'تم إضافة المهمة');
}

function completeTask(id) {
  const tasks = getTasks();
  const i = tasks.findIndex(t=>t.id===id);
  if(i>=0){tasks[i].status='مكتملة'; setTasks(tasks); navigateTo('tasks'); showToast('تم تحديث الحالة');}
}

function deleteTask(id) {
  if(!confirm('هل تريد حذف هذه المهمة؟')) return;
  setTasks(getTasks().filter(t=>t.id!==id)); navigateTo('tasks');
  showToast('تم حذف المهمة','','destructive');
}

// ──────────────────────────────────────────
// TEAM
// ──────────────────────────────────────────
let newMemberCode = null;

function renderTeam() {
  const team = getEmployees();
  return `
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <div>
        <h1 class="font-bold" style="font-size:1.5rem">فريق العمل</h1>
        <p class="text-sm text-muted mt-1">${team.length} موظف مسجل</p>
      </div>
      <button class="btn btn-primary" onclick="openAddEmployeeModal()">
        <i data-lucide="plus" style="width:15px;height:15px"></i> إضافة موظف
      </button>
    </div>
    ${newMemberCode?`
    <div class="animate-scale-in flex items-center justify-between gap-4" style="padding:16px;background:rgba(34,197,94,0.1);border:1px solid rgba(34,197,94,0.3);border-radius:12px">
      <div>
        <p class="text-sm font-semibold text-success">✓ تم إنشاء الحساب بنجاح</p>
        <p class="text-xs text-muted mt-1">كود الدخول الخاص بالموظف:</p>
      </div>
      <div class="flex items-center gap-2">
        <code class="font-mono font-bold text-primary" style="font-size:1.2rem;padding:6px 12px;background:rgba(59,130,246,0.1);border:1px solid rgba(59,130,246,0.2);border-radius:8px;letter-spacing:0.1em">${newMemberCode}</code>
        <button class="btn btn-outline btn-sm" onclick="copyCode('${newMemberCode}')"><i data-lucide="copy" style="width:13px;height:13px"></i></button>
        <button class="btn btn-ghost btn-sm text-muted" onclick="dismissCode()">✕</button>
      </div>
    </div>`:''}
    ${team.length===0?`
    <div class="flex flex-col items-center justify-center" style="height:256px;color:var(--muted-foreground);background:var(--card);border:1px solid var(--border);border-radius:var(--radius)">
      <i data-lucide="users" style="width:48px;height:48px;opacity:0.2;margin-bottom:16px;display:block;margin-left:auto;margin-right:auto"></i>
      <p style="font-size:1.1rem">لا يوجد موظفون حتى الآن</p>
      <p class="text-sm mt-1">اضغط على "إضافة موظف" لإنشاء حساب موظف جديد</p>
    </div>`:`
    <div class="grid-3">
      ${team.map((m,i)=>`
        <div class="card overflow-hidden animate-fade-in stagger-${Math.min(i+1,4)}" style="transition:all 0.2s">
          <div class="card-content">
            <div class="flex items-start gap-3">
              <div class="avatar avatar-xl">${m.name.charAt(0)}</div>
              <div class="flex-1 min-w-0">
                <h3 class="font-semibold" style="font-size:1.05rem">${sanitize(m.name)}</h3>
                <p class="text-sm text-primary font-medium">${sanitize(m.jobTitle)}</p>
                ${m.code?`<div class="flex items-center gap-1 mt-1">
                  <code class="code-badge">${m.code}</code>
                  <button class="btn btn-ghost" style="padding:2px;width:20px;height:20px;color:var(--muted-foreground)" onclick="copyCode('${m.code}')">
                    <i data-lucide="copy" style="width:12px;height:12px"></i>
                  </button>
                </div>`:''}
                <div class="space-y-1 mt-2 text-xs text-muted">
                  <div class="flex items-center gap-1"><i data-lucide="building-2" style="width:11px;height:11px;flex-shrink:0"></i><span class="truncate">${sanitize(m.department)}</span></div>
                  <div class="flex items-center gap-1"><i data-lucide="mail" style="width:11px;height:11px;flex-shrink:0"></i><span class="truncate" dir="ltr">${sanitize(m.email)}</span></div>
                  <div class="flex items-center gap-1"><i data-lucide="phone" style="width:11px;height:11px;flex-shrink:0"></i><span dir="ltr">${sanitize(m.phone)}</span></div>
                  ${m.joinDate?`<div class="flex items-center gap-1"><i data-lucide="calendar" style="width:11px;height:11px;flex-shrink:0"></i><span>انضم: ${m.joinDate}</span></div>`:''}
                </div>
              </div>
            </div>
            <div style="margin-top:16px;padding-top:16px;border-top:1px solid var(--border);display:grid;grid-template-columns:repeat(3,1fr);gap:6px">
              <button class="btn btn-outline btn-sm" style="flex-direction:column;height:auto;padding:8px;font-size:11px;gap:4px" onclick="navigateTo('employee-profile',${m.id})">
                <i data-lucide="eye" style="width:14px;height:14px"></i> الملف
              </button>
              <button class="btn btn-outline btn-sm" style="flex-direction:column;height:auto;padding:8px;font-size:11px;gap:4px;color:var(--primary)" onclick="navigateTo('messages');setTimeout(()=>openChatWith(${m.id}),100)">
                <i data-lucide="message-circle" style="width:14px;height:14px"></i> مراسلة
              </button>
              <button class="btn btn-outline btn-sm" style="flex-direction:column;height:auto;padding:8px;font-size:11px;gap:4px;color:var(--primary)" onclick="openEditEmployeeModal(${m.id})">
                <i data-lucide="pencil" style="width:14px;height:14px"></i> تعديل
              </button>
              <button class="btn btn-outline btn-sm" style="flex-direction:column;height:auto;padding:8px;font-size:11px;gap:4px;color:var(--success)" onclick="navigateTo('employee-profile',${m.id});setTimeout(()=>switchEmpTab('salary'),150)">
                <i data-lucide="banknote" style="width:14px;height:14px"></i> الراتب
              </button>
              <button class="btn btn-outline btn-sm" style="flex-direction:column;height:auto;padding:8px;font-size:11px;gap:4px;color:var(--warning)" onclick="navigateTo('employee-profile',${m.id});setTimeout(()=>switchEmpTab('tasks'),150)">
                <i data-lucide="clipboard-list" style="width:14px;height:14px"></i> مهام
              </button>
              <button class="btn btn-outline btn-sm" style="flex-direction:column;height:auto;padding:8px;font-size:11px;gap:4px" onclick="navigateTo('employee-profile',${m.id});setTimeout(()=>switchEmpTab('files'),150)">
                <i data-lucide="file-up" style="width:14px;height:14px"></i> الملفات
              </button>
            </div>
            <button class="btn btn-ghost w-full mt-2" style="font-size:12px;color:var(--destructive)" onclick="deleteEmployee(${m.id})">
              <i data-lucide="trash-2" style="width:13px;height:13px"></i> حذف الموظف
            </button>
          </div>
        </div>`).join('')}
    </div>`}
  </div>`;
}

function dismissCode() { newMemberCode=null; navigateTo('team'); }

function copyCode(code) {
  navigator.clipboard.writeText(code).then(()=>showToast('تم نسخ الكود', code));
}

function openAddEmployeeModal() {
  const html = `
    <div class="space-y-4">
      <div class="form-group"><label class="form-label">الاسم الكامل</label><input class="input" id="ef-name" /></div>
      <div class="grid-2">
        <div class="form-group"><label class="form-label">المسمى الوظيفي</label><input class="input" id="ef-title" /></div>
        <div class="form-group"><label class="form-label">القسم</label><input class="input" id="ef-dept" /></div>
      </div>
      <div class="form-group"><label class="form-label">البريد الإلكتروني</label><input class="input" type="email" dir="ltr" id="ef-email" /></div>
      <div class="grid-2">
        <div class="form-group"><label class="form-label">رقم الهاتف</label><input class="input" dir="ltr" id="ef-phone" /></div>
        <div class="form-group"><label class="form-label">تاريخ الانضمام</label><input class="input" type="date" id="ef-join" value="${todayStr()}" /></div>
      </div>
      <div class="form-group"><label class="form-label">كلمة مرور الموظف</label><input class="input" type="password" dir="ltr" id="ef-pass" placeholder="للدخول على النظام" /></div>
      <div style="padding:12px;background:rgba(59,130,246,0.05);border:1px solid rgba(59,130,246,0.2);border-radius:8px;font-size:13px;color:var(--muted-foreground)">
        <span class="font-mono font-semibold text-primary">LT-XXXX</span> سيتم توليد كود تلقائي عند الحفظ
      </div>
      <button class="btn btn-primary w-full" onclick="saveEmployee(null)">إنشاء حساب الموظف</button>
    </div>`;
  openModal('إضافة موظف جديد', html);
}

function openEditEmployeeModal(id) {
  const m = getEmployees().find(e=>e.id===id);
  if(!m) return;
  const html = `
    <div class="space-y-4">
      <div class="form-group"><label class="form-label">الاسم الكامل</label><input class="input" id="ef-name" value="${sanitize(m.name)}" /></div>
      <div class="form-group"><label class="form-label">كود الموظف</label><input class="input" dir="ltr" id="ef-code" value="${sanitize(m.code||'')}" /></div>
      <div class="grid-2">
        <div class="form-group"><label class="form-label">المسمى الوظيفي</label><input class="input" id="ef-title" value="${sanitize(m.jobTitle)}" /></div>
        <div class="form-group"><label class="form-label">القسم</label><input class="input" id="ef-dept" value="${sanitize(m.department)}" /></div>
      </div>
      <div class="form-group"><label class="form-label">البريد الإلكتروني</label><input class="input" type="email" dir="ltr" id="ef-email" value="${sanitize(m.email)}" /></div>
      <div class="grid-2">
        <div class="form-group"><label class="form-label">رقم الهاتف</label><input class="input" dir="ltr" id="ef-phone" value="${sanitize(m.phone)}" /></div>
        <div class="form-group"><label class="form-label">تاريخ الانضمام</label><input class="input" type="date" id="ef-join" value="${m.joinDate||''}" /></div>
      </div>
      <div class="form-group"><label class="form-label">كلمة مرور جديدة (اتركها فارغة للإبقاء على القديمة)</label>
        <input class="input" type="password" dir="ltr" id="ef-pass" placeholder="••••" /></div>
      <button class="btn btn-primary w-full" onclick="saveEmployee(${id})">حفظ التغييرات</button>
    </div>`;
  openModal('تعديل بيانات الموظف — '+m.name, html, '540px');
}

function saveEmployee(id) {
  const name = document.getElementById('ef-name')?.value.trim();
  const jobTitle = document.getElementById('ef-title')?.value.trim();
  const department = document.getElementById('ef-dept')?.value.trim();
  const email = document.getElementById('ef-email')?.value.trim();
  const phone = document.getElementById('ef-phone')?.value.trim();
  const pass = document.getElementById('ef-pass')?.value.trim();
  const joinDate = document.getElementById('ef-join')?.value;
  if(!name||!jobTitle||!department||!email||!phone){showToast('يرجى ملء جميع الحقول المطلوبة','','destructive');return;}
  const employees = getEmployees();
  if(id) {
    const idx = employees.findIndex(e=>e.id===id);
    if(idx<0) return;
    employees[idx].name=name; employees[idx].jobTitle=jobTitle; employees[idx].department=department;
    employees[idx].email=email; employees[idx].phone=phone; employees[idx].joinDate=joinDate;
    const code = document.getElementById('ef-code')?.value.trim();
    if(code) employees[idx].code=code;
    if(pass) employees[idx].password=pass;
    setEmployees(employees); closeModal(); navigateTo('team');
    showToast('تم تحديث بيانات الموظف');
  } else {
    if(!pass){showToast('كلمة المرور مطلوبة','','destructive');return;}
    const code = generateCode(employees);
    const emp = {id:newId(),name,jobTitle,department,email,phone,joinDate,code,password:pass};
    employees.push(emp); setEmployees(employees);
    newMemberCode=code; closeModal(); navigateTo('team');
    showToast(`تم إنشاء حساب — كود: ${code}`, `موظف: ${name}`);
  }
}

function deleteEmployee(id) {
  if(!confirm('هل تريد حذف هذا الموظف؟')) return;
  setEmployees(getEmployees().filter(e=>e.id!==id)); navigateTo('team');
  showToast('تم حذف الموظف','','destructive');
}

// ──────────────────────────────────────────
// CLIENTS
// ──────────────────────────────────────────
function renderClients() {
  const clients = getClients();
  const totalRevenue = clients.reduce((s,c)=>s+(c.totalAmount||0),0);
  const totalPaid = clients.reduce((s,c)=>s+(c.paidAmount||0),0);
  const totalRemaining = totalRevenue - totalPaid;
  return `
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <div>
        <h1 class="font-bold flex items-center gap-2" style="font-size:1.5rem">
          <i data-lucide="users" style="width:24px;height:24px;color:var(--primary)"></i> العملاء
        </h1>
        <p class="text-sm text-muted mt-1">${clients.length} عميل مسجل</p>
      </div>
      <button class="btn btn-primary" onclick="openClientModal()">
        <i data-lucide="plus" style="width:15px;height:15px"></i> إضافة عميل
      </button>
    </div>
    ${clients.length>0?`
    <div class="grid-3">
      ${[
        {label:'إجمالي العقود',val:totalRevenue,cls:'text-primary',bg:'bg-primary-10',icon:'trending-up'},
        {label:'إجمالي المدفوع',val:totalPaid,cls:'text-success',bg:'bg-success-10',icon:'banknote'},
        {label:'المتبقي للتحصيل',val:totalRemaining,cls:'text-warning',bg:'bg-warning-10',icon:'alert-circle'},
      ].map(s=>`<div class="card p-4 animate-fade-in">
        <div class="flex items-center gap-3">
          <div class="p-2 rounded-lg ${s.bg}"><i data-lucide="${s.icon}" style="width:18px;height:18px;color:var(--${s.bg.includes('primary')?'primary':s.bg.includes('success')?'success':'warning'})"></i></div>
          <div><p class="${s.cls} font-bold" style="font-size:1.1rem">${s.val.toLocaleString()} ج.م</p><p class="text-xs text-muted">${s.label}</p></div>
        </div>
      </div>`).join('')}
    </div>`:''}
    <div class="card overflow-hidden animate-fade-in">
      <div class="table-wrapper">
        <table>
          <thead><tr><th>العميل</th><th>الشركة</th><th>التواصل</th><th>إجمالي العقد</th><th>المدفوع</th><th>المتبقي</th><th>الحالة</th><th></th></tr></thead>
          <tbody>
            ${clients.length===0?`<tr><td colspan="8" style="text-align:center;padding:40px;color:var(--muted-foreground)">لا يوجد عملاء</td></tr>`
            :clients.map(c=>{
              const rem=(c.totalAmount||0)-(c.paidAmount||0);
              const pct=c.totalAmount?Math.round((c.paidAmount/c.totalAmount)*100):0;
              return `<tr class="animate-fade-in">
                <td><p class="font-semibold">${sanitize(c.name)}</p>${c.notes?`<p class="text-xs text-muted truncate" style="max-width:120px">${sanitize(c.notes)}</p>`:''}</td>
                <td><div class="flex items-center gap-1 text-sm text-muted"><i data-lucide="building-2" style="width:12px;height:12px"></i>${sanitize(c.company||'—')}</div></td>
                <td><div class="space-y-1 text-xs text-muted">${c.email?`<div dir="ltr">${sanitize(c.email)}</div>`:''}${c.phone?`<div dir="ltr">${sanitize(c.phone)}</div>`:''}</div></td>
                <td class="font-medium">${(c.totalAmount||0).toLocaleString()} ج.م</td>
                <td>
                  <p class="text-sm font-medium text-success">${(c.paidAmount||0).toLocaleString()} ج.م</p>
                  ${c.totalAmount>0?`<div style="display:flex;align-items:center;gap:6px;margin-top:4px">
                    <div style="width:64px">${progressBar(pct,'success')}</div>
                    <span class="text-xs text-muted">${pct}%</span>
                  </div>`:''}
                </td>
                <td><span class="font-semibold text-sm ${rem>0?'text-warning':'text-success'}">${rem.toLocaleString()} ج.م</span></td>
                <td><span class="badge ${statusBadgeClass(c.status)}">${c.status}</span></td>
                <td>
                  <div style="display:flex;gap:4px">
                    <button class="btn btn-ghost btn-icon-sm" style="color:var(--primary)" onclick="openClientModal(${c.id})"><i data-lucide="pencil" style="width:13px;height:13px"></i></button>
                    <button class="btn btn-ghost btn-icon-sm" style="color:var(--destructive)" onclick="deleteClient(${c.id})"><i data-lucide="trash-2" style="width:13px;height:13px"></i></button>
                  </div>
                </td>
              </tr>`;}).join('')}
          </tbody>
        </table>
      </div>
    </div>
  </div>`;
}

function openClientModal(id) {
  const c = id?getClients().find(x=>x.id===id):null;
  const html = `<div class="space-y-4">
    <div class="grid-2">
      <div class="form-group"><label class="form-label">اسم العميل</label><input class="input" id="cf-name" value="${sanitize(c?.name||'')}" /></div>
      <div class="form-group"><label class="form-label">الشركة</label><input class="input" id="cf-company" value="${sanitize(c?.company||'')}" /></div>
    </div>
    <div class="form-group"><label class="form-label">البريد الإلكتروني</label><input class="input" type="email" dir="ltr" id="cf-email" value="${sanitize(c?.email||'')}" /></div>
    <div class="grid-2">
      <div class="form-group"><label class="form-label">الهاتف</label><input class="input" dir="ltr" id="cf-phone" value="${sanitize(c?.phone||'')}" /></div>
      <div class="form-group"><label class="form-label">الحالة</label>
        <div class="select-wrapper"><select class="select" id="cf-status">
          ${['نشط','محتمل','غير نشط'].map(s=>`<option ${(c?.status||'نشط')===s?'selected':''}>${s}</option>`).join('')}
        </select></div></div>
    </div>
    <div class="grid-2">
      <div class="form-group"><label class="form-label">إجمالي العقد (ج.م)</label><input class="input" type="number" min="0" dir="ltr" id="cf-total" value="${c?.totalAmount||0}" /></div>
      <div class="form-group"><label class="form-label">المبلغ المدفوع (ج.م)</label><input class="input" type="number" min="0" dir="ltr" id="cf-paid" value="${c?.paidAmount||0}" /></div>
    </div>
    <div class="form-group"><label class="form-label">ملاحظات</label><input class="input" id="cf-notes" value="${sanitize(c?.notes||'')}" /></div>
    <button class="btn btn-primary w-full" onclick="saveClient(${id||'null'})">${c?'حفظ التغييرات':'إضافة'}</button>
  </div>`;
  openModal(c?'تعديل بيانات العميل':'إضافة عميل جديد', html, '540px');
}

function saveClient(id) {
  const name = document.getElementById('cf-name').value.trim();
  if(!name){showToast('اسم العميل مطلوب','','destructive');return;}
  const data={id:id||newId(),name,company:document.getElementById('cf-company').value.trim(),
    email:document.getElementById('cf-email').value.trim(),phone:document.getElementById('cf-phone').value.trim(),
    status:document.getElementById('cf-status').value,notes:document.getElementById('cf-notes').value.trim(),
    totalAmount:parseFloat(document.getElementById('cf-total').value)||0,
    paidAmount:parseFloat(document.getElementById('cf-paid').value)||0};
  const clients=getClients();
  if(id){const i=clients.findIndex(x=>x.id===id);if(i>=0)clients[i]=data;}else clients.push(data);
  setClients(clients);closeModal();navigateTo('clients');
  showToast(id?'تم تحديث بيانات العميل':'تم إضافة العميل');
}

function deleteClient(id) {
  if(!confirm('هل تريد حذف هذا العميل؟'))return;
  setClients(getClients().filter(c=>c.id!==id));navigateTo('clients');
  showToast('تم حذف العميل','','destructive');
}

// ──────────────────────────────────────────
// ATTENDANCE
// ──────────────────────────────────────────
function renderAttendance() {
  const records = getAttendance().sort((a,b)=>b.date.localeCompare(a.date)||b.time.localeCompare(a.time));
  const employees = getEmployees();
  const today = todayStr();
  const todayRecords = records.filter(r=>r.date===today);
  const presentToday = todayRecords.filter(r=>r.status==='حاضر'||!r.status).length;
  const absentEst = Math.max(0,employees.length-todayRecords.length);

  return `
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <div>
        <h1 class="font-bold flex items-center gap-2" style="font-size:1.5rem">
          <i data-lucide="clipboard-check" style="width:24px;height:24px;color:var(--primary)"></i> الحضور والانصراف
        </h1>
        <p class="text-sm text-muted mt-1">سجلات الحضور اليومية</p>
      </div>
      <button class="btn btn-outline" onclick="openManualAttendanceModal()">
        <i data-lucide="plus" style="width:15px;height:15px"></i> تسجيل يدوي
      </button>
    </div>
    <div class="grid-3">
      ${[
        {label:'إجمالي الموظفين',val:employees.length,icon:'users',cls:'text-primary',bg:'bg-primary-10'},
        {label:'حاضرون اليوم',val:presentToday,icon:'user-check',cls:'text-success',bg:'bg-success-10'},
        {label:'غائبون اليوم (تقديري)',val:absentEst,icon:'clipboard-check',cls:'text-destructive',bg:'bg-destructive-10'},
      ].map(s=>`<div class="card p-4 animate-fade-in">
        <div class="flex items-center gap-3">
          <div class="p-2 rounded-lg ${s.bg}"><i data-lucide="${s.icon}" style="width:18px;height:18px"></i></div>
          <div><p class="${s.cls} font-bold" style="font-size:1.3rem">${s.val}</p><p class="text-xs text-muted">${s.label}</p></div>
        </div>
      </div>`).join('')}
    </div>
    ${todayRecords.length>0?`
    <div class="card p-4 animate-fade-in" style="background:rgba(34,197,94,0.05);border-color:rgba(34,197,94,0.2)">
      <p class="text-sm font-semibold text-success mb-3 flex items-center gap-2">
        <i data-lucide="user-check" style="width:15px;height:15px"></i> سجلات اليوم (${todayRecords.length})
      </p>
      <div class="flex flex-wrap gap-2">
        ${todayRecords.map(r=>`<div class="flex items-center gap-1 rounded-full px-3 py-1 border badge ${statusBadgeClass(r.status||'حاضر')}">
          <div class="avatar" style="width:20px;height:20px;font-size:9px">${r.employeeName.charAt(0)}</div>
          <span>${sanitize(r.employeeName)}</span>
          <span style="opacity:0.6">${r.status||'حاضر'}</span>
        </div>`).join('')}
      </div>
    </div>`:''}
    <div class="flex gap-3">
      <div class="relative flex-1">
        <i data-lucide="search" style="position:absolute;right:12px;top:50%;transform:translateY(-50%);width:14px;height:14px;color:var(--muted-foreground)"></i>
        <input class="input" id="att-search" placeholder="بحث بالاسم أو القسم..." style="padding-right:36px" oninput="filterAttendance()" />
      </div>
      <input class="input" type="date" id="att-date-filter" style="width:176px" onchange="filterAttendance()" />
      <button class="btn btn-outline btn-sm" onclick="clearAttDateFilter()">مسح</button>
    </div>
    <div class="card overflow-hidden animate-fade-in">
      <div class="table-wrapper">
        <table>
          <thead><tr><th>الموظف</th><th>القسم</th><th>التاريخ</th><th>الوقت</th><th>الحالة</th><th></th></tr></thead>
          <tbody id="att-tbody">
            ${renderAttRows(records)}
          </tbody>
        </table>
      </div>
    </div>
  </div>`;
}

function renderAttRows(records) {
  if(records.length===0) return `<tr><td colspan="6" style="text-align:center;color:var(--muted-foreground);padding:32px">لا توجد سجلات</td></tr>`;
  return records.map(r=>`
    <tr>
      <td><div class="flex items-center gap-2">
        <div class="avatar avatar-sm">${r.employeeName.charAt(0)}</div>
        <div><p class="text-sm font-medium">${sanitize(r.employeeName)}</p><p class="text-xs text-muted">${sanitize(r.jobTitle||'')}</p></div>
      </div></td>
      <td class="text-sm">${sanitize(r.department||'')}</td>
      <td class="text-sm">${r.dateFormatted||r.date}</td>
      <td class="text-sm font-mono">${r.timeFormatted||r.time}</td>
      <td><span class="badge ${statusBadgeClass(r.status||'حاضر')}">${r.status||'حاضر'}</span></td>
      <td><button class="btn btn-ghost btn-icon-sm" style="color:var(--destructive)" onclick="deleteAttRecord(${r.id})"><i data-lucide="trash-2" style="width:13px;height:13px"></i></button></td>
    </tr>`).join('');
}

function filterAttendance() {
  const search = document.getElementById('att-search')?.value||'';
  const date = document.getElementById('att-date-filter')?.value||'';
  const records = getAttendance()
    .filter(r=>{
      const ms=r.employeeName.includes(search)||(r.department||'').includes(search)||(r.jobTitle||'').includes(search);
      const md=date?r.date===date:true; return ms&&md;
    })
    .sort((a,b)=>b.date.localeCompare(a.date)||b.time.localeCompare(a.time));
  const tbody = document.getElementById('att-tbody');
  if(tbody){tbody.innerHTML=renderAttRows(records);lucide.createIcons();}
}

function clearAttDateFilter() {
  const el=document.getElementById('att-date-filter'); if(el)el.value=''; filterAttendance();
}

function openManualAttendanceModal() {
  const employees=getEmployees();
  const html=`<div class="space-y-4">
    <div class="form-group"><label class="form-label">الموظف</label>
      <div class="select-wrapper"><select class="select" id="ma-emp"><option value="">اختر موظفاً</option>
        ${employees.map(e=>`<option value="${e.id}">${sanitize(e.name)}</option>`).join('')}
      </select></div></div>
    <div class="form-group"><label class="form-label">التاريخ</label><input class="input" type="date" id="ma-date" value="${todayStr()}" /></div>
    <div class="form-group"><label class="form-label">الحالة</label>
      <div class="grid-2">
        ${['حاضر','غائب','إجازة','مأذون'].map(s=>`
          <button type="button" class="ma-status-btn" data-status="${s}" onclick="selectMAStatus('${s}')"
            style="height:40px;border-radius:8px;border:2px solid var(--border);background:var(--background);font-size:13px;font-weight:600;transition:all 0.15s;cursor:pointer">
            ${s}
          </button>`).join('')}
      </div></div>
    <input type="hidden" id="ma-status-val" value="حاضر" />
    <button class="btn btn-primary w-full" onclick="saveManualAttendance()">تسجيل</button>
  </div>`;
  openModal('تسجيل حضور يدوي', html, '360px');
  setTimeout(()=>{ selectMAStatus('حاضر'); lucide.createIcons(); },50);
}

function selectMAStatus(s) {
  document.querySelectorAll('.ma-status-btn').forEach(b=>{ b.style.borderColor='var(--border)'; b.style.background='var(--background)'; });
  const btn=document.querySelector(`.ma-status-btn[data-status="${s}"]`);
  if(btn){ btn.style.borderColor='var(--primary)'; btn.style.background='rgba(59,130,246,0.1)'; btn.style.color='var(--primary)'; }
  const inp=document.getElementById('ma-status-val'); if(inp) inp.value=s;
}

function saveManualAttendance() {
  const empId=document.getElementById('ma-emp').value;
  const date=document.getElementById('ma-date').value;
  const status=document.getElementById('ma-status-val').value;
  if(!empId){showToast('اختر موظفاً','','destructive');return;}
  const emp=getEmployees().find(e=>String(e.id)===String(empId));
  if(!emp)return;
  const dateObj=new Date(date);
  const record={id:newId(),employeeId:String(emp.id),employeeName:emp.name,jobTitle:emp.jobTitle,
    department:emp.department,date,
    dateFormatted:dateObj.toLocaleDateString('ar-SA',{weekday:'long',year:'numeric',month:'long',day:'numeric'}),
    time:nowTime(),timeFormatted:nowTimeAr(),status};
  const att=getAttendance(); att.push(record); setAttendance(att);
  closeModal();navigateTo('attendance');showToast('تم تسجيل الحضور');
}

function deleteAttRecord(id) {
  setAttendance(getAttendance().filter(r=>r.id!==id));navigateTo('attendance');
  showToast('تم حذف السجل','','destructive');
}

// ──────────────────────────────────────────
// PAYROLL
// ──────────────────────────────────────────
let payrollChart = null;

function renderPayroll() {
  const salaries=getSalaries();const employees=getEmployees();
  const paidCount=salaries.filter(s=>s.status==='مدفوع').length;
  const pendingCount=salaries.filter(s=>s.status!=='مدفوع').length;
  const totalNet=salaries.reduce((sum,s)=>sum+s.net,0);
  const getEmpName=id=>employees.find(e=>String(e.id)===String(id))?.name||id;

  return `
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <div>
        <h1 class="font-bold flex items-center gap-2" style="font-size:1.5rem">
          <i data-lucide="banknote" style="width:24px;height:24px;color:var(--primary)"></i> الرواتب والمصروفات
        </h1>
        <p class="text-sm text-muted mt-1">إجمالي الصافي: <strong class="text-primary">${totalNet.toLocaleString()} ج.م</strong></p>
      </div>
      <button class="btn btn-primary" onclick="openSalaryModal()">
        <i data-lucide="plus" style="width:15px;height:15px"></i> إضافة راتب
      </button>
    </div>
    <div style="display:grid;grid-template-columns:1fr 3fr;gap:24px">
      <div class="card animate-fade-in">
        <div class="card-header"><h3 class="card-title">توزيع الرواتب</h3></div>
        <div class="card-content" style="height:192px"><canvas id="payroll-chart"></canvas></div>
        <div style="display:flex;justify-content:center;gap:16px;padding:0 16px 16px;font-size:12px">
          <span style="display:flex;align-items:center;gap:4px"><span style="width:8px;height:8px;background:var(--success);border-radius:50%;display:inline-block"></span>مدفوع (${paidCount})</span>
          <span style="display:flex;align-items:center;gap:4px"><span style="width:8px;height:8px;background:var(--primary);border-radius:50%;display:inline-block"></span>قيد المراجعة (${pendingCount})</span>
        </div>
      </div>
      <div class="card overflow-hidden animate-fade-in">
        <div class="table-wrapper">
          <table>
            <thead><tr><th>الموظف</th><th>الشهر</th><th>الأساسي</th><th>البدلات</th><th>الخصومات</th><th>الصافي</th><th>الحالة</th><th></th></tr></thead>
            <tbody>
              ${salaries.length===0?`<tr><td colspan="8" style="text-align:center;padding:40px;color:var(--muted-foreground)">لا توجد سجلات رواتب</td></tr>`
              :salaries.map(s=>`<tr class="animate-fade-in">
                <td class="font-medium">${sanitize(getEmpName(s.employeeId))}</td>
                <td dir="ltr" style="text-align:left">${s.month}</td>
                <td dir="ltr" style="text-align:left">${s.basic.toLocaleString()}</td>
                <td dir="ltr" style="text-align:left;color:var(--success)">+${s.allowances.toLocaleString()}</td>
                <td dir="ltr" style="text-align:left;color:var(--destructive)">-${s.deductions.toLocaleString()}</td>
                <td dir="ltr" style="text-align:left;font-weight:700;color:var(--primary)">${s.net.toLocaleString()} ج.م</td>
                <td><span class="badge ${s.status==='مدفوع'?'badge-success':'badge-warning'}">${s.status}</span></td>
                <td><div style="display:flex;gap:4px;align-items:center">
                  ${s.status!=='مدفوع'?`<button class="btn btn-ghost btn-sm" style="color:var(--success);font-size:11px" onclick="updateSalaryStatus(${s.id},'مدفوع')">
                    <i data-lucide="check-circle-2" style="width:12px;height:12px"></i> دفع</button>`
                  :`<button class="btn btn-ghost btn-sm text-muted" style="font-size:11px" onclick="updateSalaryStatus(${s.id},'قيد المراجعة')">إلغاء</button>`}
                  <button class="btn btn-ghost btn-icon-sm" style="color:var(--destructive)" onclick="deleteSalary(${s.id})"><i data-lucide="trash-2" style="width:13px;height:13px"></i></button>
                </div></td>
              </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>`;
}

function initPayrollChart() {
  const ctx=document.getElementById('payroll-chart'); if(!ctx)return;
  if(payrollChart){payrollChart.destroy();payrollChart=null;}
  const sal=getSalaries();
  const paid=sal.filter(s=>s.status==='مدفوع').length||1;
  const pending=sal.filter(s=>s.status!=='مدفوع').length||1;
  payrollChart=new Chart(ctx,{type:'doughnut',data:{labels:['مدفوع','قيد المراجعة'],
    datasets:[{data:[paid,pending],backgroundColor:['hsl(142,71%,45%)','hsl(221,83%,53%)'],borderWidth:0}]},
    options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}}}});
}

function openSalaryModal(empId) {
  const employees=getEmployees();
  const now=new Date().toISOString().slice(0,7);
  const html=`<div class="space-y-4">
    <div class="form-group"><label class="form-label">الموظف</label>
      <div class="select-wrapper"><select class="select" id="sf-emp">
        <option value="">اختر موظفاً</option>
        ${employees.map(e=>`<option value="${e.id}" ${String(empId)===String(e.id)?'selected':''}>${sanitize(e.name)}</option>`).join('')}
      </select></div></div>
    <div class="form-group"><label class="form-label">الشهر</label><input class="input" type="month" id="sf-month" value="${now}" /></div>
    <div class="grid-3">
      <div class="form-group"><label class="form-label">الأساسي</label><input class="input" type="number" dir="ltr" id="sf-basic" value="0" oninput="calcNetSalary()" /></div>
      <div class="form-group"><label class="form-label">البدلات</label><input class="input" type="number" dir="ltr" id="sf-allow" value="0" oninput="calcNetSalary()" /></div>
      <div class="form-group"><label class="form-label">الخصومات</label><input class="input" type="number" dir="ltr" id="sf-deduct" value="0" oninput="calcNetSalary()" /></div>
    </div>
    <div class="form-group"><label class="form-label">الحالة</label>
      <div class="select-wrapper"><select class="select" id="sf-status"><option>قيد المراجعة</option><option>مدفوع</option></select></div></div>
    <div style="padding:12px;background:rgba(59,130,246,0.05);border:1px solid rgba(59,130,246,0.2);border-radius:8px;font-size:13px">
      صافي الراتب: <strong class="text-primary" id="sf-net-display">0 ج.م</strong>
    </div>
    <button class="btn btn-primary w-full" onclick="saveSalary()">حفظ</button>
  </div>`;
  openModal('تسجيل راتب جديد', html);
}

function calcNetSalary() {
  const b=parseFloat(document.getElementById('sf-basic')?.value)||0;
  const a=parseFloat(document.getElementById('sf-allow')?.value)||0;
  const d=parseFloat(document.getElementById('sf-deduct')?.value)||0;
  const el=document.getElementById('sf-net-display');
  if(el)el.textContent=(b+a-d).toLocaleString()+' ج.م';
}

function saveSalary() {
  const empId=document.getElementById('sf-emp').value;
  const month=document.getElementById('sf-month').value;
  if(!empId){showToast('الموظف مطلوب','','destructive');return;}
  if(!month){showToast('الشهر مطلوب','','destructive');return;}
  const basic=parseFloat(document.getElementById('sf-basic').value)||0;
  const allowances=parseFloat(document.getElementById('sf-allow').value)||0;
  const deductions=parseFloat(document.getElementById('sf-deduct').value)||0;
  const net=basic+allowances-deductions;
  const status=document.getElementById('sf-status').value;
  const rec={id:newId(),employeeId:empId,month,basic,allowances,deductions,net,status};
  const salaries=getSalaries();salaries.push(rec);setSalaries(salaries);
  closeModal();navigateTo('payroll');showToast('تم حفظ الراتب');
}

function updateSalaryStatus(id,status) {
  const s=getSalaries();const i=s.findIndex(x=>x.id===id);
  if(i>=0){s[i].status=status;setSalaries(s);navigateTo('payroll');showToast('تم تحديث حالة الراتب');}
}

function deleteSalary(id) {
  if(!confirm('هل تريد حذف هذا السجل؟'))return;
  setSalaries(getSalaries().filter(s=>s.id!==id));navigateTo('payroll');
  showToast('تم الحذف','','destructive');
}

// ──────────────────────────────────────────
// MESSAGES
// ──────────────────────────────────────────
let selectedChatEmpId = null;
let chatInterval = null;

function renderMessages() {
  const employees=getEmployees();
  return `
  <div style="height:calc(100vh - 8rem);display:flex;gap:16px" class="animate-fade-in">
    <div class="card" style="width:288px;display:flex;flex-direction:column;overflow:hidden;flex-shrink:0">
      <div style="padding:16px;border-bottom:1px solid var(--border);background:rgba(0,0,0,0.02)">
        <p class="font-semibold text-sm flex items-center gap-2 mb-8">
          <i data-lucide="users" style="width:15px;height:15px;color:var(--primary)"></i>
          المحادثات (${employees.length})
        </p>
        <input class="input" style="height:32px;font-size:13px" placeholder="بحث عن موظف..." id="msg-search" oninput="filterMessagesList()" />
      </div>
      <div style="flex:1;overflow-y:auto" id="msg-emp-list">
        ${renderEmployeesList(employees, selectedChatEmpId)}
      </div>
    </div>
    <div style="flex:1;min-width:0;display:flex;flex-direction:column" id="chat-panel">
      ${selectedChatEmpId?renderChatPanel(selectedChatEmpId):`
      <div class="card flex-1" style="display:flex;align-items:center;justify-content:center;color:var(--muted-foreground)">
        <div style="text-align:center">
          <i data-lucide="message-circle" style="width:56px;height:56px;opacity:0.2;margin:0 auto 12px;display:block"></i>
          <p class="font-medium">اختر موظفاً من القائمة لبدء المحادثة</p>
          <p class="text-xs mt-1">يمكنك إرسال نصوص وصور وروابط</p>
        </div>
      </div>`}
    </div>
  </div>`;
}

function renderEmployeesList(employees, activeId) {
  if(employees.length===0) return `<p class="text-center text-muted text-sm" style="padding:32px 0">لا يوجد نتائج</p>`;
  return `<div style="padding:8px">` + employees.map(emp=>`
    <button onclick="openChatWith(${emp.id})" style="width:100%;text-align:right;display:flex;align-items:center;gap:12px;padding:12px;border-radius:8px;border:${String(activeId)===String(emp.id)?'1px solid rgba(59,130,246,0.3)':'1px solid transparent'};background:${String(activeId)===String(emp.id)?'rgba(59,130,246,0.08)':'transparent'};cursor:pointer;transition:background 0.15s">
      <div class="avatar avatar-md">${emp.name.charAt(0)}</div>
      <div style="flex:1;min-width:0;text-align:right">
        <p class="font-medium text-sm truncate">${sanitize(emp.name)}</p>
        <p class="text-xs text-muted truncate">${sanitize(emp.department)}</p>
      </div>
    </button>`).join('') + `</div>`;
}

function filterMessagesList() {
  const s=document.getElementById('msg-search')?.value||'';
  const employees=getEmployees().filter(e=>e.name.includes(s)||e.department.includes(s)||e.jobTitle.includes(s));
  const el=document.getElementById('msg-emp-list');
  if(el){el.innerHTML=renderEmployeesList(employees,selectedChatEmpId);lucide.createIcons();}
}

function openChatWith(empId) {
  selectedChatEmpId=String(empId);
  if(chatInterval){clearInterval(chatInterval);chatInterval=null;}
  const panel=document.getElementById('chat-panel');
  if(panel){panel.innerHTML=renderChatPanel(empId);lucide.createIcons();}
  const empList=document.getElementById('msg-emp-list');
  if(empList){empList.querySelectorAll('button').forEach(b=>{const id=b.getAttribute('onclick')?.match(/\d+/)?.[0];
    b.style.background=id===String(empId)?'rgba(59,130,246,0.08)':'transparent';
    b.style.borderColor=id===String(empId)?'rgba(59,130,246,0.3)':'transparent';});}
  chatInterval=setInterval(()=>{
    const msgList=document.getElementById('chat-messages');
    if(!msgList){clearInterval(chatInterval);return;}
    msgList.innerHTML=renderChatMessages(empId);
    msgList.scrollTop=msgList.scrollHeight;
    lucide.createIcons();
  },3000);
  setTimeout(()=>{const m=document.getElementById('chat-messages');if(m)m.scrollTop=m.scrollHeight;},100);
}

function renderChatPanel(empId) {
  const emp=getEmployees().find(e=>String(e.id)===String(empId));
  if(!emp) return '';
  return `<div class="card" style="display:flex;flex-direction:column;height:100%;overflow:hidden">
    <div style="padding:16px;border-bottom:1px solid var(--border);display:flex;align-items:center;gap:12px;flex-shrink:0">
      <div class="avatar avatar-md">${emp.name.charAt(0)}</div>
      <div style="flex:1">
        <p class="font-semibold text-sm">${sanitize(emp.name)}</p>
        <p class="text-xs text-muted">${sanitize(emp.jobTitle)} — ${sanitize(emp.department)}</p>
      </div>
      <button class="btn btn-ghost btn-icon" style="color:var(--muted-foreground)" onclick="clearChat('${empId}')" title="مسح المحادثة">
        <i data-lucide="trash-2" style="width:15px;height:15px"></i>
      </button>
    </div>
    <div id="chat-messages" style="flex:1;overflow-y:auto;padding:16px;display:flex;flex-direction:column;gap:12px">
      ${renderChatMessages(empId)}
    </div>
    <div style="padding:12px;border-top:1px solid var(--border);display:flex;gap:8px;flex-shrink:0">
      <input class="input flex-1" id="chat-input" placeholder="رسالة لـ ${sanitize(emp.name)}..."
        onkeydown="if(event.key==='Enter'&&!event.shiftKey){event.preventDefault();sendAdminMessage('${empId}');}" />
      <button class="btn btn-primary btn-icon" onclick="sendAdminMessage('${empId}')">
        <i data-lucide="send" style="width:15px;height:15px"></i>
      </button>
    </div>
  </div>`;
}

function renderChatMessages(empId) {
  const chats=getChats();
  const msgs=(chats[String(empId)]||[]);
  if(msgs.length===0) return `<p class="text-center text-muted text-sm" style="padding:32px 0">لا توجد رسائل بعد — ابدأ المحادثة</p>`;
  const emp=getEmployees().find(e=>String(e.id)===String(empId));
  return msgs.map(m=>{
    const isAdmin=m.isFromAdmin;
    return `<div style="display:flex;justify-content:${isAdmin?'flex-start':'flex-end'}">
      <div class="${isAdmin?'bubble bubble-admin':'bubble bubble-employee'}">
        <p style="font-size:10px;font-weight:600;opacity:0.7;margin-bottom:2px">${isAdmin?'الإدارة':sanitize(emp?.name||'')}</p>
        ${m.mediaType==='image'&&m.mediaUrl?`<img src="${m.mediaUrl}" alt="صورة" style="max-width:100%;max-height:200px;border-radius:8px;margin-bottom:4px" onerror="this.style.display='none'" />${m.message?`<p>${sanitize(m.message)}</p>`:''}`:
          m.mediaType==='link'&&m.mediaUrl?`<a href="${m.mediaUrl}" target="_blank" rel="noopener" style="display:flex;align-items:center;gap:6px;padding:8px;border-radius:8px;border:1px solid rgba(255,255,255,0.2);background:rgba(255,255,255,0.1)">
            🔗 <span style="font-size:12px">${sanitize(m.message||m.mediaUrl)}</span></a>`:
          `<p>${sanitize(m.message)}</p>`}
        <p class="bubble-time">${new Date(m.createdAt).toLocaleTimeString('ar-SA',{hour:'2-digit',minute:'2-digit'})}</p>
      </div>
    </div>`;
  }).join('');
}

function sendAdminMessage(empId) {
  const inp=document.getElementById('chat-input');
  if(!inp||!inp.value.trim())return;
  const msg={id:newId(),message:inp.value.trim(),isFromAdmin:true,createdAt:new Date().toISOString(),mediaType:'text'};
  const chats=getChats();
  if(!chats[String(empId)])chats[String(empId)]=[];
  chats[String(empId)].push(msg);setChats(chats);
  inp.value='';
  const msgList=document.getElementById('chat-messages');
  if(msgList){msgList.innerHTML=renderChatMessages(empId);msgList.scrollTop=msgList.scrollHeight;lucide.createIcons();}
}

function clearChat(empId) {
  if(!confirm('هل تريد مسح جميع رسائل هذه المحادثة؟'))return;
  const chats=getChats();chats[String(empId)]=[];setChats(chats);
  const msgList=document.getElementById('chat-messages');
  if(msgList){msgList.innerHTML=renderChatMessages(empId);}
  showToast('تم مسح المحادثة');
}

function initMessagesChat() {
  if(chatInterval){clearInterval(chatInterval);chatInterval=null;}
}

// ──────────────────────────────────────────
// NOTIFICATIONS
// ──────────────────────────────────────────
function renderNotifications() {
  const notifs=getNotifications();
  return `
  <div class="space-y-6 max-w-4xl mx-auto">
    <div class="flex items-center justify-between">
      <h1 class="font-bold" style="font-size:1.5rem">الإشعارات</h1>
      <button class="btn btn-outline btn-sm" onclick="markAllNotifRead()" ${!notifs.some(n=>!n.isRead)?'disabled':''}>
        <i data-lucide="check-check" style="width:13px;height:13px"></i> تحديد الكل كمقروء
      </button>
    </div>
    <div class="card">
      ${notifs.length===0?`<div style="display:flex;flex-direction:column;align-items:center;justify-content:center;padding:64px 0;color:var(--muted-foreground)">
        <i data-lucide="bell" style="width:48px;height:48px;opacity:0.2;margin-bottom:16px;display:block;margin-left:auto;margin-right:auto"></i>
        <p style="font-size:1.1rem">لا توجد إشعارات</p>
      </div>`:`<div>
        ${notifs.map(n=>`
          <div style="padding:24px;display:flex;gap:16px;border-bottom:1px solid var(--border);${!n.isRead?'background:rgba(59,130,246,0.04)':''}">
            <div style="width:8px;height:8px;border-radius:50%;flex-shrink:0;margin-top:4px;${!n.isRead?'background:var(--primary)':'background:transparent'}"></div>
            <div style="flex:1">
              <p class="text-sm font-medium">${sanitize(n.title)}</p>
              <p class="text-sm text-muted">${sanitize(n.message)}</p>
              <p class="text-xs text-muted" style="padding-top:8px">${n.time}</p>
            </div>
          </div>`).join('')}
      </div>`}
    </div>
  </div>`;
}

function markAllNotifRead() {
  setNotifications(getNotifications().map(n=>({...n,isRead:true})));
  navigateTo('notifications');
}

// ──────────────────────────────────────────
// ROBOTS
// ──────────────────────────────────────────
function renderRobots() {
  const robots=getRobots();
  return `
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <h1 class="font-bold flex items-center gap-2" style="font-size:1.5rem">
        <i data-lucide="bot" style="width:24px;height:24px;color:var(--primary)"></i> لوحة التحكم للروبوتات
      </h1>
      <button class="btn btn-primary" onclick="openRobotModal()">
        <i data-lucide="plus" style="width:15px;height:15px"></i> إضافة روبوت
      </button>
    </div>
    <div class="card overflow-hidden animate-fade-in">
      <div class="table-wrapper">
        <table>
          <thead><tr><th>اسم الروبوت</th><th>الكود</th><th>آخر تشغيل</th><th style="width:25%">التقدم</th><th>الحالة</th></tr></thead>
          <tbody>
            ${robots.length===0?`<tr><td colspan="5" style="text-align:center;padding:40px;color:var(--muted-foreground)">لا توجد روبوتات مسجلة</td></tr>`
            :robots.map(r=>`<tr>
              <td class="font-medium">${sanitize(r.name)}</td>
              <td dir="ltr" style="text-align:left;color:var(--muted-foreground)">${sanitize(r.code)}</td>
              <td dir="ltr" style="text-align:left">${sanitize(r.lastRun)}</td>
              <td>
                <div style="display:flex;align-items:center;gap:8px">
                  ${progressBar(r.progress)}
                  <span class="text-xs text-muted" style="width:32px">${r.progress}%</span>
                </div>
              </td>
              <td><span class="badge ${r.status==='نشط'?'badge-success':r.status==='قيد الإصلاح'?'badge-warning':'badge-destructive'}">${r.status}</span></td>
            </tr>`).join('')}
          </tbody>
        </table>
      </div>
    </div>
  </div>`;
}

function openRobotModal() {
  const html=`<div class="space-y-4">
    <div class="form-group"><label class="form-label">اسم الروبوت</label><input class="input" id="rf-name" /></div>
    <div class="form-group"><label class="form-label">الكود المعرف</label><input class="input" dir="ltr" id="rf-code" /></div>
    <div class="form-group"><label class="form-label">الحالة</label>
      <div class="select-wrapper"><select class="select" id="rf-status"><option>نشط</option><option>متوقف</option><option>قيد الإصلاح</option></select></div></div>
    <button class="btn btn-primary w-full" onclick="saveRobot()">حفظ الروبوت</button>
  </div>`;
  openModal('إضافة روبوت جديد', html);
}

function saveRobot() {
  const name=document.getElementById('rf-name').value.trim();
  const code=document.getElementById('rf-code').value.trim();
  if(!name||!code){showToast('الاسم والكود مطلوبان','','destructive');return;}
  const robots=getRobots();
  robots.unshift({id:newId(),name,code,status:document.getElementById('rf-status').value,lastRun:new Date().toLocaleString('ar-SA'),progress:0});
  setRobots(robots);closeModal();navigateTo('robots');showToast('تم حفظ الروبوت');
}

// ──────────────────────────────────────────
// FILES
// ──────────────────────────────────────────
function renderFiles() {
  const files=getFiles();
  return `
  <div class="space-y-6">
    <div class="flex items-center justify-between">
      <h1 class="font-bold" style="font-size:1.5rem">الملفات</h1>
      <button class="btn btn-primary" onclick="openFileModal()">
        <i data-lucide="upload" style="width:15px;height:15px"></i> رفع ملف
      </button>
    </div>
    <div class="card overflow-hidden animate-fade-in">
      <div class="table-wrapper">
        <table>
          <thead><tr><th>اسم الملف</th><th>النوع</th><th>الحجم</th><th>التاريخ</th><th>المرفوع بواسطة</th></tr></thead>
          <tbody>
            ${files.length===0?`<tr><td colspan="5" style="text-align:center;padding:40px;color:var(--muted-foreground)">لا توجد ملفات</td></tr>`
            :files.map(f=>`<tr>
              <td class="font-medium" style="display:flex;align-items:center;gap:8px">
                <i data-lucide="file-text" style="width:18px;height:18px;color:var(--muted-foreground)"></i>${sanitize(f.name)}</td>
              <td>${sanitize(f.type)}</td><td dir="ltr">${f.size}</td><td>${f.date}</td><td>${sanitize(f.uploadedBy)}</td>
            </tr>`).join('')}
          </tbody>
        </table>
      </div>
    </div>
  </div>`;
}

function openFileModal() {
  const html=`<div class="space-y-4">
    <div class="form-group"><label class="form-label">اسم الملف</label><input class="input" id="fmf-name" /></div>
    <div class="form-group"><label class="form-label">المرفوع بواسطة</label><input class="input" id="fmf-by" value="المدير العام" /></div>
    <div class="form-group"><label class="form-label">النوع</label>
      <div class="select-wrapper"><select class="select" id="fmf-type"><option value="document">document</option><option value="image">image</option><option value="code">code</option><option value="archive">archive</option></select></div></div>
    <button class="btn btn-primary w-full" onclick="saveFile()">حفظ الملف</button>
  </div>`;
  openModal('رفع ملف جديد', html);
}

function saveFile() {
  const name=document.getElementById('fmf-name').value.trim();
  if(!name){showToast('اسم الملف مطلوب','','destructive');return;}
  const files=getFiles();
  files.unshift({id:String(Date.now()),name,type:document.getElementById('fmf-type').value,size:'0 KB',date:todayStr(),uploadedBy:document.getElementById('fmf-by').value.trim()});
  setFiles(files);closeModal();navigateTo('files');showToast('تم حفظ الملف');
}

// ──────────────────────────────────────────
// PROFILE
// ──────────────────────────────────────────
function renderProfile() {
  const p=getProfile();
  const projects=getProjects();const tasks=getTasks();const clients=getClients();
  return `
  <div class="space-y-6 max-w-4xl mx-auto" style="max-width:896px">
    <h1 class="font-bold" style="font-size:1.5rem">الملف الشخصي</h1>
    <div style="display:grid;grid-template-columns:1fr 2fr;gap:24px">
      <div class="card">
        <div style="padding:24px;display:flex;flex-direction:column;align-items:center;text-align:center">
          <div class="avatar" style="width:128px;height:128px;font-size:3rem;border:2px solid var(--primary);margin-bottom:16px">${p.name.charAt(0)}</div>
          <h2 class="font-bold" style="font-size:1.2rem">${sanitize(p.name)}</h2>
          <p class="text-primary font-medium">${sanitize(p.title)}</p>
          <div style="width:100%;margin-top:24px;padding-top:16px;border-top:1px solid var(--border);font-size:13px;color:var(--muted-foreground);space-y:8px">
            <p dir="ltr">${sanitize(p.email)}</p>
            <p dir="ltr" style="margin-top:8px">${sanitize(p.phone)}</p>
          </div>
        </div>
      </div>
      <div class="space-y-6">
        <div class="grid-3">
          ${[{label:'المشاريع',val:projects.length,icon:'briefcase'},{label:'المهام',val:tasks.length,icon:'check-square'},{label:'العملاء',val:clients.length,icon:'users-round'}]
            .map(s=>`<div class="card"><div style="padding:16px;display:flex;align-items:center;gap:16px">
              <div style="padding:12px;background:rgba(59,130,246,0.1);border-radius:50%"><i data-lucide="${s.icon}" style="width:18px;height:18px;color:var(--primary)"></i></div>
              <div><p class="text-sm text-muted">${s.label}</p><p class="font-bold" style="font-size:1.4rem">${s.val}</p></div>
            </div></div>`).join('')}
        </div>
        <div class="card">
          <div class="card-header">
            <h3 class="card-title">تعديل البيانات</h3>
            <p class="card-description">قم بتحديث معلومات ملفك الشخصي</p>
          </div>
          <div class="card-content">
            <div class="grid-2 mb-4">
              <div class="form-group"><label class="form-label">الاسم الكامل</label><input class="input" id="prfl-name" value="${sanitize(p.name)}" /></div>
              <div class="form-group"><label class="form-label">المسمى الوظيفي</label><input class="input" id="prfl-title" value="${sanitize(p.title)}" /></div>
              <div class="form-group"><label class="form-label">البريد الإلكتروني</label><input class="input" type="email" dir="ltr" id="prfl-email" value="${sanitize(p.email)}" /></div>
              <div class="form-group"><label class="form-label">رقم الهاتف</label><input class="input" dir="ltr" id="prfl-phone" value="${sanitize(p.phone)}" /></div>
            </div>
            <div style="display:flex;justify-content:flex-end">
              <button class="btn btn-primary" onclick="saveProfile()">حفظ التغييرات</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>`;
}

function saveProfile() {
  setProfile({name:document.getElementById('prfl-name').value.trim(),title:document.getElementById('prfl-title').value.trim(),email:document.getElementById('prfl-email').value.trim(),phone:document.getElementById('prfl-phone').value.trim()});
  navigateTo('profile');showToast('تم الحفظ','تم تحديث الملف الشخصي بنجاح');
}

// ──────────────────────────────────────────
// SETTINGS
// ──────────────────────────────────────────
function renderSettings() {
  return `
  <div class="space-y-6 max-w-4xl mx-auto">
    <h1 class="font-bold" style="font-size:1.5rem">الإعدادات</h1>
    <div class="card">
      <div class="card-header"><h3 class="card-title">إعدادات الشركة</h3><p class="card-description">قم بتحديث معلومات الشركة الأساسية</p></div>
      <div class="card-content">
        <div class="grid-2 mb-4">
          <div class="form-group"><label class="form-label">اسم الشركة</label><input class="input" id="set-company" value="LUXEN TECH" /></div>
          <div class="form-group"><label class="form-label">العنوان</label><input class="input" id="set-addr" value="القاهرة، مصر" /></div>
          <div class="form-group"><label class="form-label">رقم الهاتف</label><input class="input" dir="ltr" id="set-phone" value="+20 10 0000 0000" /></div>
          <div class="form-group"><label class="form-label">البريد الإلكتروني</label><input class="input" type="email" dir="ltr" id="set-email" value="info@luxentech.com" /></div>
        </div>
        <button class="btn btn-primary" onclick="showToast('تم الحفظ بنجاح','تم تحديث الإعدادات')">حفظ التغييرات</button>
      </div>
    </div>
    <div class="card">
      <div class="card-header"><h3 class="card-title">إعدادات النظام</h3></div>
      <div class="card-content space-y-6">
        <div class="flex items-center justify-between">
          <div><p class="form-label" style="margin:0">تفعيل الإشعارات</p><p class="text-sm text-muted">السماح بإرسال إشعارات النظام</p></div>
          <label style="position:relative;display:inline-block;width:44px;height:24px;cursor:pointer">
            <input type="checkbox" checked style="display:none">
            <span style="position:absolute;inset:0;background:var(--primary);border-radius:12px;transition:0.3s"></span>
            <span style="position:absolute;left:2px;top:2px;width:20px;height:20px;background:white;border-radius:50%;transition:0.3s;transform:translateX(20px)"></span>
          </label>
        </div>
      </div>
    </div>
    <div class="card" style="border-color:rgba(59,130,246,0.2)">
      <div class="card-header">
        <h3 class="card-title flex items-center gap-2"><i data-lucide="shield-check" style="width:18px;height:18px;color:var(--primary)"></i> النسخ الاحتياطي والاستعادة</h3>
        <p class="card-description">صدّر نسخة احتياطية من جميع بياناتك أو استعدها في حال فقدانها</p>
      </div>
      <div class="card-content space-y-4">
        <div style="display:flex;align-items:center;justify-content:space-between;padding:16px;background:rgba(59,130,246,0.05);border:1px solid rgba(59,130,246,0.2);border-radius:12px">
          <div>
            <p class="font-semibold text-sm">تصدير النسخة الاحتياطية</p>
            <p class="text-xs text-muted mt-1">تنزيل جميع بيانات النظام كملف JSON</p>
          </div>
          <button class="btn btn-primary btn-sm" onclick="exportBackup()">
            <i data-lucide="download" style="width:14px;height:14px"></i> تنزيل النسخة
          </button>
        </div>
        <div style="display:flex;align-items:start;justify-content:space-between;padding:16px;background:rgba(239,68,68,0.05);border:1px solid rgba(239,68,68,0.2);border-radius:12px;gap:16px">
          <div style="flex:1">
            <p class="font-semibold text-sm flex items-center gap-2">
              <i data-lucide="alert-triangle" style="width:14px;height:14px;color:var(--destructive)"></i> استعادة البيانات
            </p>
            <p class="text-xs text-muted mt-1">تحذير: سيتم مسح جميع البيانات الحالية. هذا الإجراء لا يمكن التراجع عنه.</p>
          </div>
          <button class="btn btn-destructive btn-sm" onclick="document.getElementById('restore-input').click()">
            <i data-lucide="upload" style="width:14px;height:14px"></i> رفع ملف الاستعادة
          </button>
          <input type="file" id="restore-input" accept=".json" style="display:none" onchange="importBackup(event)" />
        </div>
        <p class="text-xs text-muted text-center">يُنصح بتصدير نسخة احتياطية بشكل دوري للحفاظ على بياناتك</p>
      </div>
    </div>
  </div>`;
}

function exportBackup() {
  const data={employees:getEmployees(),projects:getProjects(),tasks:getTasks(),clients:getClients(),
    salaries:getSalaries(),attendance:getAttendance(),chats:getChats(),empFiles:getEmpFiles(),
    robots:getRobots(),files:getFiles(),notifications:getNotifications(),profile:getProfile()};
  const json=JSON.stringify({exportedAt:new Date().toISOString(),data},null,2);
  const blob=new Blob([json],{type:'application/json'});
  const url=URL.createObjectURL(blob);
  const a=document.createElement('a');
  const date=todayStr();
  a.href=url;a.download=`luxen-tech-backup-${date}.json`;a.click();
  URL.revokeObjectURL(url);
  showToast('تم تصدير النسخة الاحتياطية',`luxen-tech-backup-${date}.json`);
}

function importBackup(e) {
  const file=e.target.files[0];if(!file)return;
  e.target.value='';
  const reader=new FileReader();
  reader.onload=ev=>{
    try {
      const parsed=JSON.parse(ev.target.result);
      if(!parsed.data)throw new Error('ملف غير صالح');
      const d=parsed.data;
      if(d.employees)setEmployees(d.employees);if(d.projects)setProjects(d.projects);
      if(d.tasks)setTasks(d.tasks);if(d.clients)setClients(d.clients);
      if(d.salaries)setSalaries(d.salaries);if(d.attendance)setAttendance(d.attendance);
      if(d.chats)setChats(d.chats);if(d.empFiles)setEmpFiles(d.empFiles);
      if(d.robots)setRobots(d.robots);if(d.files)setFiles(d.files);
      if(d.notifications)setNotifications(d.notifications);if(d.profile)setProfile(d.profile);
      showToast('تم استعادة البيانات بنجاح','تم استيراد جميع البيانات');
      setTimeout(()=>window.location.reload(),1500);
    } catch {showToast('فشل الاستعادة','تأكد من صحة الملف','destructive');}
  };
  reader.readAsText(file);
}

// ──────────────────────────────────────────
// REPORTS
// ──────────────────────────────────────────
let reportsBarChart=null, reportsPieChart=null;
let reportsDateRange='year';

function renderReports() {
  const salaries=getSalaries(),clients=getClients(),projects=getProjects(),tasks=getTasks(),employees=getEmployees();
  const now=new Date();const cy=now.getFullYear();const cm=now.getMonth();const cq=Math.floor(cm/3);
  const filterByRange=m=>{const[y,mo]=m.split('-').map(Number);
    if(reportsDateRange==='month')return y===cy&&mo-1===cm;
    if(reportsDateRange==='quarter')return y===cy&&Math.floor((mo-1)/3)===cq;
    return y===cy;};
  const filteredSal=salaries.filter(s=>filterByRange(s.month));
  const totalExp=filteredSal.reduce((s,x)=>s+x.net,0);
  const totalRev=clients.reduce((s,c)=>s+(c.totalAmount||0),0);
  const totalPaid=clients.reduce((s,c)=>s+(c.paidAmount||0),0);
  const netProfit=totalRev-totalExp;
  const completedTasks=tasks.filter(t=>t.status==='مكتملة').length;
  const taskComp=tasks.length>0?Math.round((completedTasks/tasks.length)*100):0;

  return `
  <div class="space-y-6 animate-fade-in">
    <div class="flex items-center justify-between">
      <h1 class="font-bold" style="font-size:1.5rem">التقارير والإحصائيات</h1>
      <div class="select-wrapper" style="width:180px">
        <select class="select" onchange="setReportsRange(this.value)">
          <option value="month" ${reportsDateRange==='month'?'selected':''}>هذا الشهر</option>
          <option value="quarter" ${reportsDateRange==='quarter'?'selected':''}>هذا الربع</option>
          <option value="year" ${reportsDateRange==='year'?'selected':''}>هذا العام</option>
        </select>
      </div>
    </div>
    <div class="grid-3">
      <div class="card" style="border-color:rgba(34,197,94,0.2)">
        <div style="padding:12px 20px 4px;display:flex;justify-content:space-between;align-items:center">
          <p class="text-sm text-muted">إجمالي الإيرادات</p>
          <i data-lucide="trending-up" style="width:15px;height:15px;color:var(--success)"></i>
        </div>
        <div style="padding:0 20px 16px">
          <p class="text-success font-bold" style="font-size:1.8rem">${totalRev.toLocaleString()} <span style="font-size:14px;font-weight:400">ج.م</span></p>
          <p class="text-xs text-muted mt-1">مدفوع: ${totalPaid.toLocaleString()} ج.م</p>
        </div>
      </div>
      <div class="card" style="border-color:rgba(239,68,68,0.2)">
        <div style="padding:12px 20px 4px;display:flex;justify-content:space-between;align-items:center">
          <p class="text-sm text-muted">إجمالي الرواتب</p>
          <i data-lucide="trending-down" style="width:15px;height:15px;color:var(--destructive)"></i>
        </div>
        <div style="padding:0 20px 16px">
          <p class="text-destructive font-bold" style="font-size:1.8rem">${totalExp.toLocaleString()} <span style="font-size:14px;font-weight:400">ج.م</span></p>
          <p class="text-xs text-muted mt-1">${filteredSal.length} سجل راتب</p>
        </div>
      </div>
      <div class="card" style="border-color:${netProfit>=0?'rgba(34,197,94,0.2)':'rgba(239,68,68,0.2)'}">
        <div style="padding:12px 20px 4px;display:flex;justify-content:space-between;align-items:center">
          <p class="text-sm text-muted">صافي الربح</p>
          <i data-lucide="dollar-sign" style="width:15px;height:15px;color:${netProfit>=0?'var(--success)':'var(--destructive)'}"></i>
        </div>
        <div style="padding:0 20px 16px">
          <p class="font-bold" style="font-size:1.8rem;color:${netProfit>=0?'var(--success)':'var(--destructive)'}">${netProfit.toLocaleString()} <span style="font-size:14px;font-weight:400">ج.م</span></p>
          <p class="text-xs text-muted mt-1">${netProfit>=0?'ربح':'خسارة'}</p>
        </div>
      </div>
    </div>
    <div class="grid-4">
      ${[{label:'الموظفين',val:employees.length,ico:'👥'},{label:'إجمالي المشاريع',val:projects.length,ico:'📁'},{label:'اكتمال المهام',val:`${taskComp}%`,ico:'✅'},{label:'العملاء النشطون',val:clients.filter(c=>c.status==='نشط').length,ico:'🤝'}]
        .map(k=>`<div class="card p-4 text-center"><p style="font-size:1.5rem;margin-bottom:4px">${k.ico}</p><p class="font-bold" style="font-size:1.4rem">${k.val}</p><p class="text-xs text-muted">${k.label}</p></div>`).join('')}
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:24px">
      <div class="card animate-fade-in">
        <div class="card-header"><h3 class="card-title flex items-center gap-2"><i data-lucide="trending-up" style="width:16px;height:16px;color:var(--primary)"></i>الأداء المالي الشهري</h3></div>
        <div class="card-content" style="height:280px"><canvas id="reports-bar-chart"></canvas></div>
      </div>
      <div class="card animate-fade-in">
        <div class="card-header"><h3 class="card-title flex items-center gap-2"><i data-lucide="briefcase" style="width:16px;height:16px;color:var(--primary)"></i>حالة المشاريع</h3></div>
        <div class="card-content" style="height:280px;display:flex;align-items:center;justify-content:center">
          ${projects.length===0?`<div class="text-center text-muted"><i data-lucide="briefcase" style="width:40px;height:40px;opacity:0.2;display:block;margin:0 auto 8px"></i><p class="text-sm">لا توجد مشاريع بعد</p></div>`
          :`<canvas id="reports-pie-chart"></canvas>`}
        </div>
      </div>
    </div>
    <div class="card animate-fade-in">
      <div class="card-header"><h3 class="card-title">ملخص المهام</h3></div>
      <div class="card-content">
        <div class="grid-3 mb-4">
          <div style="padding:16px;background:rgba(0,0,0,0.03);border-radius:12px;text-align:center"><p class="font-bold" style="font-size:1.8rem">${tasks.length}</p><p class="text-sm text-muted mt-1">إجمالي المهام</p></div>
          <div style="padding:16px;background:rgba(34,197,94,0.1);border-radius:12px;text-align:center"><p class="font-bold text-success" style="font-size:1.8rem">${completedTasks}</p><p class="text-sm text-muted mt-1">مكتملة</p></div>
          <div style="padding:16px;background:rgba(245,158,11,0.1);border-radius:12px;text-align:center"><p class="font-bold text-warning" style="font-size:1.8rem">${tasks.length-completedTasks}</p><p class="text-sm text-muted mt-1">معلقة</p></div>
        </div>
        ${tasks.length>0?`<div>
          <div style="display:flex;justify-content:space-between;font-size:12px;color:var(--muted-foreground);margin-bottom:4px">
            <span>نسبة الإنجاز</span><span>${taskComp}%</span>
          </div>
          <div class="progress-bar" style="height:12px">${progressBar(taskComp,'success').replace('progress-bar','').replace('<div','').replace('</div>','')}</div>
        </div>`:''}
      </div>
    </div>
  </div>`;
}

function setReportsRange(r) { reportsDateRange=r; navigateTo('reports'); }

function initReportsCharts() {
  const isDark=document.documentElement.classList.contains('dark');
  const borderC=isDark?'rgba(255,255,255,0.1)':'rgba(0,0,0,0.08)';
  const textC=isDark?'rgba(255,255,255,0.5)':'rgba(0,0,0,0.4)';
  const clients=getClients(),salaries=getSalaries(),projects=getProjects();
  const totalRev=clients.reduce((s,c)=>s+(c.totalAmount||0),0);
  const cy=new Date().getFullYear();
  const barCtx=document.getElementById('reports-bar-chart');
  if(barCtx){
    if(reportsBarChart){reportsBarChart.destroy();reportsBarChart=null;}
    const monthlyData=MONTHS.map((_,i)=>{
      const m=String(i+1).padStart(2,'0');
      const exp=salaries.filter(s=>s.month===`${cy}-${m}`).reduce((sum,s)=>sum+s.net,0);
      return {rev:clients.length>0?Math.round(totalRev/12):0,exp};
    });
    reportsBarChart=new Chart(barCtx,{type:'bar',
      data:{labels:MONTHS,datasets:[
        {label:'الإيرادات',data:monthlyData.map(d=>d.rev),backgroundColor:'hsl(142,71%,45%)',borderRadius:4},
        {label:'المصروفات',data:monthlyData.map(d=>d.exp),backgroundColor:'rgba(239,68,68,0.8)',borderRadius:4}
      ]},
      options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:false}},
        scales:{x:{grid:{color:borderC},ticks:{color:textC,font:{family:'Cairo'},maxRotation:45}},
                y:{grid:{color:borderC},ticks:{color:textC,font:{family:'Cairo'}}}}}});
  }
  const pieCtx=document.getElementById('reports-pie-chart');
  if(pieCtx&&projects.length>0){
    if(reportsPieChart){reportsPieChart.destroy();reportsPieChart=null;}
    const groups={};projects.forEach(p=>{groups[p.status]=(groups[p.status]||0)+1;});
    const colors={'مكتمل':'hsl(142,71%,45%)','قيد التنفيذ':'hsl(221,83%,53%)','متوقف':'hsl(0,84%,60%)','جديد':'hsl(38,92%,50%)'};
    const entries=Object.entries(groups);
    reportsPieChart=new Chart(pieCtx,{type:'doughnut',
      data:{labels:entries.map(([k])=>k),datasets:[{data:entries.map(([,v])=>v),
        backgroundColor:entries.map(([k])=>colors[k]||'hsl(var(--muted))'),borderWidth:0}]},
      options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{position:'bottom',labels:{font:{family:'Cairo'},color:textC}}}}});
  }
}

// ──────────────────────────────────────────
// EMPLOYEE PROFILE (Admin view)
// ──────────────────────────────────────────
let empProfileTab = 'profile';

function renderEmployeeProfile(empId) {
  const emp=getEmployees().find(e=>String(e.id)===String(empId));
  if(!emp) return `<div style="text-align:center;padding:64px;color:var(--muted-foreground)"><p>الموظف غير موجود</p><button class="btn btn-outline mt-4" onclick="navigateTo('team')">العودة للفريق</button></div>`;
  const tasks=getTasks().filter(t=>String(t.employeeId)===String(empId));
  const salaries=getSalaries().filter(s=>String(s.employeeId)===String(empId));
  const files=getEmpFiles().filter(f=>String(f.employeeId)===String(empId));

  return `
  <div class="space-y-6 animate-fade-in">
    <div class="flex items-center gap-3">
      <button class="btn btn-ghost btn-icon" onclick="navigateTo('team')" style="transition:all 0.15s">
        <i data-lucide="arrow-right" style="width:18px;height:18px"></i>
      </button>
      <h1 class="font-bold" style="font-size:1.2rem">ملف الموظف</h1>
    </div>
    <div style="display:flex;align-items:center;gap:16px;padding:16px;background:var(--card);border:1px solid var(--border);border-radius:12px" class="animate-scale-in">
      <div class="avatar avatar-xl">${emp.name.charAt(0)}</div>
      <div style="flex:1">
        <h2 class="font-bold" style="font-size:1.2rem">${sanitize(emp.name)}</h2>
        <p class="text-primary font-medium">${sanitize(emp.jobTitle)}</p>
        ${emp.code?`<div style="display:flex;align-items:center;gap:6px;margin-top:4px">
          <code class="code-badge">${emp.code}</code>
          <button class="btn btn-ghost" style="padding:2px;width:20px;height:20px" onclick="copyCode('${emp.code}')"><i data-lucide="copy" style="width:11px;height:11px"></i></button>
        </div>`:''}
      </div>
      <div class="text-sm text-muted space-y-1">
        <div class="flex items-center gap-1"><i data-lucide="building-2" style="width:13px;height:13px"></i>${sanitize(emp.department)}</div>
        <div class="flex items-center gap-1"><i data-lucide="mail" style="width:13px;height:13px"></i><span dir="ltr">${sanitize(emp.email)}</span></div>
        <div class="flex items-center gap-1"><i data-lucide="phone" style="width:13px;height:13px"></i><span dir="ltr">${sanitize(emp.phone)}</span></div>
        ${emp.joinDate?`<div class="flex items-center gap-1"><i data-lucide="calendar" style="width:13px;height:13px"></i>${emp.joinDate}</div>`:''}
      </div>
    </div>

    <div>
      <div class="tabs-list" style="grid-template-columns:repeat(5,1fr)">
        ${[['profile','الملف'],['tasks',`مهام (${tasks.length})`],['chat','محادثة'],['salary','الراتب'],['files',`ملفات (${files.length})`]]
          .map(([k,l])=>`<button class="tab-trigger ${empProfileTab===k?'active':''}" onclick="switchEmpTab('${k}')">${l}</button>`).join('')}
      </div>

      ${empProfileTab==='profile'?`
      <div class="card p-5 animate-fade-in">
        <div class="grid-2">
          ${[['الاسم الكامل',emp.name],['المسمى الوظيفي',emp.jobTitle],['القسم',emp.department],['البريد',emp.email,true],['الهاتف',emp.phone,true],['تاريخ الانضمام',emp.joinDate||'—'],['كود الدخول',emp.code||'—',false,true]]
            .map(([l,v,ltr,mono])=>`<div style="padding:12px;background:rgba(0,0,0,0.02);border-radius:8px">
              <p class="text-xs text-muted">${l}</p>
              <p class="font-medium mt-1 truncate ${mono?'font-mono text-primary':''}" ${ltr?'dir="ltr"':''}>${sanitize(String(v))}</p>
            </div>`).join('')}
        </div>
      </div>`:

      empProfileTab==='tasks'?`
      <div class="space-y-3 animate-fade-in">
        <div style="display:flex;justify-content:flex-end">
          <button class="btn btn-primary btn-sm gap-2" onclick="openEmpTaskModal(${empId})">
            <i data-lucide="plus" style="width:14px;height:14px"></i> إضافة مهمة
          </button>
        </div>
        ${tasks.length===0?`<div class="card p-8 text-center text-muted"><i data-lucide="clipboard-list" style="width:40px;height:40px;opacity:0.2;display:block;margin:0 auto 12px"></i><p>لا توجد مهام</p></div>`
        :tasks.map(t=>`<div class="card p-4 animate-fade-in" style="transition:all 0.2s">
          <div style="display:flex;align-items:start;justify-content:space-between;gap:12px">
            <div style="flex:1">
              <p class="font-semibold">${sanitize(t.title)}</p>
              ${t.description?`<p class="text-sm text-muted mt-1">${sanitize(t.description)}</p>`:''}
              <div style="display:flex;align-items:center;gap:8px;margin-top:8px;flex-wrap:wrap">
                ${t.dueDate?`<span class="text-xs text-muted flex items-center gap-1"><i data-lucide="calendar" style="width:11px;height:11px"></i>${t.dueDate}</span>`:''}
                <span class="badge ${priorityBadgeClass(t.priority)}">${t.priority}</span>
                <span class="badge ${statusBadgeClass(t.status)}">${t.status}</span>
              </div>
            </div>
            <div style="display:flex;align-items:center;gap:4px">
              ${t.status!=='مكتملة'?`<button class="btn btn-outline btn-sm text-success" style="border-color:rgba(34,197,94,0.3);font-size:11px" onclick="completeEmpTask(${t.id},${empId})">إنهاء</button>`:''}
              <button class="btn btn-ghost btn-icon-sm" style="color:var(--destructive)" onclick="deleteEmpTask(${t.id},${empId})"><i data-lucide="trash-2" style="width:12px;height:12px"></i></button>
            </div>
          </div>
        </div>`).join('')}
      </div>`:

      empProfileTab==='chat'?`
      <div class="card animate-fade-in" style="height:480px;display:flex;flex-direction:column">
        <div style="padding:12px 16px;border-bottom:1px solid var(--border);flex-shrink:0">
          <p class="text-sm font-semibold flex items-center gap-2"><i data-lucide="message-circle" style="width:14px;height:14px;color:var(--primary)"></i>المحادثة مع ${sanitize(emp.name)}</p>
        </div>
        <div id="empprof-chat-msgs" style="flex:1;overflow-y:auto;padding:16px;display:flex;flex-direction:column;gap:10px">
          ${renderChatMessages(empId)}
        </div>
        <form onsubmit="sendEmpProfMsg(event,${empId})" style="padding:12px;border-top:1px solid var(--border);display:flex;gap:8px;flex-shrink:0">
          <input class="input flex-1" id="empprof-chat-input" placeholder="رسالة للموظف ${sanitize(emp.name)}..." />
          <button type="submit" class="btn btn-primary btn-icon"><i data-lucide="send" style="width:14px;height:14px"></i></button>
        </form>
      </div>`:

      empProfileTab==='salary'?`
      <div class="space-y-3 animate-fade-in">
        <div style="display:flex;justify-content:flex-end">
          <button class="btn btn-primary btn-sm gap-2" onclick="openSalaryModal(${empId})">
            <i data-lucide="plus" style="width:14px;height:14px"></i> تحديد راتب
          </button>
        </div>
        ${salaries.length===0?`<div class="card p-8 text-center text-muted"><i data-lucide="banknote" style="width:40px;height:40px;opacity:0.2;display:block;margin:0 auto 12px"></i><p>لا توجد سجلات رواتب</p></div>`:`
        <div class="card overflow-hidden">
          <div class="table-wrapper">
            <table>
              <thead><tr><th>الشهر</th><th>الأساسي</th><th>البدلات</th><th>الخصومات</th><th>الصافي</th><th>الحالة</th><th></th></tr></thead>
              <tbody>
                ${[...salaries].sort((a,b)=>b.month.localeCompare(a.month)).map(s=>`<tr>
                  <td class="font-medium">${s.month}</td>
                  <td>${s.basic.toLocaleString()}</td>
                  <td class="text-success">+${s.allowances.toLocaleString()}</td>
                  <td class="text-destructive">-${s.deductions.toLocaleString()}</td>
                  <td class="font-bold text-primary">${s.net.toLocaleString()} ج.م</td>
                  <td><span class="badge ${s.status==='مدفوع'?'badge-success':'badge-warning'}">${s.status}</span></td>
                  <td><button class="btn btn-ghost btn-icon-sm text-destructive" onclick="deleteSalaryFromProfile(${s.id},${empId})"><i data-lucide="trash-2" style="width:12px;height:12px"></i></button></td>
                </tr>`).join('')}
              </tbody>
            </table>
          </div>
        </div>`}
      </div>`:

      `<div class="animate-fade-in">
        ${files.length===0?`<div class="card p-8 text-center text-muted"><i data-lucide="file-up" style="width:40px;height:40px;opacity:0.2;display:block;margin:0 auto 12px"></i><p>لم يرفع الموظف ملفات بعد</p></div>`
        :files.map(f=>`<div class="card p-3 flex items-center gap-3 mb-2 animate-fade-in" style="transition:all 0.2s">
          <div style="width:36px;height:36px;background:rgba(59,130,246,0.1);border-radius:8px;display:flex;align-items:center;justify-content:center;flex-shrink:0">
            <span style="font-size:9px;font-weight:700;color:var(--primary)">${f.type}</span>
          </div>
          <div style="flex:1;min-width:0">
            <p class="text-sm font-medium truncate">${sanitize(f.name)}</p>
            <p class="text-xs text-muted">${f.uploadDate} — ${f.uploadTime}</p>
          </div>
          <div style="display:flex;gap:4px">
            <button class="btn btn-outline btn-sm gap-1 text-xs" onclick="downloadEmpFile('${f.id}')">
              <i data-lucide="download" style="width:12px;height:12px"></i> تحميل
            </button>
            <button class="btn btn-ghost btn-icon-sm text-destructive" onclick="deleteEmpFile('${f.id}',${empId})"><i data-lucide="trash-2" style="width:12px;height:12px"></i></button>
          </div>
        </div>`).join('')}
      </div>`}
    </div>
  </div>`;
}

function switchEmpTab(tab) {
  empProfileTab=tab;
  if(currentPage==='employee-profile') renderPage('employee-profile');
}

function openEmpTaskModal(empId) {
  const html=`<div class="space-y-4">
    <div class="form-group"><label class="form-label">عنوان المهمة</label><input class="input" id="etf-title" /></div>
    <div class="form-group"><label class="form-label">الوصف (اختياري)</label><input class="input" id="etf-desc" /></div>
    <div class="grid-2">
      <div class="form-group"><label class="form-label">تاريخ التسليم</label><input class="input" type="date" id="etf-due" /></div>
      <div class="form-group"><label class="form-label">الأولوية</label>
        <div class="select-wrapper"><select class="select" id="etf-priority"><option>متوسطة</option><option>عالية</option><option>منخفضة</option></select></div></div>
    </div>
    <div class="form-group"><label class="form-label">الحالة</label>
      <div class="select-wrapper"><select class="select" id="etf-status"><option>قيد الانتظار</option><option>قيد التنفيذ</option><option>مكتملة</option></select></div></div>
    <button class="btn btn-primary w-full" onclick="saveEmpTask(${empId})">إضافة المهمة</button>
  </div>`;
  openModal('مهمة جديدة', html);
}

function saveEmpTask(empId) {
  const title=document.getElementById('etf-title').value.trim();
  if(!title){showToast('عنوان المهمة مطلوب','','destructive');return;}
  const tasks=getTasks();
  tasks.push({id:newId(),title,description:document.getElementById('etf-desc').value.trim(),employeeId:String(empId),
    dueDate:document.getElementById('etf-due').value,priority:document.getElementById('etf-priority').value,
    status:document.getElementById('etf-status').value});
  setTasks(tasks);closeModal();
  showToast('تم إضافة المهمة');
  empProfileTab='tasks';navigateTo('employee-profile',empId);
}

function completeEmpTask(taskId,empId) {
  const tasks=getTasks();const i=tasks.findIndex(t=>t.id===taskId);
  if(i>=0){tasks[i].status='مكتملة';setTasks(tasks);navigateTo('employee-profile',empId);}
}

function deleteEmpTask(taskId,empId) {
  if(!confirm('هل تريد حذف هذه المهمة؟'))return;
  setTasks(getTasks().filter(t=>t.id!==taskId));navigateTo('employee-profile',empId);
}

function sendEmpProfMsg(e,empId) {
  e.preventDefault();
  const inp=document.getElementById('empprof-chat-input');
  if(!inp||!inp.value.trim())return;
  const msg={id:newId(),message:inp.value.trim(),isFromAdmin:true,createdAt:new Date().toISOString(),mediaType:'text'};
  const chats=getChats();
  if(!chats[String(empId)])chats[String(empId)]=[];
  chats[String(empId)].push(msg);setChats(chats);
  inp.value='';
  const msgDiv=document.getElementById('empprof-chat-msgs');
  if(msgDiv){msgDiv.innerHTML=renderChatMessages(empId);msgDiv.scrollTop=msgDiv.scrollHeight;lucide.createIcons();}
}

function deleteSalaryFromProfile(salId,empId) {
  if(!confirm('هل تريد حذف هذا السجل؟'))return;
  setSalaries(getSalaries().filter(s=>s.id!==salId));
  empProfileTab='salary';navigateTo('employee-profile',empId);
}

function downloadEmpFile(fileId) {
  const f=getEmpFiles().find(x=>String(x.id)===String(fileId));
  if(!f)return;
  const a=document.createElement('a');a.href=f.dataUrl;a.download=f.name;a.click();
}

function deleteEmpFile(fileId,empId) {
  setEmpFiles(getEmpFiles().filter(f=>String(f.id)!==String(fileId)));
  navigateTo('employee-profile',empId);
}

// ══════════════════════════════════════════════
// EMPLOYEE PORTAL
// ══════════════════════════════════════════════
let empPortalTab = 'tasks';
let empAttStatus = 'حاضر';
let empCheckedInToday = false;
let empPortalInterval = null;
let empFileUploadBusy = false;

function renderEmployeePortal() {
  const auth=getAuth();
  const empId=auth.employeeId||'';
  const emp=getEmployees().find(e=>String(e.id)===String(empId));
  const today=todayStr();
  const attendance=getAttendance();
  const todayRecord=attendance.find(r=>r.employeeId===String(empId)&&r.date===today);
  empCheckedInToday=!!todayRecord;

  const portal=document.getElementById('employee-portal');
  if(!emp){
    portal.innerHTML=`<div style="display:flex;align-items:center;justify-content:center;min-height:100vh;color:var(--muted-foreground)" dir="rtl">
      <div style="text-align:center">
        <p style="font-size:1.1rem">لم يتم العثور على بيانات الموظف</p>
        <button class="btn btn-outline mt-4" onclick="handleLogout()"><i data-lucide="log-out" style="width:14px;height:14px"></i> تسجيل الخروج</button>
      </div>
    </div>`;
    lucide.createIcons();return;
  }

  const tasks=getTasks().filter(t=>String(t.employeeId)===String(empId));
  const files=getEmpFiles().filter(f=>String(f.employeeId)===String(empId));
  const salaries=getSalaries().filter(s=>String(s.employeeId)===String(empId));
  const completedCount=tasks.filter(t=>t.status==='مكتملة').length;
  const pendingCount=tasks.filter(t=>t.status!=='مكتملة').length;
  const latestSalary=[...salaries].sort((a,b)=>b.month.localeCompare(a.month))[0];

  portal.innerHTML=`
  <div style="min-height:100vh;background:var(--background);color:var(--foreground)" dir="rtl">
    <!-- Header -->
    <header style="height:56px;border-bottom:1px solid var(--border);background:var(--card);display:flex;align-items:center;justify-content:space-between;padding:0 24px;position:sticky;top:0;z-index:10">
      <div style="display:flex;align-items:center;gap:12px">
        <span style="font-size:1.1rem;font-weight:800;color:var(--primary);letter-spacing:0.1em">LUXEN TECH</span>
        <span class="badge badge-primary" style="font-size:10px">موظف</span>
        ${empCheckedInToday?`<span class="badge ${statusBadgeClass(todayRecord?.status||'حاضر')}" style="font-size:10px;display:flex;align-items:center;gap:3px">
          <i data-lucide="check-circle-2" style="width:11px;height:11px"></i>${todayRecord?.status||'حاضر'} اليوم</span>`
        :`<button onclick="openAttendanceModal()" style="font-size:11px;background:rgba(245,158,11,0.1);color:var(--warning);border:1px solid rgba(245,158,11,0.3);border-radius:999px;padding:2px 8px;cursor:pointer">
          سجّل حضورك</button>`}
      </div>
      <div style="display:flex;align-items:center;gap:8px">
        <button class="btn btn-ghost btn-icon" onclick="openCalculator()"><i data-lucide="calculator" style="width:15px;height:15px"></i></button>
        <button class="btn btn-ghost btn-icon" id="emp-portal-theme-btn" onclick="toggleTheme()">
          <i data-lucide="${document.documentElement.classList.contains('dark')?'sun':'moon'}" style="width:15px;height:15px"></i>
        </button>
        <div class="avatar avatar-md">${emp.name.charAt(0)}</div>
        <button class="btn btn-ghost btn-icon" style="color:var(--muted-foreground)" onclick="handleLogout()"><i data-lucide="log-out" style="width:15px;height:15px"></i></button>
      </div>
    </header>

    ${!empCheckedInToday?`<div style="background:rgba(245,158,11,0.1);border-bottom:1px solid rgba(245,158,11,0.3);padding:10px 24px;display:flex;align-items:center;justify-content:space-between">
      <p style="font-size:13px;color:var(--warning);font-weight:500">⚠ لم يتم تسجيل حضورك اليوم</p>
      <button class="btn btn-outline btn-sm" style="border-color:rgba(245,158,11,0.4);color:var(--warning);font-size:12px;height:28px" onclick="openAttendanceModal()">سجّل الآن</button>
    </div>`:''}

    <div style="max-width:896px;margin:0 auto;padding:16px 24px">
      <!-- Profile Summary -->
      <div style="display:flex;align-items:center;gap:16px;margin-bottom:24px" class="animate-fade-in">
        <div class="avatar avatar-xl">${emp.name.charAt(0)}</div>
        <div>
          <h1 class="font-bold" style="font-size:1.2rem">${sanitize(emp.name)}</h1>
          <p class="text-sm text-primary">${sanitize(emp.jobTitle)} — ${sanitize(emp.department)}</p>
          ${emp.code?`<code style="font-size:11px;font-family:Menlo,monospace;color:var(--muted-foreground);background:rgba(0,0,0,0.05);padding:2px 6px;border-radius:4px;margin-top:2px;display:inline-block">${emp.code}</code>`:''}
        </div>
      </div>

      <!-- Stats -->
      <div class="grid-3 mb-6">
        ${[{l:'مهام منتظرة',v:pendingCount,c:'text-warning'},{l:'مهام مكتملة',v:completedCount,c:'text-success'},{l:'ملفات مرفوعة',v:files.length,c:'text-primary'}]
          .map(s=>`<div class="card p-3 text-center animate-fade-in"><p class="${s.c} font-bold" style="font-size:1.4rem">${s.v}</p><p class="text-xs text-muted mt-1">${s.l}</p></div>`).join('')}
      </div>

      <!-- Tabs -->
      <div class="tabs-list" style="grid-template-columns:repeat(6,1fr);margin-bottom:16px">
        ${[['tasks','المهام','clipboard-list'],['chat','المراسلة','message-circle'],['salary','الراتب','banknote'],['files','ملفاتي','file-up'],['calculator','الحاسبة','calculator'],['empprofile','ملفي','user']]
          .map(([k,l,ic])=>`<button class="tab-trigger ${empPortalTab===k?'active':''}" onclick="switchEmpPortalTab('${k}')">
            <i data-lucide="${ic}" style="width:14px;height:14px"></i><span style="display:none">${l}</span>
          </button>`).join('')}
      </div>

      <!-- Tab Content -->
      <div id="emp-portal-tab-content">
        ${renderEmpPortalTab(empId,empPortalTab,tasks,salaries,files,latestSalary)}
      </div>
    </div>
  </div>`;

  lucide.createIcons();

  if(!empCheckedInToday) {
    setTimeout(()=>openAttendanceModal(),800);
  }

  if(empPortalInterval){clearInterval(empPortalInterval);empPortalInterval=null;}
  if(empPortalTab==='chat'){
    empPortalInterval=setInterval(()=>{
      const el=document.getElementById('emp-portal-chat-msgs');
      if(!el){clearInterval(empPortalInterval);return;}
      el.innerHTML=renderChatMessages(empId);el.scrollTop=el.scrollHeight;lucide.createIcons();
    },3000);
  }
}

function renderEmpPortalTab(empId,tab,tasks,salaries,files,latestSalary) {
  const emp=getEmployees().find(e=>String(e.id)===String(empId));
  if(tab==='tasks') return `<div class="space-y-3 animate-fade-in">
    ${tasks.length===0?`<div class="card p-8 text-center text-muted"><i data-lucide="clipboard-list" style="width:40px;height:40px;opacity:0.2;display:block;margin:0 auto 12px"></i><p>لا توجد مهام مسندة إليك</p></div>`
    :tasks.map(t=>`<div class="card p-4 animate-fade-in" style="transition:all 0.2s">
      <div style="display:flex;align-items:start;justify-content:space-between;gap:16px">
        <div style="flex:1">
          <p class="font-semibold">${sanitize(t.title)}</p>
          ${t.description?`<p class="text-sm text-muted mt-1">${sanitize(t.description)}</p>`:''}
          <div style="display:flex;align-items:center;gap:8px;margin-top:8px">
            ${t.dueDate?`<span class="text-xs text-muted flex items-center gap-1"><i data-lucide="calendar" style="width:11px;height:11px"></i>${t.dueDate}</span>`:''}
            <span class="text-xs font-medium ${t.priority==='عالية'?'text-destructive':t.priority==='متوسطة'?'text-warning':'text-muted'}">${t.priority}</span>
          </div>
        </div>
        <div style="display:flex;flex-direction:column;align-items:flex-end;gap:8px;flex-shrink:0">
          <span class="badge ${statusBadgeClass(t.status)}">${t.status}</span>
          ${t.status!=='مكتملة'?`<button class="btn btn-outline btn-sm text-success" style="border-color:rgba(34,197,94,0.3);font-size:11px" onclick="empCompleteTask(${t.id})">
            <i data-lucide="check-circle-2" style="width:11px;height:11px"></i> إنهاء</button>`:''}
        </div>
      </div>
    </div>`).join('')}
  </div>`;

  if(tab==='chat') return `<div class="card animate-fade-in" style="height:450px;display:flex;flex-direction:column">
    <div style="padding:12px 16px;border-bottom:1px solid var(--border);flex-shrink:0">
      <p class="text-sm font-semibold flex items-center gap-2"><i data-lucide="message-circle" style="width:14px;height:14px;color:var(--primary)"></i>المراسلة مع الإدارة</p>
    </div>
    <div id="emp-portal-chat-msgs" style="flex:1;overflow-y:auto;padding:16px;display:flex;flex-direction:column;gap:10px">
      ${renderEmpChatMessages(empId)}
    </div>
    <form onsubmit="empSendMsg(event,'${empId}')" style="padding:12px;border-top:1px solid var(--border);display:flex;gap:8px;flex-shrink:0">
      <input class="input flex-1" id="emp-portal-chat-input" placeholder="اكتب رسالتك للإدارة..." />
      <button type="submit" class="btn btn-primary btn-icon"><i data-lucide="send" style="width:14px;height:14px"></i></button>
    </form>
  </div>`;

  if(tab==='salary') return `<div class="animate-fade-in">
    ${latestSalary?`<div class="card p-5 mb-4" style="border-color:rgba(59,130,246,0.2);background:rgba(59,130,246,0.03)">
      <p class="text-sm font-semibold text-primary mb-3">آخر راتب — ${latestSalary.month}</p>
      <div class="grid-2">
        <div><p class="text-xs text-muted">الراتب الأساسي</p><p class="font-bold" style="font-size:1.2rem">${latestSalary.basic.toLocaleString()} ج.م</p></div>
        <div><p class="text-xs text-muted">البدلات</p><p class="font-semibold text-success">+${latestSalary.allowances.toLocaleString()}</p></div>
        <div><p class="text-xs text-muted">الخصومات</p><p class="font-semibold text-destructive">-${latestSalary.deductions.toLocaleString()}</p></div>
        <div><p class="text-xs text-muted">الصافي</p><p class="font-bold text-primary" style="font-size:1.3rem">${latestSalary.net.toLocaleString()} ج.م</p></div>
      </div>
      <span class="badge mt-3 ${latestSalary.status==='مدفوع'?'badge-success':'badge-warning'}">${latestSalary.status}</span>
    </div>`:''}
    ${salaries.length===0?`<div class="card p-8 text-center text-muted"><i data-lucide="banknote" style="width:40px;height:40px;opacity:0.2;display:block;margin:0 auto 12px"></i><p>لا توجد سجلات رواتب بعد</p></div>`:`
    <div class="card overflow-hidden">
      <div class="table-wrapper">
        <table><thead><tr><th>الشهر</th><th>الأساسي</th><th>البدلات</th><th>الخصومات</th><th>الصافي</th><th>الحالة</th></tr></thead>
        <tbody>${[...salaries].sort((a,b)=>b.month.localeCompare(a.month)).map(s=>`<tr>
          <td class="font-medium">${s.month}</td><td>${s.basic.toLocaleString()}</td>
          <td class="text-success">+${s.allowances.toLocaleString()}</td><td class="text-destructive">-${s.deductions.toLocaleString()}</td>
          <td class="font-bold text-primary">${s.net.toLocaleString()}</td>
          <td><span class="badge ${s.status==='مدفوع'?'badge-success':'badge-warning'}">${s.status}</span></td>
        </tr>`).join('')}</tbody></table>
      </div>
    </div>`}
  </div>`;

  if(tab==='files') return `<div class="animate-fade-in">
    <div class="dropzone mb-4" id="emp-dropzone" onclick="document.getElementById('emp-file-input').click()"
      ondragover="event.preventDefault();this.classList.add('dragging')"
      ondragleave="this.classList.remove('dragging')"
      ondrop="event.preventDefault();this.classList.remove('dragging');handleEmpFilesDrop(event.dataTransfer.files,'${empId}')">
      <i data-lucide="upload" style="width:32px;height:32px;margin:0 auto 8px;display:block;color:var(--muted-foreground)"></i>
      <p class="text-sm text-muted">اسحب الملفات هنا أو انقر للاختيار</p>
      <p class="text-xs text-muted mt-1">الحد الأقصى 20 ميجابايت</p>
    </div>
    <input type="file" id="emp-file-input" multiple style="display:none" onchange="handleEmpFilesInput(event,'${empId}')" />
    ${files.length===0?`<div class="card p-6 text-center text-muted"><i data-lucide="file-up" style="width:40px;height:40px;opacity:0.2;display:block;margin:0 auto 12px"></i><p>لا توجد ملفات مرفوعة</p></div>`
    :files.map(f=>`<div class="card p-3 flex items-center gap-3 mb-2">
      <div style="width:36px;height:36px;background:rgba(59,130,246,0.1);border-radius:8px;display:flex;align-items:center;justify-content:center;flex-shrink:0">
        <span style="font-size:9px;font-weight:700;color:var(--primary)">${f.type}</span>
      </div>
      <div style="flex:1;min-width:0">
        <p class="text-sm font-medium truncate">${sanitize(f.name)}</p>
        <p class="text-xs text-muted">${formatBytes(f.size||0)} — ${f.uploadDate} ${f.uploadTime}</p>
      </div>
      <button class="btn btn-ghost btn-icon-sm text-destructive" onclick="empDeleteFile('${f.id}','${empId}')"><i data-lucide="trash-2" style="width:12px;height:12px"></i></button>
    </div>`).join('')}
  </div>`;

  if(tab==='calculator') return `<div class="card p-6 animate-fade-in">
    <div style="text-align:center;margin-bottom:16px">
      <i data-lucide="calculator" style="width:32px;height:32px;color:var(--primary);display:block;margin:0 auto 8px"></i>
      <p class="font-semibold">الحاسبة</p>
      <p class="text-sm text-muted">حاسبة متعددة العمليات</p>
    </div>
    <button class="btn btn-primary w-full" onclick="openCalculator()"><i data-lucide="calculator" style="width:14px;height:14px"></i> فتح الحاسبة</button>
  </div>`;

  // empprofile tab
  return `<div class="card p-6 animate-fade-in">
    <div style="display:flex;align-items:center;gap:16px;margin-bottom:16px">
      <div class="avatar avatar-xl">${emp.name.charAt(0)}</div>
      <div><h2 class="font-bold" style="font-size:1.2rem">${sanitize(emp.name)}</h2><p class="text-primary">${sanitize(emp.jobTitle)}</p>
        ${emp.code?`<code style="font-size:12px;font-family:Menlo,monospace;color:var(--muted-foreground);background:var(--muted);padding:2px 8px;border-radius:4px;margin-top:4px;display:inline-block">كود الموظف: ${emp.code}</code>`:''}
      </div>
    </div>
    <div class="grid-2">
      ${[['القسم',emp.department],['المسمى',emp.jobTitle],['البريد',emp.email,true],['الهاتف',emp.phone,true],['تاريخ الانضمام',emp.joinDate||'—']]
        .map(([l,v,ltr])=>`<div style="padding:12px;background:rgba(0,0,0,0.02);border-radius:8px">
          <p class="text-xs text-muted">${l}</p>
          <p class="font-medium mt-1 truncate" ${ltr?'dir="ltr"':''}>${sanitize(String(v||'—'))}</p>
        </div>`).join('')}
    </div>
  </div>`;
}

function switchEmpPortalTab(tab) {
  empPortalTab=tab;
  if(empPortalInterval){clearInterval(empPortalInterval);empPortalInterval=null;}
  renderEmployeePortal();
}

function renderEmpChatMessages(empId) {
  const chats=getChats();
  const msgs=(chats[String(empId)]||[]);
  const emp=getEmployees().find(e=>String(e.id)===String(empId));
  if(msgs.length===0) return `<p class="text-center text-muted text-sm" style="padding:32px 0">لا توجد رسائل بعد</p>`;
  return msgs.map(m=>{
    const isMe=!m.isFromAdmin;
    return `<div style="display:flex;justify-content:${isMe?'flex-start':'flex-end'}">
      <div class="${isMe?'bubble bubble-admin':'bubble bubble-employee'}">
        ${m.mediaType==='image'&&m.mediaUrl?`<img src="${m.mediaUrl}" alt="صورة" style="max-width:100%;max-height:160px;border-radius:8px" onerror="this.style.display='none'" />${m.message?`<p style="margin-top:4px;font-size:12px">${sanitize(m.message)}</p>`:''}`
        :m.mediaType==='link'&&m.mediaUrl?`<a href="${m.mediaUrl}" target="_blank" rel="noopener" style="display:flex;align-items:center;gap:6px">🔗 ${sanitize(m.message||m.mediaUrl)}</a>`
        :`<p>${sanitize(m.message)}</p>`}
        <p class="bubble-time">${new Date(m.createdAt).toLocaleTimeString('ar-SA',{hour:'2-digit',minute:'2-digit'})}</p>
      </div>
    </div>`;
  }).join('');
}

function empSendMsg(e,empId) {
  e.preventDefault();
  const inp=document.getElementById('emp-portal-chat-input');
  if(!inp||!inp.value.trim())return;
  const msg={id:newId(),message:inp.value.trim(),isFromAdmin:false,createdAt:new Date().toISOString(),mediaType:'text'};
  const chats=getChats();
  if(!chats[String(empId)])chats[String(empId)]=[];
  chats[String(empId)].push(msg);setChats(chats);
  inp.value='';
  const el=document.getElementById('emp-portal-chat-msgs');
  if(el){el.innerHTML=renderEmpChatMessages(empId);el.scrollTop=el.scrollHeight;lucide.createIcons();}
}

function empCompleteTask(taskId) {
  const tasks=getTasks();const i=tasks.findIndex(t=>t.id===taskId);
  if(i>=0){tasks[i].status='مكتملة';setTasks(tasks);showToast('تم تحديث حالة المهمة');renderEmployeePortal();}
}

function handleEmpFilesInput(e,empId) {
  Array.from(e.target.files).forEach(f=>uploadEmpFile(f,empId));
  e.target.value='';
}

function handleEmpFilesDrop(fileList,empId) {
  Array.from(fileList).forEach(f=>uploadEmpFile(f,empId));
}

function uploadEmpFile(file,empId) {
  if(file.size>20*1024*1024){showToast('الملف كبير جداً','الحد الأقصى 20 ميجابايت','destructive');return;}
  const reader=new FileReader();
  reader.onload=ev=>{
    const dataUrl=ev.target.result;
    const ext=file.name.split('.').pop()?.toUpperCase()||'ملف';
    const now=new Date();
    const rec={id:newId(),employeeId:String(empId),name:file.name,type:ext,size:file.size,
      uploadDate:now.toLocaleDateString('ar-SA'),uploadTime:now.toLocaleTimeString('ar-SA',{hour:'2-digit',minute:'2-digit'}),dataUrl};
    const allFiles=getEmpFiles();allFiles.push(rec);setEmpFiles(allFiles);
    showToast('تم رفع الملف',`${file.name} — ${formatBytes(file.size)}`);
    renderEmployeePortal();
  };
  reader.onerror=()=>showToast('فشل قراءة الملف','','destructive');
  reader.readAsDataURL(file);
}

function empDeleteFile(fileId,empId) {
  setEmpFiles(getEmpFiles().filter(f=>String(f.id)!==String(fileId)));
  showToast('تم حذف الملف','','destructive');renderEmployeePortal();
}

function formatBytes(n) {
  if(n<1024)return`${n} B`;if(n<1048576)return`${(n/1024).toFixed(1)} KB`;
  return`${(n/1048576).toFixed(1)} MB`;
}

// Attendance Modal
function openAttendanceModal() {
  const auth=getAuth();
  const emp=getEmployees().find(e=>String(e.id)===String(auth.employeeId));
  if(!emp)return;
  document.getElementById('att-greeting').textContent=`مرحباً ${emp.name}!`;
  document.getElementById('att-date').textContent=todayAr();
  document.getElementById('attendance-modal').classList.remove('hidden');
  selectAttStatus('حاضر');
}

function closeAttendanceModal() {
  document.getElementById('attendance-modal').classList.add('hidden');
}

function selectAttStatus(s) {
  empAttStatus=s;
  document.querySelectorAll('.att-status-btn').forEach(b=>{
    b.style.transform=''; b.style.opacity='1';
    if(b.dataset.status===s){b.style.transform='scale(1.04)';b.style.opacity='1';}
  });
}

function confirmAttendance() {
  const auth=getAuth();
  const empId=auth.employeeId||'';
  const emp=getEmployees().find(e=>String(e.id)===String(empId));
  if(!emp)return;
  const now=new Date();
  const record={id:newId(),employeeId:String(empId),employeeName:emp.name,jobTitle:emp.jobTitle,
    department:emp.department,date:todayStr(),
    dateFormatted:todayAr(),time:nowTime(),timeFormatted:nowTimeAr(),status:empAttStatus};
  const att=getAttendance();att.push(record);setAttendance(att);
  closeAttendanceModal();
  showToast(`✓ تم تسجيل ${empAttStatus==='حاضر'?'حضورك':empAttStatus}`,nowTimeAr());
  renderEmployeePortal();
}

// ══════════════════════════════════════════════
// INITIALIZATION
// ══════════════════════════════════════════════
document.addEventListener('DOMContentLoaded', function() {
  // Apply saved theme
  applyTheme();

  // Init lucide icons
  lucide.createIcons();

  // Fix login tab visibility (default both hidden except admin)
  document.getElementById('login-employee-tab').style.display = 'none';

  // Check auth
  const auth = getAuth();
  if (auth.isAuthenticated) {
    if (auth.role === 'admin') {
      showMainApp();
    } else if (auth.role === 'employee') {
      showEmployeePortal();
    }
  }
});

// Keyboard shortcuts
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') {
    closeModal();
    closeCalculator();
  }
});
