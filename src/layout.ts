// Shared layout and components for all landing pages

export const BRAND = {
  name: '다쏜다',
  tagline: '창업의 모든 것',
  primary: '#1E3A5F',     // Navy
  accent: '#F97316',       // Orange
  accentHover: '#EA580C',
  light: '#F0F7FF',
  dark: '#0F172A',
  gray: '#64748B',
  success: '#10B981',
  white: '#FFFFFF',
  phone: '1688-2533',
  kakao: 'dasonda_startup',
}

export const LP_DATA = [
  { slug: 'lp01', num: '01', title: '4개월 만에 200호점! 다쏜다 창업, 왜 이렇게 빠르게 성장했을까?', stage: 'tofu' },
  { slug: 'lp02', num: '02', title: '왜 다쏜다인가? 다른 곳과 뭐가 다를까요 (5가지 차이)', stage: 'tofu' },
  { slug: 'lp03', num: '03', title: '첫 달에 4,700만원요? 실제 점주님의 생생한 후기', stage: 'tofu' },
  { slug: 'lp04', num: '04', title: '매장 없이, 부업으로도 됩니다! 직장인 월350만·육아맘 월240만 실제 후기', stage: 'tofu' },
  { slug: 'lp05', num: '05', title: '다쏜다의 5대 수익원 - 고객 1명 = 수익 5배', stage: 'tofu' },
  { slug: 'lp06', num: '06', title: '이미 사업 중이신가요? 겸업으로 추가 수익 만들기', stage: 'tofu' },
  { slug: 'lp07', num: '07', title: '첫 달 문의 50건+! 본사 마케팅 지원의 힘', stage: 'mofu' },
  { slug: 'lp08', num: '08', title: '본사가 함께합니다 - 교육·마케팅·행정 전폭 지원', stage: 'mofu' },
  { slug: 'lp09', num: '09', title: '매장 없이 집에서 월 980만원? 온라인 비대면 창업', stage: 'mofu' },
  { slug: 'lp10', num: '10', title: '7일이면 오픈! 빠른 창업의 비밀', stage: 'mofu' },
  { slug: 'lp11', num: '11', title: '내 상권은 나만의 것! 다쏜다 상권보호 시스템', stage: 'mofu' },
  { slug: 'lp12', num: '12', title: '통신 경험 제로에서 첫달 4,700만원! 수원다 점주 후기', stage: 'mofu' },
  { slug: 'lp13', num: '13', title: '직장 다니면서 월 350만원? 부업 점주님 실제 후기', stage: 'mofu' },
  { slug: 'lp14', num: '14', title: '온라인/오프라인으로 창업상담 신청 가능합니다', stage: 'bofu' },
  { slug: 'lp15', num: '15', title: '한 고객에게 3번 팔기! 크로스셀링 수익 극대화', stage: 'bofu' },
  { slug: 'lp16', num: '16', title: '앱 하나로 다 되더라고요 - 다쏜다 전용 시스템', stage: 'bofu' },
  { slug: 'lp17', num: '17', title: '200호점 돌파! 멈추지 않는 다쏜다의 성장 스토리', stage: 'bofu' },
  { slug: 'lp18', num: '18', title: '인기 지역 마감 임박! 빠른 결정이 기회입니다', stage: 'post' },
  { slug: 'lp19', num: '19', title: '199만원이면 도전할 만하다 - 최저 리스크 창업', stage: 'post' },
  { slug: 'lp20', num: '20', title: '다쏜다 창업 총정리 - 199만원 올인원 패키지의 모든 것', stage: 'post' },
]

const stageLabel = (stage: string) => {
  const map: Record<string, string> = {
    tofu: 'STEP 1: 왜 지금 다쏜다여야 하는가',
    mofu: 'STEP 2: 진짜 되는 구조인지 데이터로 확인',
    bofu: 'STEP 3: 리스크 최소화하고 시작하는 법',
    post: 'STEP 4: 당신의 상권, 지금 선점하세요'
  }
  return map[stage] || ''
}

const stageColor = (stage: string) => {
  const map: Record<string, string> = {
    tofu: '#3B82F6', mofu: '#F59E0B', bofu: '#EF4444', post: '#10B981'
  }
  return map[stage] || '#64748B'
}

