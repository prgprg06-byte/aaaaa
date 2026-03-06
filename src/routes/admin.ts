import { Hono } from 'hono'
import { baseHead, BRAND } from '../layout'

type Bindings = { DB: D1Database }

export const adminRoutes = new Hono<{ Bindings: Bindings }>()

// ─── 인증 설정 ─────────────────────────────────
const ADMIN_PASSWORD = 'dasonda2025!'  // 추후 환경변수로 이동 권장
const SESSION_TOKEN = 'dsnd_admin_sess_' + btoa(ADMIN_PASSWORD).slice(0, 16)
const COOKIE_NAME = 'dasonda_admin'
const SESSION_HOURS = 24

function isAuthenticated(c: any): boolean {
  const cookie = c.req.header('Cookie') || ''
  const match = cookie.match(new RegExp(`${COOKIE_NAME}=([^;]+)`))
  return match?.[1] === SESSION_TOKEN
}

function setAuthCookie(): string {
  return `${COOKIE_NAME}=${SESSION_TOKEN}; Path=/admin; HttpOnly; SameSite=Strict; Max-Age=${SESSION_HOURS * 3600}`
}

function clearAuthCookie(): string {
  return `${COOKIE_NAME}=; Path=/admin; HttpOnly; SameSite=Strict; Max-Age=0`
}

// ─── 로그인 페이지 ─────────────────────────────
adminRoutes.get('/login', (c) => {
  if (isAuthenticated(c)) return c.redirect('/admin')
  
  const error = c.req.query('error')
  return c.html(`<!DOCTYPE html>
<html lang="ko">
<head>
  ${baseHead('관리자 로그인')}
  <style>
    .login-bg { background: linear-gradient(135deg, #0F172A 0%, #1E3A5F 50%, #0F172A 100%); min-height: 100vh; }
  </style>
</head>
<body class="login-bg flex items-center justify-center p-4">
  <div class="w-full max-w-md">
    <div class="text-center mb-8">
      <div class="w-16 h-16 gradient-orange rounded-2xl flex items-center justify-center mx-auto mb-4">
        <i class="fas fa-bolt text-white text-2xl"></i>
      </div>
      <h1 class="text-2xl font-black text-white">다쏜다 Admin</h1>
      <p class="text-gray-400 text-sm mt-1">관리자 대시보드</p>
    </div>
    
    <div class="bg-white rounded-2xl p-8 shadow-2xl">
      ${error ? '<div class="bg-red-50 border border-red-200 text-red-600 text-sm rounded-lg p-3 mb-4 text-center"><i class="fas fa-exclamation-circle mr-1"></i>비밀번호가 올바르지 않습니다</div>' : ''}
      
      <form method="POST" action="/admin/login" class="space-y-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">관리자 비밀번호</label>
          <div class="relative">
            <input type="password" name="password" required autofocus
              placeholder="비밀번호를 입력하세요"
              class="w-full px-4 py-3 pl-11 rounded-xl border border-gray-300 focus:outline-none focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20">
            <i class="fas fa-lock absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"></i>
          </div>
        </div>
        <button type="submit" class="w-full gradient-orange text-white py-3 rounded-xl font-bold hover:opacity-90 transition">
          <i class="fas fa-sign-in-alt mr-2"></i>로그인
        </button>
      </form>
    </div>
    
    <p class="text-center text-gray-500 text-xs mt-6">© ${BRAND.name} 관리 시스템</p>
  </div>
</body>
</html>`)
})

// ─── 로그인 처리 ─────────────────────────────
adminRoutes.post('/login', async (c) => {
  const body = await c.req.parseBody()
  const password = body['password'] as string

  if (password === ADMIN_PASSWORD) {
    return new Response(null, {
      status: 302,
      headers: {
        'Location': '/admin',
        'Set-Cookie': setAuthCookie()
      }
    })
  }
  return c.redirect('/admin/login?error=1')
})

// ─── 로그아웃 ─────────────────────────────
adminRoutes.get('/logout', (c) => {
  return new Response(null, {
    status: 302,
    headers: {
      'Location': '/admin/login',
      'Set-Cookie': clearAuthCookie()
    }
  })
})

