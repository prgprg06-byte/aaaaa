import { baseHead, navbar, footer, floatingCTA, trackingScript, LP_DATA } from '../layout'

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
              <i class="fas fa-fire"></i> 120호점 돌파! 빠르게 성장 중
            </div>
            <h1 class="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight mb-6">
              다쏜다 창업,<br>
              <span class="text-brand-orange">왜 이렇게 빠르게</span><br>
              성장했을까?
            </h1>
            <p class="text-gray-300 text-lg md:text-xl mb-8 leading-relaxed">
              월 매출 500~3,000만원 1인 지식창업가를 위한<br>
              <strong class="text-white">본사 지원형 통신 창업</strong> 시스템
            </p>
            <div class="flex flex-col sm:flex-row gap-4">
              <a href="/lp14" class="gradient-orange text-white px-8 py-4 rounded-full text-lg font-bold hover:opacity-90 transition shadow-xl cta-pulse text-center">
                <i class="fas fa-paper-plane mr-2"></i>무료 상담 신청하기
              </a>
              <a href="/lp03" class="glass text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-white/20 transition text-center">
                <i class="fas fa-book mr-2"></i>무료 전자책 받기
              </a>
            </div>
            <div class="mt-8 flex items-center gap-6 text-gray-400 text-sm">
              <span><i class="fas fa-check-circle text-green-400 mr-1"></i>초기비용 199만원</span>
              <span><i class="fas fa-check-circle text-green-400 mr-1"></i>7일 오픈</span>
              <span><i class="fas fa-check-circle text-green-400 mr-1"></i>본사 전폭 지원</span>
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
                <i class="fas fa-chart-line mr-1"></i>120호점+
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
            <p class="text-3xl md:text-4xl font-black text-brand-orange">120+</p>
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

    <!-- Funnel Navigation -->
    <section class="py-20 bg-gray-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6">
        <div class="text-center mb-16">
          <span class="inline-block bg-brand-orange/10 text-brand-orange px-4 py-1.5 rounded-full text-sm font-medium mb-4">STEP BY STEP</span>
          <h2 class="text-3xl md:text-4xl font-black text-navy-900 mb-4">다쏜다 창업, 단계별로 알아보세요</h2>
          <p class="text-gray-500 text-lg">관심 있는 주제를 클릭하면 상세 페이지로 이동합니다</p>
        </div>

        <!-- TOFU -->
        <div class="mb-12">
          <div class="flex items-center gap-3 mb-6">
            <div class="w-10 h-10 bg-blue-500 rounded-xl flex items-center justify-center"><i class="fas fa-eye text-white"></i></div>
            <h3 class="text-xl font-bold text-navy-900">알아보기</h3>
            <div class="flex-1 h-px bg-blue-200"></div>
          </div>
          <div class="grid md:grid-cols-3 gap-4">
            ${LP_DATA.filter(p => p.stage === 'tofu').map(p => `
            <a href="/${p.slug}" class="card-hover bg-white rounded-xl p-6 border border-gray-100 block group">
              <div class="flex items-start gap-3">
                <span class="text-blue-500 font-black text-lg">${p.num}</span>
                <div>
                  <h4 class="font-bold text-navy-900 group-hover:text-brand-orange transition leading-snug">${p.title}</h4>
                  <span class="text-gray-400 text-sm mt-2 inline-flex items-center gap-1">자세히 보기 <i class="fas fa-arrow-right text-xs"></i></span>
                </div>
              </div>
            </a>`).join('')}
          </div>
        </div>

        <!-- MOFU -->
        <div class="mb-12">
          <div class="flex items-center gap-3 mb-6">
            <div class="w-10 h-10 bg-yellow-500 rounded-xl flex items-center justify-center"><i class="fas fa-heart text-white"></i></div>
            <h3 class="text-xl font-bold text-navy-900">더 알아보기</h3>
            <div class="flex-1 h-px bg-yellow-200"></div>
          </div>
          <div class="grid md:grid-cols-3 lg:grid-cols-4 gap-4">
            ${LP_DATA.filter(p => p.stage === 'mofu').map(p => `
            <a href="/${p.slug}" class="card-hover bg-white rounded-xl p-6 border border-gray-100 block group">
              <div class="flex items-start gap-3">
                <span class="text-yellow-500 font-black text-lg">${p.num}</span>
                <div>
                  <h4 class="font-bold text-navy-900 group-hover:text-brand-orange transition leading-snug">${p.title}</h4>
                  <span class="text-gray-400 text-sm mt-2 inline-flex items-center gap-1">자세히 보기 <i class="fas fa-arrow-right text-xs"></i></span>
                </div>
              </div>
            </a>`).join('')}
          </div>
        </div>

        <!-- BOFU -->
        <div class="mb-12">
          <div class="flex items-center gap-3 mb-6">
            <div class="w-10 h-10 bg-red-500 rounded-xl flex items-center justify-center"><i class="fas fa-rocket text-white"></i></div>
            <h3 class="text-xl font-bold text-navy-900">시작하기</h3>
            <div class="flex-1 h-px bg-red-200"></div>
          </div>
          <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            ${LP_DATA.filter(p => p.stage === 'bofu').map(p => `
            <a href="/${p.slug}" class="card-hover bg-white rounded-xl p-6 border-2 border-red-100 block group">
              <div class="flex items-start gap-3">
                <span class="text-red-500 font-black text-lg">${p.num}</span>
                <div>
                  <h4 class="font-bold text-navy-900 group-hover:text-brand-orange transition leading-snug">${p.title}</h4>
                  <span class="text-brand-orange text-sm mt-2 inline-flex items-center gap-1 font-medium">바로가기 <i class="fas fa-arrow-right text-xs"></i></span>
                </div>
              </div>
            </a>`).join('')}
          </div>
        </div>

        <!-- POST -->
        <div>
          <div class="flex items-center gap-3 mb-6">
            <div class="w-10 h-10 bg-green-500 rounded-xl flex items-center justify-center"><i class="fas fa-users text-white"></i></div>
            <h3 class="text-xl font-bold text-navy-900">함께하기</h3>
            <div class="flex-1 h-px bg-green-200"></div>
          </div>
          <div class="grid md:grid-cols-3 gap-4">
            ${LP_DATA.filter(p => p.stage === 'post').map(p => `
            <a href="/${p.slug}" class="card-hover bg-white rounded-xl p-6 border border-gray-100 block group">
              <div class="flex items-start gap-3">
                <span class="text-green-500 font-black text-lg">${p.num}</span>
                <div>
                  <h4 class="font-bold text-navy-900 group-hover:text-brand-orange transition leading-snug">${p.title}</h4>
                  <span class="text-gray-400 text-sm mt-2 inline-flex items-center gap-1">자세히 보기 <i class="fas fa-arrow-right text-xs"></i></span>
                </div>
              </div>
            </a>`).join('')}
          </div>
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
        <h2 class="text-3xl md:text-4xl font-bold text-white mb-4">지금 바로 무료 상담 받으세요</h2>
        <p class="text-white/80 mb-8 text-lg">창업 전문 상담사가 1:1로 맞춤 상담해드립니다</p>
        <a href="/lp14" class="inline-flex items-center gap-2 bg-white text-brand-orange px-8 py-4 rounded-full text-lg font-bold hover:bg-gray-100 transition shadow-xl">
          <i class="fas fa-paper-plane"></i>무료 상담 신청하기
        </a>
      </div>
    </section>
  </main>
  ${footer()}
  ${floatingCTA()}
  ${trackingScript('home', 'tofu')}
</body>
</html>`
}