export function baseHead(title: string) {
  return `
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${title} | 다쏜다 창업</title>
    <meta name="description" content="${title} - 다쏜다 창업 퍼널형 홈페이지">
    <script src="https://cdn.tailwindcss.com"></script>
    <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css" rel="stylesheet">
    <link href="https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet">
    <script>
      tailwind.config = {
        theme: {
          extend: {
            colors: {
              navy: { 50:'#F0F7FF', 100:'#E0EFFF', 200:'#B8D4FE', 500:'#1E3A5F', 600:'#17304F', 700:'#0F2440', 800:'#0A1929', 900:'#0F172A' },
              brand: { orange:'#F97316', 'orange-hover':'#EA580C' }
            },
            fontFamily: { sans: ['Noto Sans KR','sans-serif'] }
          }
        }
      }
    </script>
    <style>
      * { font-family: 'Noto Sans KR', sans-serif; }
      .animate-fade-in { animation: fadeIn 0.6s ease-out; }
      .animate-slide-up { animation: slideUp 0.6s ease-out; }
      .animate-slide-left { animation: slideLeft 0.5s ease-out; }
      @keyframes fadeIn { from{opacity:0} to{opacity:1} }
      @keyframes slideUp { from{opacity:0;transform:translateY(30px)} to{opacity:1;transform:translateY(0)} }
      @keyframes slideLeft { from{opacity:0;transform:translateX(30px)} to{opacity:1;transform:translateX(0)} }
      .gradient-navy { background: linear-gradient(135deg, #0F172A 0%, #1E3A5F 100%); }
      .gradient-orange { background: linear-gradient(135deg, #F97316 0%, #EA580C 100%); }
      .glass { background: rgba(255,255,255,0.1); backdrop-filter: blur(10px); border: 1px solid rgba(255,255,255,0.2); }
      .card-hover { transition: all 0.3s ease; }
      .card-hover:hover { transform: translateY(-4px); box-shadow: 0 12px 40px rgba(30,58,95,0.15); }
      .cta-pulse { animation: pulse 2s infinite; }
      @keyframes pulse { 0%,100%{box-shadow:0 0 0 0 rgba(249,115,22,0.4)} 50%{box-shadow:0 0 0 12px rgba(249,115,22,0)} }
      .floating { animation: floating 3s ease-in-out infinite; }
      @keyframes floating { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
      .nav-blur { background: rgba(15,23,42,0.92); backdrop-filter: blur(20px); }
      .progress-bar { transition: width 1s ease-in-out; }
      ::-webkit-scrollbar { width:6px } ::-webkit-scrollbar-track { background:#f1f5f9 } ::-webkit-scrollbar-thumb { background:#94a3b8; border-radius:3px }
    </style>
  `
}