// ─── 인증 미들웨어 (이후 모든 /admin 경로 보호) ─────
adminRoutes.use('/*', async (c, next) => {
  const path = new URL(c.req.url).pathname
  if (path === '/admin/login') return next()
  
  if (!isAuthenticated(c)) {
    return c.redirect('/admin/login')
  }
  return next()
})

// ─── CSV 다운로드 API ─────────────────────────
adminRoutes.get('/download/leads', async (c) => {
  try {
    const leads = await c.env.DB.prepare(
      'SELECT id, name, email, phone, region, business_type, funnel_stage, lead_score, source, utm_source, utm_medium, utm_campaign, created_at, last_activity FROM leads ORDER BY created_at DESC'
    ).all()

    const headers = ['ID', '이름', '이메일', '연락처', '관심지역', '관심유형', '퍼널단계', '리드점수', '유입경로', 'UTM_Source', 'UTM_Medium', 'UTM_Campaign', '등록일', '최근활동']
    const rows = (leads?.results || []).map((r: any) => [
      r.id, r.name || '', r.email || '', r.phone || '', r.region || '', r.business_type || '',
      r.funnel_stage || '', r.lead_score || 0, r.source || '', r.utm_source || '',
      r.utm_medium || '', r.utm_campaign || '', r.created_at || '', r.last_activity || ''
    ])

    const BOM = '\uFEFF'
    const csv = BOM + [headers, ...rows].map(row => 
      row.map((cell: any) => `"${String(cell).replace(/"/g, '""')}"`).join(',')
    ).join('\n')

    const now = new Date().toISOString().slice(0, 10)
    return new Response(csv, {
      headers: {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': `attachment; filename="dasonda_leads_${now}.csv"`
      }
    })
  } catch (e) {
    return c.json({ error: 'CSV export failed' }, 500)
  }
})

adminRoutes.get('/download/consultations', async (c) => {
  try {
    const consults = await c.env.DB.prepare(
      'SELECT c.id, c.name, c.phone, c.email, c.region, c.business_type, c.preferred_type, c.message, c.status, c.created_at, l.lead_score, l.funnel_stage FROM consultations c LEFT JOIN leads l ON c.lead_id = l.id ORDER BY c.created_at DESC'
    ).all()

    const headers = ['ID', '이름', '연락처', '이메일', '관심지역', '관심유형', '상담방식', '메시지', '상태', '신청일', '리드점수', '퍼널단계']
    const statusMap: Record<string, string> = { pending: '대기', contacted: '연락완료', completed: '완료', cancelled: '취소' }
    const rows = (consults?.results || []).map((r: any) => [
      r.id, r.name || '', r.phone || '', r.email || '', r.region || '', r.business_type || '',
      r.preferred_type || '', r.message || '', statusMap[r.status] || r.status || '',
      r.created_at || '', r.lead_score || 0, r.funnel_stage || ''
    ])

    const BOM = '\uFEFF'
    const csv = BOM + [headers, ...rows].map(row =>
      row.map((cell: any) => `"${String(cell).replace(/"/g, '""')}"`).join(',')
    ).join('\n')

    const now = new Date().toISOString().slice(0, 10)
    return new Response(csv, {
      headers: {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': `attachment; filename="dasonda_consultations_${now}.csv"`
      }
    })
  } catch (e) {
    return c.json({ error: 'CSV export failed' }, 500)
  }
})

