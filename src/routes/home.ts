import { baseHead, navbar, footer, floatingCTA, trackingScript, LP_DATA, BRAND } from '../layout'

export function homePage() {
  return `<!DOCTYPE html>
<html lang="ko">
<head>
  ${baseHead('다쏜다 창업 - 퍼널형 홈페이지')}
</head>
<body class="bg-white text-gray-800">
  ${navbar()}
  <main class="pt-16">
    <!-- Hero -->
    <section class="gradient-navy relative overflow-hidden min-h-[90vh] flex items-center">
      <div class="absolute inset-0 opacity-5">
        <div class="absolute top-20 left-20 w-96 h-96 bg-brand-orange rounded-full blur-3xl"></div>
        <div class="absolute bottom-20 right-20 w-72 h-72 bg-blue-500 rounded-full blur-3xl"></div>
      </div>
      <div class="max-w-7xl mx-auto px-4 sm:px-6 py-20 relative z-10">
        <div class="grid md:grid-cols-2 gap-12 items-center">
          <div class="animate-fade-in">
            <div class="inline-flex items-center gap-2 bg-brand-orange/20 text-brand-orange px-4 py-1.5 rounded-full text-sm font-medium mb-6">
              <i class="fas fa-fire"></i> 4개월 만에 200호점 돌파!
            </div>
            <h1 class="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight mb-6">
              다쏜다 창업,<br>
              <span class="text-brand-orange">왜 이렇게 빠르게</span><br>
              성장했을까?
            </h1>
            <p class="text-gray-300 text-lg md:text-xl mb-8 leading-relaxed">
              전국 200+ 점주님이 선택한<br>
              <strong class="text-white">본사 지원형 통신 창업</strong> 시스템
            </p>
            <div class="flex flex-col sm:flex-row gap-4">
              <a href="/lp14" class="gradient-orange text-white px-8 py-4 rounded-full text-lg font-bold hover:opacity-90 transition shadow-xl cta-pulse text-center">
                <i class="fas fa-paper-plane mr-2"></i>내 상황에서 가능한지 상담받기
              </a>
              <a href="/lp03" class="glass text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-white/20 transition text-center">
                <i class="fas fa-book mr-2"></i>어떤 구조인지 먼저 보기
              </a>
            </div>
            <div class="mt-6 flex flex-wrap items-center gap-4 text-sm">
              <span class="text-green-400"><i class="fas fa-check-circle mr-1"></i>초기비용 199만원</span>
              <span class="text-green-400"><i class="fas fa-check-circle mr-1"></i>7일 오픈</span>
              <span class="text-green-400"><i class="fas fa-check-circle mr-1"></i>본사 전폭 지원</span>
            </div>
            <div class="mt-3 flex flex-wrap items-center gap-4 text-xs text-gray-500">
              <span><i class="fas fa-users mr-1 text-brand-orange"></i>오늘 <strong class="text-gray-300">34명</strong>이 상담 신청</span>
              <span><i class="fas fa-clock mr-1 text-brand-orange"></i>평균 <strong class="text-gray-300">2분</strong> 소요</span>
              <span><i class="fas fa-map-marker-alt mr-1 text-yellow-400"></i><strong class="text-yellow-300">인기 지역 마감 임박</strong></span>
            </div>
          </div>
          <div class="animate-slide-up hidden md:block">
            <div class="relative">
              <div class="bg-white/10 backdrop-blur rounded-3xl p-8 border border-white/20">
                <div class="space-y-4">
                  <div class="flex items-center gap-4 bg-white/10 rounded-xl p-4">
                    <div class="w-12 h-12 gradient-orange rounded-xl flex items-center justify-center"><i class="fas fa-store text-white"></i></div>
                    <div><p class="text-white font-semibold">매장형 창업</p><p class="text-gray-400 text-sm">오프라인 매장 운영</p></div>
                    <span class="ml-auto text-brand-orange font-bold">인기</span>
                  </div>
                  <div class="flex items-center gap-4 bg-white/10 rounded-xl p-4">
                    <div class="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center"><i class="fas fa-laptop text-blue-400"></i></div>
                    <div><p class="text-white font-semibold">비대면 창업</p><p class="text-gray-400 text-sm">집에서 온라인 운영</p></div>
                    <span class="ml-auto text-blue-400 font-bold">NEW</span>
                  </div>
                  <div class="flex items-center gap-4 bg-white/10 rounded-xl p-4">
                    <div class="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center"><i class="fas fa-briefcase text-green-400"></i></div>
                    <div><p class="text-white font-semibold">겸업 창업</p><p class="text-gray-400 text-sm">기존 사업 + 부수익</p></div>
                  </div>
                </div>
              </div>
              <div class="absolute -top-4 -right-4 bg-green-500 text-white px-4 py-2 rounded-full text-sm font-bold floating">
                <i class="fas fa-chart-line mr-1"></i>200호점+
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Stats Bar -->
    <section class="bg-white py-8 border-b">
      <div class="max-w-7xl mx-auto px-4 sm:px-6">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div class="card-hover p-4">
            <p class="text-3xl md:text-4xl font-black text-brand-orange">200+</p>
            <p class="text-gray-500 text-sm mt-1">개설 매장</p>
          </div>
          <div class="card-hover p-4">
            <p class="text-3xl md:text-4xl font-black text-navy-500">4,700<span class="text-lg">만원</span></p>
            <p class="text-gray-500 text-sm mt-1">첫 달 최고 매출</p>
          </div>
          <div class="card-hover p-4">
            <p class="text-3xl md:text-4xl font-black text-navy-500">7<span class="text-lg">일</span></p>
            <p class="text-gray-500 text-sm mt-1">오픈까지 소요</p>
          </div>
          <div class="card-hover p-4">
            <p class="text-3xl md:text-4xl font-black text-navy-500">199<span class="text-lg">만원</span></p>
            <p class="text-gray-500 text-sm mt-1">초기 창업비용</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 🔥 인기 콘텐츠 (수익 인증 + 후기) 상단 배치 -->
    <section class="py-16 bg-gradient-to-b from-navy-900 to-navy-500 relative overflow-hidden">
      <div class="absolute inset-0 opacity-5">
        <div class="absolute top-10 right-10 w-60 h-60 bg-brand-orange rounded-full blur-3xl"></div>
      </div>
      <div class="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div class="text-center mb-12">
          <span class="inline-block bg-yellow-400/20 text-yellow-400 px-4 py-1.5 rounded-full text-sm font-bold mb-4">
            <i class="fas fa-trophy mr-1"></i>실제 점주 수익 인증
          </span>
          <h2 class="text-3xl md:text-4xl font-black text-white mb-3">진짜 되는 구조인지,<br class="md:hidden"> <span class="text-brand-orange">숫자로 확인하세요</span></h2>
          <p class="text-gray-400">가장 많이 본 콘텐츠 TOP 4</p>
        </div>
        <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          <!-- 수익 인증 1 -->
          <a href="/lp03" class="card-hover bg-white/10 backdrop-blur rounded-2xl p-6 border border-white/10 block group">
            <div class="flex items-center gap-2 mb-3">
              <span class="bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded">🔥 HOT</span>
              <span class="text-yellow-400 text-xs">조회 2,847</span>
            </div>
            <h4 class="font-bold text-white group-hover:text-brand-orange transition leading-snug mb-2">첫 달 매출 4,700만원?<br>다쏜다 수익 구조의 비밀</h4>
            <p class="text-gray-400 text-xs mb-3">통신 경험 제로에서 어떻게 이 매출이 가능했는지</p>
            <span class="text-brand-orange text-sm font-semibold inline-flex items-center gap-1">어떤 구조인지 먼저 보기 <i class="fas fa-arrow-right text-xs"></i></span>
          </a>
          <!-- 수익 인증 2 -->
          <a href="/lp12" class="card-hover bg-white/10 backdrop-blur rounded-2xl p-6 border border-white/10 block group">
            <div class="flex items-center gap-2 mb-3">
              <span class="bg-brand-orange text-white text-[10px] font-bold px-2 py-0.5 rounded">⭐ 후기</span>
              <span class="text-yellow-400 text-xs">조회 2,153</span>
            </div>
            <h4 class="font-bold text-white group-hover:text-brand-orange transition leading-snug mb-2">통신 경험 제로에서<br>첫달 4,700만원!</h4>
            <p class="text-gray-400 text-xs mb-3">수원 점주의 실제 후기와 성공 비결</p>
            <span class="text-brand-orange text-sm font-semibold inline-flex items-center gap-1">진짜 사례 확인하기 <i class="fas fa-arrow-right text-xs"></i></span>
          </a>
          <!-- 수익 인증 3 -->
          <a href="/lp09" class="card-hover bg-white/10 backdrop-blur rounded-2xl p-6 border border-white/10 block group">
            <div class="flex items-center gap-2 mb-3">
              <span class="bg-green-500 text-white text-[10px] font-bold px-2 py-0.5 rounded">💰 수익</span>
              <span class="text-yellow-400 text-xs">조회 1,928</span>
            </div>
            <h4 class="font-bold text-white group-hover:text-brand-orange transition leading-snug mb-2">매장 없이 집에서<br>월 980만원!</h4>
            <p class="text-gray-400 text-xs mb-3">비대면 온라인 창업으로 달성한 실제 수익</p>
            <span class="text-brand-orange text-sm font-semibold inline-flex items-center gap-1">진짜 사례 확인하기 <i class="fas fa-arrow-right text-xs"></i></span>
          </a>
          <!-- 수익 인증 4 -->
          <a href="/lp13" class="card-hover bg-white/10 backdrop-blur rounded-2xl p-6 border border-white/10 block group">
            <div class="flex items-center gap-2 mb-3">
              <span class="bg-blue-500 text-white text-[10px] font-bold px-2 py-0.5 rounded">👔 부업</span>
              <span class="text-yellow-400 text-xs">조회 1,674</span>
            </div>
            <h4 class="font-bold text-white group-hover:text-brand-orange transition leading-snug mb-2">직장 다니면서<br>월 350만원!</h4>
            <p class="text-gray-400 text-xs mb-3">퇴근 후 2시간 투자로 만든 부업 수입</p>
            <span class="text-brand-orange text-sm font-semibold inline-flex items-center gap-1">진짜 사례 확인하기 <i class="fas fa-arrow-right text-xs"></i></span>
          </a>
        </div>
        <div class="text-center mt-8">
          <p class="text-gray-500 text-xs"><i class="fas fa-users mr-1"></i>오늘 <strong class="text-white">34명</strong>이 상담 신청했습니다 · <i class="fas fa-clock ml-2 mr-1"></i>상담 소요시간 평균 <strong class="text-white">2분</strong></p>
        </div>
      </div>
    </section>

    <!-- Funnel Navigation: STEP 1~4 -->
    <section class="py-20 bg-gray-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6">
        <div class="text-center mb-16">
          <span class="inline-block bg-brand-orange/10 text-brand-orange px-4 py-1.5 rounded-full text-sm font-medium mb-4">FUNNEL STEP</span>
          <h2 class="text-3xl md:text-4xl font-black text-navy-900 mb-4">당신에게 맞는 단계부터 시작하세요</h2>
          <p class="text-gray-500 text-lg">각 단계를 클릭하면 상세 페이지로 이동합니다</p>
        </div>

        <!-- STEP 1 -->
        <div class="mb-14">
          <div class="flex items-center gap-3 mb-3">
            <div class="w-10 h-10 bg-blue-500 rounded-xl flex items-center justify-center"><span class="text-white font-black text-sm">01</span></div>
            <div>
              <h3 class="text-xl font-bold text-navy-900">STEP 1: 왜 지금 다쏜다여야 하는가</h3>
            </div>
            <div class="flex-1 h-px bg-blue-200"></div>
          </div>
          <p class="text-gray-500 text-sm mb-5 ml-[52px]">시장 변화와 다쏜다만의 차별점을 확인하세요</p>
          <div class="grid md:grid-cols-3 gap-4">
            ${LP_DATA.filter(p => p.stage === 'tofu').map(p => `
            <a href="/${p.slug}" class="card-hover bg-white rounded-xl p-6 border border-gray-100 block group">
              <div class="flex items-start gap-3">
                <span class="text-blue-500 font-black text-lg">${p.num}</span>
                <div>
                  <h4 class="font-bold text-navy-900 group-hover:text-brand-orange transition leading-snug">${p.title}</h4>
                  <span class="text-blue-500 text-sm mt-2 inline-flex items-center gap-1 font-medium">어떤 구조인지 먼저 보기 <i class="fas fa-arrow-right text-xs"></i></span>
                </div>
              </div>
            </a>`).join('')}
          </div>
          <p class="text-gray-400 text-xs mt-3 ml-[52px]"><i class="fas fa-clock mr-1 text-brand-orange"></i>평균 2분 소요 · <i class="fas fa-users ml-2 mr-1 text-green-500"></i>오늘 34명이 상담 신청</p>
        </div>

        <!-- STEP 2 -->
        <div class="mb-14">
          <div class="flex items-center gap-3 mb-3">
            <div class="w-10 h-10 bg-yellow-500 rounded-xl flex items-center justify-center"><span class="text-white font-black text-sm">02</span></div>
            <div>
              <h3 class="text-xl font-bold text-navy-900">STEP 2: 진짜 되는 구조인지 데이터로 확인</h3>
            </div>
            <div class="flex-1 h-px bg-yellow-200"></div>
          </div>
          <p class="text-gray-500 text-sm mb-5 ml-[52px]">실제 점주 후기와 본사 지원 데이터를 확인하세요</p>
          <div class="grid md:grid-cols-3 lg:grid-cols-4 gap-4">
            ${LP_DATA.filter(p => p.stage === 'mofu').map(p => `
            <a href="/${p.slug}" class="card-hover bg-white rounded-xl p-6 border border-gray-100 block group ${p.slug === 'lp12' || p.slug === 'lp13' ? 'ring-2 ring-yellow-300' : ''}">
              <div class="flex items-start gap-3">
                <span class="text-yellow-500 font-black text-lg">${p.num}</span>
                <div>
                  ${p.slug === 'lp12' || p.slug === 'lp13' ? '<span class="text-[10px] bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded font-bold mb-1 inline-block">⭐ 인기</span>' : ''}
                  <h4 class="font-bold text-navy-900 group-hover:text-brand-orange transition leading-snug">${p.title}</h4>
                  <span class="text-yellow-600 text-sm mt-2 inline-flex items-center gap-1 font-medium">진짜 사례 확인하기 <i class="fas fa-arrow-right text-xs"></i></span>
                </div>
              </div>
            </a>`).join('')}
          </div>
          <p class="text-gray-400 text-xs mt-3 ml-[52px]"><i class="fas fa-users mr-1 text-green-500"></i>오늘 34명이 상담 신청 · <i class="fas fa-star ml-2 mr-1 text-yellow-500"></i>점주 만족도 94%</p>
        </div>

        <!-- STEP 3 -->
        <div class="mb-14">
          <div class="flex items-center gap-3 mb-3">
            <div class="w-10 h-10 bg-red-500 rounded-xl flex items-center justify-center"><span class="text-white font-black text-sm">03</span></div>
            <div>
              <h3 class="text-xl font-bold text-navy-900">STEP 3: 리스크 최소화하고 시작하는 법</h3>
            </div>
            <div class="flex-1 h-px bg-red-200"></div>
          </div>
          <p class="text-gray-500 text-sm mb-5 ml-[52px]">구체적인 시스템과 상담 신청 방법을 확인하세요</p>
          <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            ${LP_DATA.filter(p => p.stage === 'bofu').map(p => `
            <a href="/${p.slug}" class="card-hover bg-white rounded-xl p-6 border-2 border-red-100 block group ${p.slug === 'lp14' ? 'ring-2 ring-brand-orange bg-orange-50' : ''}">
              <div class="flex items-start gap-3">
                <span class="text-red-500 font-black text-lg">${p.num}</span>
                <div>
                  ${p.slug === 'lp14' ? '<span class="text-[10px] bg-red-100 text-red-600 px-2 py-0.5 rounded font-bold mb-1 inline-block">🎯 상담 신청</span>' : ''}
                  <h4 class="font-bold text-navy-900 group-hover:text-brand-orange transition leading-snug">${p.title}</h4>
                  <span class="text-brand-orange text-sm mt-2 inline-flex items-center gap-1 font-medium">내 상황에서 가능한지 상담받기 <i class="fas fa-arrow-right text-xs"></i></span>
                </div>
              </div>
            </a>`).join('')}
          </div>
          <p class="text-gray-400 text-xs mt-3 ml-[52px]"><i class="fas fa-shield-alt mr-1 text-brand-orange"></i>199만원 올인원 · <i class="fas fa-exclamation-triangle ml-2 mr-1 text-yellow-500"></i><strong class="text-yellow-600">⚠️ 인기 지역 마감 임박</strong></p>
        </div>

        <!-- STEP 4 -->
        <div>
          <div class="flex items-center gap-3 mb-3">
            <div class="w-10 h-10 bg-green-500 rounded-xl flex items-center justify-center"><span class="text-white font-black text-sm">04</span></div>
            <div>
              <h3 class="text-xl font-bold text-navy-900">STEP 4: 당신의 상권, 지금 선점하세요</h3>
            </div>
            <div class="flex-1 h-px bg-green-200"></div>
          </div>
          <p class="text-gray-500 text-sm mb-5 ml-[52px]">마감 임박 지역과 최종 패키지를 확인하세요</p>
          <div class="grid md:grid-cols-3 gap-4">
            ${LP_DATA.filter(p => p.stage === 'post').map(p => `
            <a href="/${p.slug}" class="card-hover bg-white rounded-xl p-6 border border-gray-100 block group ${p.slug === 'lp18' ? 'ring-2 ring-red-300 bg-red-50' : ''}">
              <div class="flex items-start gap-3">
                <span class="text-green-500 font-black text-lg">${p.num}</span>
                <div>
                  ${p.slug === 'lp18' ? '<span class="text-[10px] bg-red-100 text-red-600 px-2 py-0.5 rounded font-bold mb-1 inline-block">🔥 마감 임박</span>' : ''}
                  <h4 class="font-bold text-navy-900 group-hover:text-brand-orange transition leading-snug">${p.title}</h4>
                  <span class="text-green-600 text-sm mt-2 inline-flex items-center gap-1 font-medium">지금 조건으로 시작 가능 여부 확인 <i class="fas fa-arrow-right text-xs"></i></span>
                </div>
              </div>
            </a>`).join('')}
          </div>
          <p class="text-gray-400 text-xs mt-3 ml-[52px]"><i class="fas fa-map-marker-alt mr-1 text-red-500"></i><strong class="text-red-500">⚠️ 인기 지역 마감 임박</strong> · <i class="fas fa-bolt ml-2 mr-1 text-brand-orange"></i>오늘 결정 시 특별 혜택</p>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="py-20 gradient-orange relative overflow-hidden">
      <div class="absolute inset-0 opacity-10">
        <div class="absolute top-10 left-10 w-40 h-40 border-2 border-white rounded-full"></div>
        <div class="absolute bottom-10 right-10 w-60 h-60 border-2 border-white rounded-full"></div>
      </div>
      <div class="max-w-3xl mx-auto text-center px-4 relative z-10">
        <h2 class="text-3xl md:text-4xl font-bold text-white mb-4">내 상황에서 가능한지,<br>지금 바로 확인하세요</h2>
        <p class="text-white/80 mb-4 text-lg">창업 전문 상담사가 1:1로 맞춤 상담해드립니다</p>
        <div class="flex flex-wrap justify-center gap-3 mb-8 text-sm">
          <span class="bg-white/20 text-white px-3 py-1 rounded-full"><i class="fas fa-users mr-1"></i>오늘 34명 상담 신청</span>
          <span class="bg-white/20 text-white px-3 py-1 rounded-full"><i class="fas fa-clock mr-1"></i>평균 2분 소요</span>
          <span class="bg-white/20 text-white px-3 py-1 rounded-full"><i class="fas fa-map-marker-alt mr-1"></i>⚠️ 인기 지역 마감 임박</span>
        </div>
        <a href="/lp14" class="inline-flex items-center gap-2 bg-white text-brand-orange px-8 py-4 rounded-full text-lg font-bold hover:bg-gray-100 transition shadow-xl">
          <i class="fas fa-paper-plane"></i>무료 상담 신청하기
        </a>
        <p class="text-white/60 text-sm mt-4"><i class="fas fa-phone-alt mr-1"></i>${BRAND.phone} · 강매 절대 없음</p>
      </div>
    </section>
  </main>
  ${footer()}
  ${floatingCTA()}
  ${trackingScript('home', 'tofu')}
</body>
</html>`
}