export function navbar(currentSlug?: string) {
  return `
  <nav class="nav-blur fixed top-0 left-0 right-0 z-50 border-b border-white/10">
    <div class="max-w-7xl mx-auto px-4 sm:px-6">
      <div class="flex items-center justify-between h-16">
        <a href="/" class="flex items-center gap-2">
          <div class="w-9 h-9 gradient-orange rounded-lg flex items-center justify-center">
            <i class="fas fa-bolt text-white text-sm"></i>
          </div>
          <span class="text-white font-bold text-lg tracking-tight">다쏜다</span>
          <span class="text-gray-400 text-sm hidden sm:inline">창업</span>
        </a>
        <div class="hidden md:flex items-center gap-5">
          <a href="/lp03" class="text-gray-300 hover:text-white text-sm transition group relative">
            <span>💰 수익 인증</span>
            <span class="absolute -bottom-5 left-0 text-[10px] text-green-400 opacity-0 group-hover:opacity-100 transition whitespace-nowrap">평균 2분 소요</span>
          </a>
          <a href="/lp12" class="text-gray-300 hover:text-white text-sm transition group relative">
            <span>⭐ 점주 후기</span>
            <span class="absolute -bottom-5 left-0 text-[10px] text-green-400 opacity-0 group-hover:opacity-100 transition whitespace-nowrap">오늘 34명이 상담 신청</span>
          </a>
          <a href="/lp19" class="text-gray-300 hover:text-white text-sm transition group relative">
            <span>🔥 창업 조건</span>
            <span class="absolute -bottom-5 left-0 text-[10px] text-yellow-400 opacity-0 group-hover:opacity-100 transition whitespace-nowrap">⚠️ 인기 지역 마감 임박</span>
          </a>
          <a href="/lp20" class="text-gray-300 hover:text-white text-sm transition">📋 전체보기</a>
          <a href="/lp14" class="gradient-orange text-white px-5 py-2 rounded-full text-sm font-semibold hover:opacity-90 transition cta-pulse">
            <i class="fas fa-paper-plane mr-1"></i>지금 상담 신청
          </a>
        </div>
        <button onclick="document.getElementById('mobile-menu').classList.toggle('hidden')" class="md:hidden text-white">
          <i class="fas fa-bars text-xl"></i>
        </button>
      </div>
      <div id="mobile-menu" class="hidden md:hidden pb-4 border-t border-white/10 mt-2 pt-4">
        <div class="flex flex-col gap-2">
          <a href="/lp03" class="text-gray-300 hover:text-white text-sm py-2 flex justify-between items-center">
            <span>💰 수익 인증</span>
            <span class="text-[10px] text-green-400">평균 2분 소요</span>
          </a>
          <a href="/lp12" class="text-gray-300 hover:text-white text-sm py-2 flex justify-between items-center">
            <span>⭐ 점주 후기</span>
            <span class="text-[10px] text-green-400">오늘 34명이 상담 신청</span>
          </a>
          <a href="/lp19" class="text-gray-300 hover:text-white text-sm py-2 flex justify-between items-center">
            <span>🔥 창업 조건</span>
            <span class="text-[10px] text-yellow-400">⚠️ 인기 지역 마감 임박</span>
          </a>
          <a href="/lp20" class="text-gray-300 hover:text-white text-sm py-2">📋 전체보기</a>
          <a href="/lp14" class="gradient-orange text-white px-5 py-2.5 rounded-full text-sm font-semibold text-center mt-2">
            <i class="fas fa-paper-plane mr-1"></i>지금 상담 신청
          </a>
        </div>
      </div>
    </div>
  </nav>`
}

export function floatingCTA() {
  return `
  <div class="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
    <a href="/lp14" class="gradient-orange text-white w-14 h-14 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform cta-pulse" title="무료 상담 신청">
      <i class="fas fa-headset text-xl"></i>
    </a>
    <a href="tel:${BRAND.phone}" class="bg-navy-500 text-white w-14 h-14 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform" title="전화 상담">
      <i class="fas fa-phone-alt text-xl"></i>
    </a>
  </div>`
}

export function footer() {
  return `
  <footer class="gradient-navy text-gray-400 pt-16 pb-8">
    <div class="max-w-7xl mx-auto px-4 sm:px-6">
      <div class="grid md:grid-cols-4 gap-10 mb-12">
        <div class="md:col-span-1">
          <div class="flex items-center gap-2 mb-4">
            <div class="w-9 h-9 gradient-orange rounded-lg flex items-center justify-center">
              <i class="fas fa-bolt text-white text-sm"></i>
            </div>
            <span class="text-white font-bold text-lg">다쏜다 창업</span>
          </div>
          <p class="text-sm leading-relaxed">통신 창업의 새로운 기준.<br>본사와 함께 빠르게 성장하세요.</p>
        </div>
        <div>
          <h4 class="text-white font-semibold mb-4 text-sm">왜 다쏜다인가</h4>
          <ul class="space-y-2 text-sm">
            <li><a href="/lp03" class="hover:text-white transition">💰 수익 구조의 비밀</a></li>
            <li><a href="/lp01" class="hover:text-white transition">200호점 성장 비결</a></li>
            <li><a href="/lp05" class="hover:text-white transition">5대 수익원</a></li>
            <li><a href="/lp04" class="hover:text-white transition">무점포 창업</a></li>
          </ul>
        </div>
        <div>
          <h4 class="text-white font-semibold mb-4 text-sm">데이터로 확인</h4>
          <ul class="space-y-2 text-sm">
            <li><a href="/lp12" class="hover:text-white transition">⭐ 점주 수익 후기</a></li>
            <li><a href="/lp13" class="hover:text-white transition">부업 점주 후기</a></li>
            <li><a href="/lp09" class="hover:text-white transition">월 980만원 사례</a></li>
            <li><a href="/lp20" class="hover:text-white transition">전체 보기</a></li>
          </ul>
        </div>
        <div>
          <h4 class="text-white font-semibold mb-4 text-sm">상담 신청</h4>
          <ul class="space-y-2 text-sm">
            <li><a href="/lp14" class="hover:text-white transition">무료 상담 신청</a></li>
            <li><a href="tel:${BRAND.phone}" class="hover:text-white transition"><i class="fas fa-phone-alt mr-1"></i>${BRAND.phone}</a></li>
          </ul>
          <div class="mt-4 flex gap-3">
            <a href="#" class="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-brand-orange transition"><i class="fab fa-instagram text-white"></i></a>
            <a href="#" class="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-brand-orange transition"><i class="fab fa-youtube text-white"></i></a>
            <a href="#" class="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-brand-orange transition"><i class="fas fa-comment text-white"></i></a>
          </div>
        </div>
      </div>
      <div class="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p class="text-xs">&copy; 2026 다쏜다 창업. All rights reserved.</p>
        <div class="flex gap-4 text-xs">
          <a href="#" class="hover:text-white transition">개인정보처리방침</a>
          <a href="#" class="hover:text-white transition">이용약관</a>
          <a href="/admin" class="hover:text-white transition"><i class="fas fa-lock text-[10px] mr-0.5"></i>관리자</a>
        </div>
      </div>
    </div>
  </footer>`
}