// ─── 관리자 대시보드 ─────────────────────────
adminRoutes.get('/', (c) => {
  return c.html(`<!DOCTYPE html>
<html lang="ko">
<head>
  ${baseHead('관리자 대시보드')}
  <style>
    .status-select { appearance: none; background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%236B7280' stroke-width='2'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E"); background-repeat: no-repeat; background-position: right 8px center; padding-right: 28px; }
    .toast { position: fixed; bottom: 24px; right: 24px; z-index: 9999; transform: translateY(100px); opacity: 0; transition: all 0.3s ease; }
    .toast.show { transform: translateY(0); opacity: 1; }
    .tab-active { border-bottom: 2px solid #F97316; color: #1E3A5F; font-weight: 700; }
    .tab-inactive { border-bottom: 2px solid transparent; color: #94A3B8; }
    .detail-row { display: none; }
    .detail-row.open { display: table-row; }
  </style>
</head>
<body class="bg-gray-50 text-gray-800">
  <!-- Admin Nav -->
  <nav class="bg-navy-900 border-b border-white/10 sticky top-0 z-50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-14">
      <div class="flex items-center gap-3">
        <div class="w-8 h-8 gradient-orange rounded-lg flex items-center justify-center"><i class="fas fa-bolt text-white text-xs"></i></div>
        <span class="text-white font-bold">다쏜다 Admin</span>
        <span class="text-gray-500 text-xs hidden sm:inline">| 관리자 대시보드</span>
      </div>
      <div class="flex items-center gap-2 sm:gap-4">
        <a href="/" target="_blank" class="text-gray-400 hover:text-white text-sm"><i class="fas fa-external-link-alt mr-1"></i><span class="hidden sm:inline">사이트</span></a>
        <button onclick="loadStats()" class="text-gray-400 hover:text-white text-sm"><i class="fas fa-sync-alt mr-1"></i><span class="hidden sm:inline">새로고침</span></button>
        <a href="/admin/logout" class="text-red-400 hover:text-red-300 text-sm"><i class="fas fa-sign-out-alt mr-1"></i><span class="hidden sm:inline">로그아웃</span></a>
      </div>
    </div>
  </nav>

  <div class="max-w-7xl mx-auto px-4 sm:px-6 py-6">
    <!-- Stats Cards -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      <div class="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
        <div class="flex items-center justify-between mb-2">
          <span class="text-gray-500 text-xs sm:text-sm">총 리드</span>
          <div class="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center"><i class="fas fa-users text-blue-500 text-sm"></i></div>
        </div>
        <p id="stat-total-leads" class="text-2xl sm:text-3xl font-black text-navy-900">-</p>
      </div>
      <div class="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
        <div class="flex items-center justify-between mb-2">
          <span class="text-gray-500 text-xs sm:text-sm">상담 신청</span>
          <div class="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center"><i class="fas fa-headset text-orange-500 text-sm"></i></div>
        </div>
        <p id="stat-consultations" class="text-2xl sm:text-3xl font-black text-navy-900">-</p>
      </div>
      <div class="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
        <div class="flex items-center justify-between mb-2">
          <span class="text-gray-500 text-xs sm:text-sm">대기 중</span>
          <div class="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center"><i class="fas fa-clock text-red-500 text-sm"></i></div>
        </div>
        <p id="stat-pending" class="text-2xl sm:text-3xl font-black text-navy-900">-</p>
      </div>
      <div class="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
        <div class="flex items-center justify-between mb-2">
          <span class="text-gray-500 text-xs sm:text-sm">전환율</span>
          <div class="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center"><i class="fas fa-chart-line text-green-500 text-sm"></i></div>
        </div>
        <p id="stat-conversion" class="text-2xl sm:text-3xl font-black text-navy-900">-</p>
      </div>
    </div>

    <!-- Funnel Pipeline -->
    <div class="bg-white rounded-xl p-5 border border-gray-100 shadow-sm mb-6">
      <h3 class="font-bold text-navy-900 mb-4 text-sm"><i class="fas fa-filter text-brand-orange mr-2"></i>퍼널 파이프라인</h3>
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div class="bg-blue-50 rounded-xl p-4 text-center border border-blue-100">
          <p class="text-blue-500 text-xs font-bold mb-1">COLD</p>
          <p id="stage-cold" class="text-2xl font-black text-navy-900">-</p>
          <p class="text-gray-400 text-xs">인지 단계</p>
        </div>
        <div class="bg-yellow-50 rounded-xl p-4 text-center border border-yellow-100">
          <p class="text-yellow-600 text-xs font-bold mb-1">WARM</p>
          <p id="stage-warm" class="text-2xl font-black text-navy-900">-</p>
          <p class="text-gray-400 text-xs">관심 단계</p>
        </div>
        <div class="bg-orange-50 rounded-xl p-4 text-center border border-orange-100">
          <p class="text-orange-500 text-xs font-bold mb-1">HOT</p>
          <p id="stage-hot" class="text-2xl font-black text-navy-900">-</p>
          <p class="text-gray-400 text-xs">검토 단계</p>
        </div>
        <div class="bg-red-50 rounded-xl p-4 text-center border border-red-100">
          <p class="text-red-500 text-xs font-bold mb-1">SALES READY</p>
          <p id="stage-sales_ready" class="text-2xl font-black text-navy-900">-</p>
          <p class="text-gray-400 text-xs">전환 단계</p>
        </div>
      </div>
    </div>

    <!-- Tabs -->
    <div class="flex gap-6 border-b border-gray-200 mb-6">
      <button onclick="switchTab('consultations')" id="tab-consultations" class="pb-3 text-sm tab-active transition">
        <i class="fas fa-headset mr-1"></i>상담 신청
      </button>
      <button onclick="switchTab('leads')" id="tab-leads" class="pb-3 text-sm tab-inactive transition">
        <i class="fas fa-users mr-1"></i>리드 목록
      </button>
      <button onclick="switchTab('pages')" id="tab-pages" class="pb-3 text-sm tab-inactive transition">
        <i class="fas fa-file-alt mr-1"></i>페이지 성과
      </button>
    </div>

    <!-- Consultations Tab -->
    <div id="panel-consultations" class="tab-panel">
      <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-4">
        <div class="flex items-center gap-3">
          <h3 class="font-bold text-navy-900 text-sm">상담 신청 목록</h3>
          <select id="filter-status" onchange="loadStats()" class="text-xs border border-gray-200 rounded-lg px-3 py-1.5 bg-white focus:outline-none focus:border-brand-orange">
            <option value="">전체 상태</option>
            <option value="pending">대기</option>
            <option value="contacted">연락완료</option>
            <option value="completed">완료</option>
            <option value="cancelled">취소</option>
          </select>
        </div>
        <a href="/admin/download/consultations" class="bg-green-500 hover:bg-green-600 text-white text-xs px-4 py-2 rounded-lg font-medium transition inline-flex items-center gap-1.5">
          <i class="fas fa-file-csv"></i>CSV 다운로드
        </a>
      </div>
      <div class="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <div class="overflow-x-auto">
          <table class="w-full text-sm" id="consultations-table">
            <thead>
              <tr class="bg-gray-50 border-b border-gray-100">
                <th class="text-left py-3 px-4 text-gray-500 font-medium text-xs">이름</th>
                <th class="text-left py-3 px-4 text-gray-500 font-medium text-xs">연락처</th>
                <th class="text-left py-3 px-4 text-gray-500 font-medium text-xs hidden md:table-cell">지역</th>
                <th class="text-left py-3 px-4 text-gray-500 font-medium text-xs hidden md:table-cell">유형</th>
                <th class="text-left py-3 px-4 text-gray-500 font-medium text-xs hidden lg:table-cell">상담방식</th>
                <th class="text-left py-3 px-4 text-gray-500 font-medium text-xs">상태</th>
                <th class="text-left py-3 px-4 text-gray-500 font-medium text-xs hidden sm:table-cell">신청일</th>
                <th class="text-center py-3 px-4 text-gray-500 font-medium text-xs">상세</th>
              </tr>
            </thead>
            <tbody id="consultations-body">
              <tr><td colspan="8" class="text-center py-8 text-gray-400 text-sm">로딩 중...</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- Leads Tab -->
    <div id="panel-leads" class="tab-panel hidden">
      <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-4">
        <h3 class="font-bold text-navy-900 text-sm">리드 목록</h3>
        <a href="/admin/download/leads" class="bg-green-500 hover:bg-green-600 text-white text-xs px-4 py-2 rounded-lg font-medium transition inline-flex items-center gap-1.5">
          <i class="fas fa-file-csv"></i>CSV 다운로드
        </a>
      </div>
      <div class="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <div class="overflow-x-auto">
          <table class="w-full text-sm">
            <thead>
              <tr class="bg-gray-50 border-b border-gray-100">
                <th class="text-left py-3 px-4 text-gray-500 font-medium text-xs">이름</th>
                <th class="text-left py-3 px-4 text-gray-500 font-medium text-xs">이메일</th>
                <th class="text-left py-3 px-4 text-gray-500 font-medium text-xs hidden md:table-cell">연락처</th>
                <th class="text-left py-3 px-4 text-gray-500 font-medium text-xs hidden md:table-cell">지역</th>
                <th class="text-left py-3 px-4 text-gray-500 font-medium text-xs">점수</th>
                <th class="text-left py-3 px-4 text-gray-500 font-medium text-xs">단계</th>
                <th class="text-left py-3 px-4 text-gray-500 font-medium text-xs hidden sm:table-cell">유입</th>
                <th class="text-left py-3 px-4 text-gray-500 font-medium text-xs hidden lg:table-cell">등록일</th>
              </tr>
            </thead>
            <tbody id="leads-body">
              <tr><td colspan="8" class="text-center py-8 text-gray-400 text-sm">로딩 중...</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- Pages Tab -->
    <div id="panel-pages" class="tab-panel hidden">
      <div class="flex items-center justify-between mb-4">
        <h3 class="font-bold text-navy-900 text-sm">페이지별 성과</h3>
      </div>
      <div class="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <div class="overflow-x-auto">
          <table class="w-full text-sm">
            <thead>
              <tr class="bg-gray-50 border-b border-gray-100">
                <th class="text-left py-3 px-4 text-gray-500 font-medium text-xs">페이지</th>
                <th class="text-right py-3 px-4 text-gray-500 font-medium text-xs">방문수</th>
                <th class="text-right py-3 px-4 text-gray-500 font-medium text-xs">CTA 클릭</th>
                <th class="text-right py-3 px-4 text-gray-500 font-medium text-xs">CTR</th>
              </tr>
            </thead>
            <tbody id="pages-body">
              <tr><td colspan="4" class="text-center py-8 text-gray-400 text-sm">로딩 중...</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>

  <!-- Toast notification -->
  <div id="toast" class="toast bg-white rounded-xl shadow-lg border border-gray-100 px-5 py-3 flex items-center gap-3">
    <div id="toast-icon" class="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center"><i class="fas fa-check text-green-500 text-sm"></i></div>
    <p id="toast-msg" class="text-sm font-medium text-navy-900">저장되었습니다</p>
  </div>

  <script>
    // ─── State ─────────────────────────────
    let statsData = null;
    const stageLabels = { cold:'Cold', warm:'Warm', hot:'Hot', sales_ready:'Sales Ready' };
    const stageColors = { cold:'blue', warm:'yellow', hot:'orange', sales_ready:'red' };
    const statusLabels = { pending:'대기', contacted:'연락완료', completed:'완료', cancelled:'취소' };
    const statusBg = { pending:'bg-yellow-100 text-yellow-700', contacted:'bg-blue-100 text-blue-700', completed:'bg-green-100 text-green-700', cancelled:'bg-gray-100 text-gray-500' };
    const typeLabels = { online:'온라인', offline:'오프라인', phone:'전화' };

    // ─── Tab switching ─────────────────────
    function switchTab(name) {
      ['consultations','leads','pages'].forEach(t => {
        document.getElementById('panel-' + t).classList.toggle('hidden', t !== name);
        document.getElementById('tab-' + t).className = t === name ? 'pb-3 text-sm tab-active transition' : 'pb-3 text-sm tab-inactive transition';
      });
    }

    // ─── Toast ─────────────────────────────
    function showToast(msg, isError = false) {
      const toast = document.getElementById('toast');
      const icon = document.getElementById('toast-icon');
      const text = document.getElementById('toast-msg');
      icon.innerHTML = isError 
        ? '<i class="fas fa-times text-red-500 text-sm"></i>' 
        : '<i class="fas fa-check text-green-500 text-sm"></i>';
      icon.className = isError 
        ? 'w-8 h-8 bg-red-100 rounded-full flex items-center justify-center' 
        : 'w-8 h-8 bg-green-100 rounded-full flex items-center justify-center';
      text.textContent = msg;
      toast.classList.add('show');
      setTimeout(() => toast.classList.remove('show'), 3000);
    }

    // ─── Status change ─────────────────────
    async function changeStatus(id, newStatus) {
      try {
        const res = await fetch('/api/consultation/' + id, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ status: newStatus })
        });
        const data = await res.json();
        if (data.success) {
          showToast(statusLabels[newStatus] + '(으)로 변경되었습니다');
          loadStats();
        } else {
          showToast('변경 실패', true);
        }
      } catch(e) {
        showToast('네트워크 오류', true);
      }
    }

    // ─── Toggle detail row ─────────────────
    function toggleDetail(id) {
      const row = document.getElementById('detail-' + id);
      if (row) row.classList.toggle('open');
    }

    // ─── Date formatter ────────────────────
    function fmtDate(d) {
      if (!d) return '-';
      const dt = new Date(d);
      return dt.toLocaleDateString('ko-KR', { month:'short', day:'numeric' }) + ' ' + dt.toLocaleTimeString('ko-KR', { hour:'2-digit', minute:'2-digit' });
    }
    function fmtDateShort(d) {
      if (!d) return '-';
      return new Date(d).toLocaleDateString('ko-KR', { month:'short', day:'numeric' });
    }

    // ─── Load Stats ────────────────────────
    async function loadStats() {
      try {
        const res = await fetch('/api/stats');
        statsData = await res.json();

        // Summary cards
        document.getElementById('stat-total-leads').textContent = statsData.total_leads || 0;
        document.getElementById('stat-consultations').textContent = statsData.total_consultations || 0;
        document.getElementById('stat-pending').textContent = statsData.pending_consultations || 0;
        const conv = statsData.total_leads > 0 
          ? ((statsData.total_consultations / statsData.total_leads) * 100).toFixed(1) + '%' 
          : '0%';
        document.getElementById('stat-conversion').textContent = conv;

        // Pipeline
        ['cold','warm','hot','sales_ready'].forEach(s => {
          const found = (statsData.by_stage || []).find(x => x.funnel_stage === s);
          const el = document.getElementById('stage-' + s);
          if (el) el.textContent = found ? found.count : 0;
        });

        // Render all tabs
        renderConsultations();
        renderLeads();
        renderPages();
      } catch(e) {
        console.error('Stats load failed:', e);
      }
    }

    // ─── Render: Consultations ─────────────
    function renderConsultations() {
      const filter = document.getElementById('filter-status').value;
      const body = document.getElementById('consultations-body');
      let list = statsData?.recent_consultations || [];
      if (filter) list = list.filter(c => c.status === filter);

      if (list.length === 0) {
        body.innerHTML = '<tr><td colspan="8" class="text-center py-8 text-gray-400 text-sm">데이터가 없습니다</td></tr>';
        return;
      }

      body.innerHTML = list.map(c => {
        const sc = statusBg[c.status] || 'bg-gray-100 text-gray-500';
        return \`<tr class="border-b border-gray-50 hover:bg-gray-50/50 cursor-pointer" onclick="toggleDetail(\${c.id})">
          <td class="py-3 px-4 font-medium text-navy-900">\${c.name}</td>
          <td class="py-3 px-4 text-gray-600"><a href="tel:\${c.phone}" class="hover:text-brand-orange" onclick="event.stopPropagation()">\${c.phone}</a></td>
          <td class="py-3 px-4 text-gray-500 hidden md:table-cell">\${c.region || '-'}</td>
          <td class="py-3 px-4 text-gray-500 hidden md:table-cell">\${c.business_type || '-'}</td>
          <td class="py-3 px-4 text-gray-500 hidden lg:table-cell">\${typeLabels[c.preferred_type] || c.preferred_type || '-'}</td>
          <td class="py-3 px-4">
            <select onchange="changeStatus(\${c.id}, this.value); event.stopPropagation();" class="status-select text-xs rounded-lg px-2 py-1.5 border-0 font-medium cursor-pointer \${sc}">
              <option value="pending" \${c.status==='pending'?'selected':''}>⏳ 대기</option>
              <option value="contacted" \${c.status==='contacted'?'selected':''}>📞 연락완료</option>
              <option value="completed" \${c.status==='completed'?'selected':''}>✅ 완료</option>
              <option value="cancelled" \${c.status==='cancelled'?'selected':''}>❌ 취소</option>
            </select>
          </td>
          <td class="py-3 px-4 text-gray-400 text-xs hidden sm:table-cell">\${fmtDate(c.created_at)}</td>
          <td class="py-3 px-4 text-center"><i class="fas fa-chevron-down text-gray-300 text-xs"></i></td>
        </tr>
        <tr id="detail-\${c.id}" class="detail-row bg-blue-50/30">
          <td colspan="8" class="px-4 py-4">
            <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
              <div><span class="text-gray-400 block mb-0.5">이메일</span><span class="text-navy-900 font-medium">\${c.email || '-'}</span></div>
              <div><span class="text-gray-400 block mb-0.5">상담 방식</span><span class="text-navy-900 font-medium">\${typeLabels[c.preferred_type] || '-'}</span></div>
              <div><span class="text-gray-400 block mb-0.5">관심 유형</span><span class="text-navy-900 font-medium">\${c.business_type || '-'}</span></div>
              <div><span class="text-gray-400 block mb-0.5">신청일시</span><span class="text-navy-900 font-medium">\${fmtDate(c.created_at)}</span></div>
              \${c.message ? '<div class="sm:col-span-2 lg:col-span-4"><span class="text-gray-400 block mb-0.5">메시지</span><span class="text-navy-900 font-medium bg-white rounded-lg px-3 py-2 block border border-gray-100">' + c.message + '</span></div>' : ''}
            </div>
          </td>
        </tr>\`;
      }).join('');
    }

    // ─── Render: Leads ─────────────────────
    function renderLeads() {
      const body = document.getElementById('leads-body');
      const list = statsData?.recent_leads || [];

      if (list.length === 0) {
        body.innerHTML = '<tr><td colspan="8" class="text-center py-8 text-gray-400 text-sm">아직 리드가 없습니다</td></tr>';
        return;
      }

      body.innerHTML = list.map(l => {
        const sc = stageColors[l.funnel_stage] || 'gray';
        const scoreBg = l.lead_score >= 80 ? 'bg-red-100 text-red-700' : l.lead_score >= 50 ? 'bg-orange-100 text-orange-700' : l.lead_score >= 20 ? 'bg-yellow-100 text-yellow-700' : 'bg-gray-100 text-gray-600';
        return \`<tr class="border-b border-gray-50 hover:bg-gray-50/50">
          <td class="py-3 px-4 font-medium text-navy-900">\${l.name || '익명'}</td>
          <td class="py-3 px-4 text-gray-600">\${l.email || '-'}</td>
          <td class="py-3 px-4 text-gray-500 hidden md:table-cell">\${l.phone || '-'}</td>
          <td class="py-3 px-4 text-gray-500 hidden md:table-cell">\${l.region || '-'}</td>
          <td class="py-3 px-4"><span class="\${scoreBg} text-xs px-2 py-1 rounded-full font-bold">\${l.lead_score}</span></td>
          <td class="py-3 px-4"><span class="bg-\${sc}-100 text-\${sc}-600 text-xs px-2 py-1 rounded-full font-medium">\${stageLabels[l.funnel_stage] || l.funnel_stage}</span></td>
          <td class="py-3 px-4 text-gray-400 text-xs hidden sm:table-cell">\${l.source || 'direct'}</td>
          <td class="py-3 px-4 text-gray-400 text-xs hidden lg:table-cell">\${fmtDateShort(l.created_at)}</td>
        </tr>\`;
      }).join('');
    }

    // ─── Render: Pages ─────────────────────
    function renderPages() {
      const body = document.getElementById('pages-body');
      const list = statsData?.top_pages || [];

      if (list.length === 0) {
        body.innerHTML = '<tr><td colspan="4" class="text-center py-8 text-gray-400 text-sm">아직 페이지 데이터가 없습니다</td></tr>';
        return;
      }

      body.innerHTML = list.map(p => {
        const ctr = p.views > 0 ? ((p.clicks / p.views) * 100).toFixed(1) + '%' : '0%';
        return \`<tr class="border-b border-gray-50 hover:bg-gray-50/50">
          <td class="py-3 px-4 font-medium text-navy-900">\${p.page_slug}</td>
          <td class="text-right py-3 px-4 text-gray-600">\${p.views.toLocaleString()}</td>
          <td class="text-right py-3 px-4 text-gray-600">\${(p.clicks || 0).toLocaleString()}</td>
          <td class="text-right py-3 px-4 font-bold text-brand-orange">\${ctr}</td>
        </tr>\`;
      }).join('');
    }

    // ─── Init ──────────────────────────────
    loadStats();
    setInterval(loadStats, 30000);
  </script>
</body>
</html>`)
})
