import { Hono } from 'hono'
import { baseHead, BRAND } from '../layout'

type Bindings = { DB: D1Database }

export const adminRoutes = new Hono<{ Bindings: Bindings }>()

adminRoutes.get('/', (c) => {
  return c.html(`<!DOCTYPE html>
<html lang="ko">
<head>
  ${baseHead('관리자 대시보드')}
</head>
<body class="bg-gray-50 text-gray-800">
  <!-- Admin Nav -->
  <nav class="bg-navy-900 border-b border-white/10">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-14">
      <div class="flex items-center gap-3">
        <div class="w-8 h-8 gradient-orange rounded-lg flex items-center justify-center"><i class="fas fa-bolt text-white text-xs"></i></div>
        <span class="text-white font-bold">다쏜다 Admin</span>
      </div>
      <div class="flex items-center gap-4">
        <a href="/" class="text-gray-400 hover:text-white text-sm"><i class="fas fa-external-link-alt mr-1"></i>사이트 보기</a>
        <button onclick="loadStats()" class="text-gray-400 hover:text-white text-sm"><i class="fas fa-sync-alt mr-1"></i>새로고침</button>
      </div>
    </div>
  </nav>

  <div class="max-w-7xl mx-auto px-4 sm:px-6 py-8">
    <!-- Stats Cards -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      <div class="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
        <div class="flex items-center justify-between mb-2">
          <span class="text-gray-500 text-sm">총 리드</span>
          <div class="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center"><i class="fas fa-users text-blue-500 text-sm"></i></div>
        </div>
        <p id="stat-total-leads" class="text-3xl font-black text-navy-900">-</p>
      </div>
      <div class="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
        <div class="flex items-center justify-between mb-2">
          <span class="text-gray-500 text-sm">상담 신청</span>
          <div class="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center"><i class="fas fa-headset text-orange-500 text-sm"></i></div>
        </div>
        <p id="stat-consultations" class="text-3xl font-black text-navy-900">-</p>
      </div>
      <div class="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
        <div class="flex items-center justify-between mb-2">
          <span class="text-gray-500 text-sm">대기 중</span>
          <div class="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center"><i class="fas fa-clock text-red-500 text-sm"></i></div>
        </div>
        <p id="stat-pending" class="text-3xl font-black text-navy-900">-</p>
      </div>
      <div class="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
        <div class="flex items-center justify-between mb-2">
          <span class="text-gray-500 text-sm">전환율</span>
          <div class="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center"><i class="fas fa-chart-line text-green-500 text-sm"></i></div>
        </div>
        <p id="stat-conversion" class="text-3xl font-black text-navy-900">-</p>
      </div>
    </div>

    <!-- Funnel Pipeline -->
    <div class="bg-white rounded-xl p-6 border border-gray-100 shadow-sm mb-8">
      <h3 class="font-bold text-navy-900 mb-4"><i class="fas fa-filter text-brand-orange mr-2"></i>퍼널 파이프라인</h3>
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-4" id="pipeline">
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

    <div class="grid lg:grid-cols-2 gap-8">
      <!-- Recent Consultations -->
      <div class="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
        <h3 class="font-bold text-navy-900 mb-4"><i class="fas fa-headset text-brand-orange mr-2"></i>최근 상담 신청</h3>
        <div id="consultations-list" class="space-y-3 max-h-96 overflow-y-auto">
          <p class="text-gray-400 text-sm text-center py-4">로딩 중...</p>
        </div>
      </div>

      <!-- Recent Leads -->
      <div class="bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
        <h3 class="font-bold text-navy-900 mb-4"><i class="fas fa-users text-brand-orange mr-2"></i>최근 리드</h3>
        <div id="leads-list" class="space-y-3 max-h-96 overflow-y-auto">
          <p class="text-gray-400 text-sm text-center py-4">로딩 중...</p>
        </div>
      </div>
    </div>

    <!-- Page Performance -->
    <div class="bg-white rounded-xl p-6 border border-gray-100 shadow-sm mt-8">
      <h3 class="font-bold text-navy-900 mb-4"><i class="fas fa-file-alt text-brand-orange mr-2"></i>페이지별 성과</h3>
      <div id="pages-list" class="overflow-x-auto">
        <p class="text-gray-400 text-sm text-center py-4">로딩 중...</p>
      </div>
    </div>
  </div>

  <script>
    const stageLabels = {cold:'Cold',warm:'Warm',hot:'Hot',sales_ready:'Sales Ready'};
    const statusLabels = {pending:'대기',contacted:'연락완료',completed:'완료',cancelled:'취소'};
    const statusColors = {pending:'yellow',contacted:'blue',completed:'green',cancelled:'gray'};

    async function loadStats() {
      try {
        const res = await fetch('/api/stats');
        const data = await res.json();

        document.getElementById('stat-total-leads').textContent = data.total_leads || 0;
        document.getElementById('stat-consultations').textContent = data.total_consultations || 0;
        document.getElementById('stat-pending').textContent = data.pending_consultations || 0;

        const conv = data.total_leads > 0 ? ((data.total_consultations / data.total_leads) * 100).toFixed(1) + '%' : '0%';
        document.getElementById('stat-conversion').textContent = conv;

        // Pipeline
        ['cold','warm','hot','sales_ready'].forEach(s => {
          const found = (data.by_stage || []).find(x => x.funnel_stage === s);
          const el = document.getElementById('stage-' + s);
          if(el) el.textContent = found ? found.count : 0;
        });

        // Consultations
        const cList = document.getElementById('consultations-list');
        if (data.recent_consultations && data.recent_consultations.length > 0) {
          cList.innerHTML = data.recent_consultations.map(c => {
            const sc = statusColors[c.status] || 'gray';
            return '<div class="flex items-center gap-3 bg-gray-50 rounded-lg p-3">' +
              '<div class="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center"><i class="fas fa-user text-orange-500 text-sm"></i></div>' +
              '<div class="flex-1 min-w-0"><p class="font-medium text-navy-900 text-sm truncate">' + c.name + '</p><p class="text-gray-400 text-xs">' + c.phone + ' · ' + (c.region||'미지정') + ' · ' + (c.business_type||'미선택') + '</p></div>' +
              '<span class="bg-' + sc + '-100 text-' + sc + '-600 text-xs px-2 py-1 rounded-full font-medium">' + (statusLabels[c.status]||c.status) + '</span>' +
              '</div>';
          }).join('');
        } else {
          cList.innerHTML = '<p class="text-gray-400 text-sm text-center py-4">아직 상담 신청이 없습니다</p>';
        }

        // Leads
        const lList = document.getElementById('leads-list');
        if (data.recent_leads && data.recent_leads.length > 0) {
          lList.innerHTML = data.recent_leads.map(l => {
            const stageColor = {cold:'blue',warm:'yellow',hot:'orange',sales_ready:'red'}[l.funnel_stage] || 'gray';
            return '<div class="flex items-center gap-3 bg-gray-50 rounded-lg p-3">' +
              '<div class="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center"><i class="fas fa-user text-blue-500 text-sm"></i></div>' +
              '<div class="flex-1 min-w-0"><p class="font-medium text-navy-900 text-sm truncate">' + (l.name||l.email||'익명') + '</p><p class="text-gray-400 text-xs">점수: ' + l.lead_score + ' · ' + (l.source||'direct') + '</p></div>' +
              '<span class="bg-' + stageColor + '-100 text-' + stageColor + '-600 text-xs px-2 py-1 rounded-full font-medium">' + (stageLabels[l.funnel_stage]||l.funnel_stage) + '</span>' +
              '</div>';
          }).join('');
        } else {
          lList.innerHTML = '<p class="text-gray-400 text-sm text-center py-4">아직 리드가 없습니다</p>';
        }

        // Pages
        const pList = document.getElementById('pages-list');
        if (data.top_pages && data.top_pages.length > 0) {
          let html = '<table class="w-full text-sm"><thead><tr class="border-b border-gray-200"><th class="text-left py-2 px-3 text-gray-500 font-medium">페이지</th><th class="text-right py-2 px-3 text-gray-500 font-medium">방문수</th><th class="text-right py-2 px-3 text-gray-500 font-medium">CTA클릭</th><th class="text-right py-2 px-3 text-gray-500 font-medium">CTR</th></tr></thead><tbody>';
          data.top_pages.forEach(p => {
            const ctr = p.views > 0 ? ((p.clicks/p.views)*100).toFixed(1)+'%' : '0%';
            html += '<tr class="border-b border-gray-50 hover:bg-gray-50"><td class="py-2 px-3 font-medium text-navy-900">' + p.page_slug + '</td><td class="text-right py-2 px-3">' + p.views + '</td><td class="text-right py-2 px-3">' + (p.clicks||0) + '</td><td class="text-right py-2 px-3 font-bold text-brand-orange">' + ctr + '</td></tr>';
          });
          html += '</tbody></table>';
          pList.innerHTML = html;
        } else {
          pList.innerHTML = '<p class="text-gray-400 text-sm text-center py-4">아직 페이지 데이터가 없습니다</p>';
        }

      } catch(e) {
        console.error('Stats load failed:', e);
      }
    }

    loadStats();
    setInterval(loadStats, 30000);
  </script>
</body>
</html>`)
})