export function sectionCTA(text: string = '무료 창업 상담 받기', sub: string = '지금 바로 전문 상담사와 1:1 상담을 받아보세요') {
  return `
  <section class="py-20 gradient-orange relative overflow-hidden">
    <div class="absolute inset-0 opacity-10">
      <div class="absolute top-10 left-10 w-40 h-40 border-2 border-white rounded-full"></div>
      <div class="absolute bottom-10 right-10 w-60 h-60 border-2 border-white rounded-full"></div>
    </div>
    <div class="max-w-3xl mx-auto text-center px-4 relative z-10">
      <h2 class="text-3xl md:text-4xl font-bold text-white mb-4">${text}</h2>
      <p class="text-white/80 mb-8 text-lg">${sub}</p>
      <a href="/lp14" class="inline-flex items-center gap-2 bg-white text-brand-orange px-8 py-4 rounded-full text-lg font-bold hover:bg-gray-100 transition shadow-xl">
        <i class="fas fa-paper-plane"></i>
        무료 상담 신청하기
      </a>
      <p class="text-white/60 text-sm mt-4"><i class="fas fa-clock mr-1"></i>평균 응답시간 30분 이내</p>
    </div>
  </section>`
}

export function nextPageBanner(nextSlug: string, nextTitle: string) {
  return `
  <section class="py-12 bg-navy-50">
    <div class="max-w-4xl mx-auto px-4 text-center">
      <p class="text-gray-500 text-sm mb-2">다음 이야기</p>
      <a href="/${nextSlug}" class="group inline-flex items-center gap-3 text-navy-500 hover:text-brand-orange transition">
        <span class="text-xl md:text-2xl font-bold">${nextTitle}</span>
        <i class="fas fa-arrow-right text-xl group-hover:translate-x-2 transition-transform"></i>
      </a>
    </div>
  </section>`
}

export function trackingScript(pageSlug: string, funnelStage: string) {
  return `
  <script>
    (function(){
      const leadId = localStorage.getItem('dasonda_lead_id');
      fetch('/api/track', {
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify({page_slug:'${pageSlug}',funnel_stage:'${funnelStage}',lead_id:leadId?parseInt(leadId):null,referrer:document.referrer})
      }).catch(()=>{});
    })();
    function trackCTA(slug){
      const leadId=localStorage.getItem('dasonda_lead_id');
      fetch('/api/cta-click',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({page_slug:slug,lead_id:leadId?parseInt(leadId):null})}).catch(()=>{});
    }
  </script>`
}

export function pageLayout(title: string, slug: string, stage: string, content: string, nextSlug?: string, nextTitle?: string) {
  return `<!DOCTYPE html>
<html lang="ko">
<head>
  ${baseHead(title)}
</head>
<body class="bg-white text-gray-800">
  ${navbar(slug)}
  <main class="pt-16">
    ${content}
    ${sectionCTA()}
    ${nextSlug && nextTitle ? nextPageBanner(nextSlug, nextTitle) : ''}
  </main>
  ${footer()}
  ${floatingCTA()}
  ${trackingScript(slug, stage)}
</body>
</html>`
}