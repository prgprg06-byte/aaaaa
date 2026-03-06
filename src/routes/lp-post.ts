import { pageLayout, LP_DATA } from '../layout'

const postContent: Record<string, string> = {
  lp18: `
    <section class="gradient-navy relative overflow-hidden py-24 md:py-32">
      <div class="max-w-5xl mx-auto px-4 text-center relative z-10 animate-fade-in">
        <span class="inline-block bg-red-500/20 text-red-300 px-4 py-1.5 rounded-full text-sm font-medium mb-6"><i class="fas fa-map-marker-alt mr-1"></i>상권 마감</span>
        <h1 class="text-4xl md:text-5xl font-black text-white leading-tight mb-6">인기 지역 <span class="text-brand-orange">마감 임박!</span><br>빠른 결정이 기회입니다</h1>
        <p class="text-gray-300 text-lg max-w-2xl mx-auto">다쏜다는 상권을 보호합니다. 같은 지역에 1매장만 허용.<br>먼저 신청한 분이 해당 지역을 선점합니다.</p>
      </div>
    </section>

    <section class="py-20 bg-white">
      <div class="max-w-5xl mx-auto px-4">
        <!-- 긴급도 -->
        <div class="bg-red-50 border-2 border-red-200 rounded-2xl p-8 text-center mb-16">
          <h3 class="text-xl font-black text-red-600 mb-3"><i class="fas fa-exclamation-triangle mr-2"></i>현재 상황</h3>
          <div class="grid md:grid-cols-3 gap-6 mb-6">
            <div class="bg-white rounded-xl p-4"><p class="text-sm text-gray-500">현재 운영 매장</p><p class="text-2xl font-black text-red-600">200호점</p></div>
            <div class="bg-white rounded-xl p-4"><p class="text-sm text-gray-500">오픈 준비 중</p><p class="text-2xl font-black text-red-600">70분 이상</p></div>
            <div class="bg-white rounded-xl p-4"><p class="text-sm text-gray-500">매달 신규 신청</p><p class="text-2xl font-black text-red-600">계속 증가 중</p></div>
          </div>
          <p class="text-gray-600">원하시는 지역, 다른 분이 먼저 등록하면 <strong class="text-red-600">그 지역은 마감</strong>됩니다.</p>
        </div>

        <!-- 인기 지역 -->
        <div class="mb-16">
          <h3 class="text-2xl font-black text-navy-900 text-center mb-8">현재 <span class="text-brand-orange">인기 신청 지역</span></h3>
          <div class="grid grid-cols-3 md:grid-cols-6 gap-3">
            <div class="bg-red-50 rounded-xl p-3 text-center border border-red-200"><p class="text-sm font-bold text-red-600">서울 강남</p><p class="text-xs text-red-400">마감 임박</p></div>
            <div class="bg-red-50 rounded-xl p-3 text-center border border-red-200"><p class="text-sm font-bold text-red-600">서울 마포</p><p class="text-xs text-red-400">마감 임박</p></div>
            <div class="bg-orange-50 rounded-xl p-3 text-center border border-orange-200"><p class="text-sm font-bold text-orange-600">경기 수원</p><p class="text-xs text-orange-400">신청 많음</p></div>
            <div class="bg-orange-50 rounded-xl p-3 text-center border border-orange-200"><p class="text-sm font-bold text-orange-600">경기 성남</p><p class="text-xs text-orange-400">신청 많음</p></div>
            <div class="bg-orange-50 rounded-xl p-3 text-center border border-orange-200"><p class="text-sm font-bold text-orange-600">부산 해운대</p><p class="text-xs text-orange-400">신청 많음</p></div>
            <div class="bg-orange-50 rounded-xl p-3 text-center border border-orange-200"><p class="text-sm font-bold text-orange-600">대구 수성</p><p class="text-xs text-orange-400">신청 많음</p></div>
          </div>
        </div>

        <!-- 점주 후기 -->
        <div class="bg-navy-50 rounded-2xl p-8 mb-12">
          <div class="max-w-3xl mx-auto space-y-4">
            <div class="bg-white rounded-xl p-5 border border-gray-100">
              <p class="text-gray-600 text-sm italic mb-3">"1주일만 늦었으면 제가 원하던 지역을 놓칠 뻔했어요. 빠르게 결정하길 정말 잘했습니다. 지금 그 지역에서 안정적으로 운영 중이에요."</p>
              <p class="text-navy-900 font-bold text-sm text-right">- 빠르게 결정한 점주님</p>
            </div>
            <div class="bg-white rounded-xl p-5 border border-gray-100">
              <p class="text-gray-600 text-sm italic mb-3">"처음엔 고민했는데, 원하는 지역이 마감될 수 있다는 얘기를 듣고 바로 신청했습니다. 지금 문의가 계속 들어와서 결정 잘했다 싶어요."</p>
              <p class="text-navy-900 font-bold text-sm text-right">- 상담 후 바로 시작한 점주님</p>
            </div>
          </div>
        </div>

        <div class="text-center">
          <p class="text-red-500 font-bold mb-4"><i class="fas fa-clock mr-2"></i>원하시는 지역이 아직 남아있는지 지금 바로 확인하세요</p>
          <a href="/lp14" class="gradient-orange text-white px-10 py-5 rounded-full font-bold inline-flex items-center gap-2 cta-pulse text-xl" onclick="trackCTA('lp18')"><i class="fas fa-paper-plane"></i>내 지역 확인 & 상담 신청</a>
        </div>
      </div>
    </section>`,

  lp19: `
    <section class="gradient-navy relative overflow-hidden py-24 md:py-32">
      <div class="max-w-5xl mx-auto px-4 text-center relative z-10 animate-fade-in">
        <span class="inline-block bg-green-500/20 text-green-300 px-4 py-1.5 rounded-full text-sm font-medium mb-6"><i class="fas fa-won-sign mr-1"></i>최저 리스크</span>
        <h1 class="text-4xl md:text-5xl font-black text-white leading-tight mb-6"><span class="text-brand-orange">199만원</span>이면 도전할 만하다<br>최저 리스크 창업</h1>
        <p class="text-gray-300 text-lg max-w-2xl mx-auto">최악의 경우에도 손실은 199만원. 하지만 성공하면?<br>월 수백만원의 수입이 계속됩니다.</p>
      </div>
    </section>

    <section class="py-20 bg-white">
      <div class="max-w-5xl mx-auto px-4">
        <!-- 비용 비교 -->
        <div class="grid md:grid-cols-3 gap-8 mb-16">
          <div class="card-hover bg-gray-50 rounded-2xl p-8 text-center border border-gray-200">
            <h4 class="text-gray-400 font-bold mb-2">일반 프랜차이즈</h4>
            <p class="text-3xl font-black text-gray-400 line-through">3,000~5,000만원</p>
            <p class="text-gray-400 text-sm mt-2">가맹비+인테리어+보증금+재고</p>
          </div>
          <div class="card-hover bg-brand-orange/5 rounded-2xl p-8 text-center border-2 border-brand-orange relative">
            <div class="absolute -top-3 left-1/2 -translate-x-1/2 bg-brand-orange text-white px-4 py-1 rounded-full text-xs font-bold">추천</div>
            <h4 class="text-brand-orange font-bold mb-2">다쏜다 창업</h4>
            <p class="text-4xl font-black text-brand-orange">199만원</p>
            <p class="text-navy-900 text-sm mt-2 font-medium">(VAT 별도) 올인원 패키지</p>
          </div>
          <div class="card-hover bg-gray-50 rounded-2xl p-8 text-center border border-gray-200">
            <h4 class="text-gray-400 font-bold mb-2">일반 통신 대리점</h4>
            <p class="text-3xl font-black text-gray-400 line-through">780~5,000만원</p>
            <p class="text-gray-400 text-sm mt-2">보증금+시설비+추가비용</p>
          </div>
        </div>

        <!-- 리스크 분석 -->
        <div class="bg-navy-50 rounded-2xl p-8 mb-16">
          <h3 class="text-xl font-black text-navy-900 text-center mb-8">리스크 분석: <span class="text-brand-orange">최악 vs 최선</span></h3>
          <div class="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            <div class="bg-gray-100 rounded-xl p-6 text-center">
              <p class="text-sm text-gray-500 mb-2">최악의 경우</p>
              <p class="text-2xl font-black text-gray-600 mb-2">-199만원</p>
              <p class="text-gray-500 text-sm">안 맞으면 그만두면 됩니다<br>카페 한 달 임대료보다 저렴</p>
            </div>
            <div class="bg-brand-orange/10 rounded-xl p-6 text-center border-2 border-brand-orange/20">
              <p class="text-sm text-brand-orange mb-2">1.5개월 후 실제 사례</p>
              <p class="text-2xl font-black text-brand-orange mb-2">월 400만원+</p>
              <p class="text-gray-600 text-sm">투자금 199만원 회수 후<br>매달 순수익 발생</p>
            </div>
          </div>
        </div>

        <!-- 포함 항목 -->
        <div class="mb-16">
          <h3 class="text-xl font-black text-navy-900 text-center mb-8">199만원에 <span class="text-brand-orange">이 모든 것이</span> 포함됩니다</h3>
          <div class="grid md:grid-cols-2 gap-4 max-w-3xl mx-auto">
            <div class="flex items-center gap-3 bg-green-50 rounded-lg p-4"><i class="fas fa-check-circle text-green-500"></i><span class="text-sm font-medium text-navy-900">통신사 승낙서 발급 대행</span></div>
            <div class="flex items-center gap-3 bg-green-50 rounded-lg p-4"><i class="fas fa-check-circle text-green-500"></i><span class="text-sm font-medium text-navy-900">보증보험 가입 지원</span></div>
            <div class="flex items-center gap-3 bg-green-50 rounded-lg p-4"><i class="fas fa-check-circle text-green-500"></i><span class="text-sm font-medium text-navy-900">다쏜다 전용 앱 제공</span></div>
            <div class="flex items-center gap-3 bg-green-50 rounded-lg p-4"><i class="fas fa-check-circle text-green-500"></i><span class="text-sm font-medium text-navy-900">본사 IT 시스템 세팅</span></div>
            <div class="flex items-center gap-3 bg-green-50 rounded-lg p-4"><i class="fas fa-check-circle text-green-500"></i><span class="text-sm font-medium text-navy-900">무료 개인 웹사이트 제공</span></div>
            <div class="flex items-center gap-3 bg-green-50 rounded-lg p-4"><i class="fas fa-check-circle text-green-500"></i><span class="text-sm font-medium text-navy-900">1:1 맞춤 교육 (정책·시스템·마케팅)</span></div>
            <div class="flex items-center gap-3 bg-green-50 rounded-lg p-4"><i class="fas fa-check-circle text-green-500"></i><span class="text-sm font-medium text-navy-900">지속적 업데이트 교육</span></div>
            <div class="flex items-center gap-3 bg-green-50 rounded-lg p-4"><i class="fas fa-check-circle text-green-500"></i><span class="text-sm font-medium text-navy-900">CS 대행 서비스</span></div>
            <div class="flex items-center gap-3 bg-green-50 rounded-lg p-4"><i class="fas fa-check-circle text-green-500"></i><span class="text-sm font-medium text-navy-900">실시간 카카오톡 지원</span></div>
            <div class="flex items-center gap-3 bg-green-50 rounded-lg p-4"><i class="fas fa-check-circle text-green-500"></i><span class="text-sm font-medium text-navy-900">상권 보호 (지역 독점권)</span></div>
            <div class="flex items-center gap-3 bg-green-50 rounded-lg p-4"><i class="fas fa-check-circle text-green-500"></i><span class="text-sm font-medium text-navy-900">마케팅 지원 (100% 본사 부담)</span></div>
            <div class="flex items-center gap-3 bg-green-50 rounded-lg p-4"><i class="fas fa-check-circle text-green-500"></i><span class="text-sm font-medium text-navy-900">온라인 비대면 사전승낙서 무료</span></div>
          </div>
        </div>

        <!-- 의심 해소 -->
        <div class="bg-gray-50 rounded-2xl p-8 mb-12">
          <h3 class="text-xl font-black text-navy-900 text-center mb-6">혹시 이런 걱정이신가요?</h3>
          <div class="max-w-3xl mx-auto space-y-4">
            <div class="bg-white rounded-xl p-5 border border-gray-100">
              <p class="font-bold text-navy-900 mb-2"><i class="fas fa-question-circle text-brand-orange mr-2"></i>"실패하면 어쩌지?"</p>
              <p class="text-gray-500 text-sm">최악의 경우에도 손실은 199만원입니다. 일반 프랜차이즈 실패 시 수천만원을 잃는 것과 비교하면 리스크가 매우 낮습니다.</p>
            </div>
            <div class="bg-white rounded-xl p-5 border border-gray-100">
              <p class="font-bold text-navy-900 mb-2"><i class="fas fa-question-circle text-brand-orange mr-2"></i>"사기 아니야?"</p>
              <p class="text-gray-500 text-sm">이미 200호점이 운영 중이고, 70분 이상이 오픈을 준비하고 있습니다. 본사는 통신사 정책에서 수익을 얻으므로 점주가 잘 되어야 본사도 잘 됩니다.</p>
            </div>
          </div>
        </div>

        <div class="text-center">
          <p class="text-gray-500 mb-6 text-lg">고민하는 동안 좋은 상권은 사라집니다</p>
          <a href="/lp14" class="gradient-orange text-white px-10 py-5 rounded-full font-bold inline-flex items-center gap-2 cta-pulse text-xl" onclick="trackCTA('lp19')"><i class="fas fa-paper-plane"></i>199만원으로 시작하기</a>
        </div>
      </div>
    </section>`,

  lp20: `
    <section class="gradient-navy relative overflow-hidden py-24 md:py-32">
      <div class="max-w-5xl mx-auto px-4 text-center relative z-10 animate-fade-in">
        <span class="inline-block bg-brand-orange/20 text-brand-orange px-4 py-1.5 rounded-full text-sm font-medium mb-6"><i class="fas fa-th mr-1"></i>총정리</span>
        <h1 class="text-4xl md:text-5xl font-black text-white leading-tight mb-6">다쏜다 창업 <span class="text-brand-orange">총정리</span><br>199만원 올인원 패키지의 모든 것</h1>
        <p class="text-gray-300 text-lg max-w-2xl mx-auto">궁금한 것이 있으시면 아래에서 찾아보세요</p>
      </div>
    </section>

    <section class="py-20 bg-white">
      <div class="max-w-6xl mx-auto px-4">
        <!-- Quick Links -->
        <div class="grid md:grid-cols-4 gap-6 mb-16">
          <a href="/lp01" class="card-hover bg-blue-50 rounded-2xl p-6 text-center border border-blue-100 block">
            <div class="w-14 h-14 bg-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-3"><i class="fas fa-eye text-white text-xl"></i></div>
            <h3 class="font-bold text-navy-900 mb-1">알아보기</h3>
            <p class="text-gray-500 text-xs">다쏜다가 처음이라면</p>
          </a>
          <a href="/lp12" class="card-hover bg-yellow-50 rounded-2xl p-6 text-center border border-yellow-100 block">
            <div class="w-14 h-14 bg-yellow-500 rounded-2xl flex items-center justify-center mx-auto mb-3"><i class="fas fa-star text-white text-xl"></i></div>
            <h3 class="font-bold text-navy-900 mb-1">후기 보기</h3>
            <p class="text-gray-500 text-xs">실제 점주님 이야기</p>
          </a>
          <a href="/lp14" class="card-hover bg-orange-50 rounded-2xl p-6 text-center border border-orange-100 block">
            <div class="w-14 h-14 gradient-orange rounded-2xl flex items-center justify-center mx-auto mb-3"><i class="fas fa-paper-plane text-white text-xl"></i></div>
            <h3 class="font-bold text-navy-900 mb-1">상담 신청</h3>
            <p class="text-gray-500 text-xs">무료 1:1 맞춤 상담</p>
          </a>
          <a href="/lp03" class="card-hover bg-green-50 rounded-2xl p-6 text-center border border-green-100 block">
            <div class="w-14 h-14 bg-green-500 rounded-2xl flex items-center justify-center mx-auto mb-3"><i class="fas fa-book text-white text-xl"></i></div>
            <h3 class="font-bold text-navy-900 mb-1">무료 자료</h3>
            <p class="text-gray-500 text-xs">전자책 다운로드</p>
          </a>
        </div>

        <!-- 핵심 요약 -->
        <div class="bg-brand-orange/5 border-2 border-brand-orange/20 rounded-2xl p-8 mb-16">
          <h3 class="text-2xl font-black text-navy-900 text-center mb-8">199만원에 포함된 <span class="text-brand-orange">모든 것</span></h3>
          <div class="grid md:grid-cols-3 gap-6">
            <div class="bg-white rounded-xl p-6 text-center">
              <i class="fas fa-file-signature text-brand-orange text-2xl mb-3"></i>
              <h4 class="font-bold text-navy-900 mb-2">창업 지원</h4>
              <ul class="text-sm text-gray-500 space-y-1 text-left">
                <li>✓ 승낙서 발급 대행</li>
                <li>✓ 보증보험 가입 지원</li>
                <li>✓ 사업자등록 가이드</li>
                <li>✓ 상권 보호 (지역 독점)</li>
              </ul>
            </div>
            <div class="bg-white rounded-xl p-6 text-center">
              <i class="fas fa-laptop text-brand-orange text-2xl mb-3"></i>
              <h4 class="font-bold text-navy-900 mb-2">시스템 지원</h4>
              <ul class="text-sm text-gray-500 space-y-1 text-left">
                <li>✓ 다쏜다 전용 앱</li>
                <li>✓ 본사 IT 시스템</li>
                <li>✓ 무료 개인 웹사이트</li>
                <li>✓ 비대면 개통 시스템</li>
              </ul>
            </div>
            <div class="bg-white rounded-xl p-6 text-center">
              <i class="fas fa-hands-helping text-brand-orange text-2xl mb-3"></i>
              <h4 class="font-bold text-navy-900 mb-2">운영 지원</h4>
              <ul class="text-sm text-gray-500 space-y-1 text-left">
                <li>✓ 1:1 맞춤 교육</li>
                <li>✓ 마케팅 100% 지원</li>
                <li>✓ CS 대행</li>
                <li>✓ 실시간 카톡 지원</li>
              </ul>
            </div>
          </div>
        </div>

        <!-- 성과 -->
        <div class="gradient-navy rounded-2xl p-8 text-center text-white mb-16">
          <h3 class="text-xl font-bold mb-6">다쏜다 점주님 <span class="text-brand-orange">실제 성과</span></h3>
          <div class="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div><p class="text-2xl font-black text-brand-orange">4,700만원</p><p class="text-gray-300 text-xs mt-1">첫달 최고 매출</p></div>
            <div><p class="text-2xl font-black text-brand-orange">980만원</p><p class="text-gray-300 text-xs mt-1">무점포 월 순이익</p></div>
            <div><p class="text-2xl font-black text-brand-orange">350만원</p><p class="text-gray-300 text-xs mt-1">부업 월 추가 수입</p></div>
            <div><p class="text-2xl font-black text-brand-orange">7일</p><p class="text-gray-300 text-xs mt-1">최단 오픈 기간</p></div>
          </div>
        </div>

        <!-- FAQ -->
        <div class="mb-16">
          <h2 class="text-3xl font-black text-navy-900 text-center mb-10">자주 묻는 질문</h2>
          <div class="max-w-3xl mx-auto space-y-4">
            <div class="bg-gray-50 rounded-xl border border-gray-100 overflow-hidden">
              <button onclick="this.nextElementSibling.classList.toggle('hidden');this.querySelector('i').classList.toggle('fa-chevron-down');this.querySelector('i').classList.toggle('fa-chevron-up')" class="w-full text-left px-6 py-5 flex items-center justify-between hover:bg-gray-100 transition">
                <span class="font-bold text-navy-900 pr-4">초기 비용이 정말 199만원인가요?</span>
                <i class="fas fa-chevron-down text-gray-400 flex-shrink-0"></i>
              </button>
              <div class="hidden px-6 pb-5"><p class="text-gray-600 text-sm leading-relaxed">네, 199만원(VAT 별도)에 승낙서, 교육, 시스템, 마케팅 지원 등 모든 것이 포함됩니다. 가맹비 0원, 로열티 0원, 보증금 0원.</p></div>
            </div>
            <div class="bg-gray-50 rounded-xl border border-gray-100 overflow-hidden">
              <button onclick="this.nextElementSibling.classList.toggle('hidden');this.querySelector('i').classList.toggle('fa-chevron-down');this.querySelector('i').classList.toggle('fa-chevron-up')" class="w-full text-left px-6 py-5 flex items-center justify-between hover:bg-gray-100 transition">
                <span class="font-bold text-navy-900 pr-4">매장 없이도 가능한가요?</span>
                <i class="fas fa-chevron-down text-gray-400 flex-shrink-0"></i>
              </button>
              <div class="hidden px-6 pb-5"><p class="text-gray-600 text-sm leading-relaxed">네, 무점포(비대면) 창업이 가능합니다. 실제로 집에서 노트북만으로 월 980만원을 달성하신 점주님도 계십니다.</p></div>
            </div>
            <div class="bg-gray-50 rounded-xl border border-gray-100 overflow-hidden">
              <button onclick="this.nextElementSibling.classList.toggle('hidden');this.querySelector('i').classList.toggle('fa-chevron-down');this.querySelector('i').classList.toggle('fa-chevron-up')" class="w-full text-left px-6 py-5 flex items-center justify-between hover:bg-gray-100 transition">
                <span class="font-bold text-navy-900 pr-4">경험이 없어도 되나요?</span>
                <i class="fas fa-chevron-down text-gray-400 flex-shrink-0"></i>
              </button>
              <div class="hidden px-6 pb-5"><p class="text-gray-600 text-sm leading-relaxed">전혀 문제 없습니다. 통신 경험 전무한 수원다 점주님이 첫달 4,700만원 매출을 달성했습니다. 본사 3일 교육으로 충분합니다.</p></div>
            </div>
            <div class="bg-gray-50 rounded-xl border border-gray-100 overflow-hidden">
              <button onclick="this.nextElementSibling.classList.toggle('hidden');this.querySelector('i').classList.toggle('fa-chevron-down');this.querySelector('i').classList.toggle('fa-chevron-up')" class="w-full text-left px-6 py-5 flex items-center justify-between hover:bg-gray-100 transition">
                <span class="font-bold text-navy-900 pr-4">부업으로도 할 수 있나요?</span>
                <i class="fas fa-chevron-down text-gray-400 flex-shrink-0"></i>
              </button>
              <div class="hidden px-6 pb-5"><p class="text-gray-600 text-sm leading-relaxed">네, 많은 점주님들이 직장을 다니면서 부업으로 시작하셨습니다. 하루 2~3시간 투자로 월 240~350만원 추가 수입도 가능합니다.</p></div>
            </div>
            <div class="bg-gray-50 rounded-xl border border-gray-100 overflow-hidden">
              <button onclick="this.nextElementSibling.classList.toggle('hidden');this.querySelector('i').classList.toggle('fa-chevron-down');this.querySelector('i').classList.toggle('fa-chevron-up')" class="w-full text-left px-6 py-5 flex items-center justify-between hover:bg-gray-100 transition">
                <span class="font-bold text-navy-900 pr-4">상담 신청하면 강매하나요?</span>
                <i class="fas fa-chevron-down text-gray-400 flex-shrink-0"></i>
              </button>
              <div class="hidden px-6 pb-5"><p class="text-gray-600 text-sm leading-relaxed">절대 아닙니다. 무료 상담은 정보 제공이 목적이며, 결정은 100% 점주님의 자유입니다. 편하게 궁금한 점을 물어보세요.</p></div>
            </div>
          </div>
        </div>

        <!-- All Pages Directory -->
        <div>
          <h2 class="text-2xl font-black text-navy-900 text-center mb-8">전체 콘텐츠 보기</h2>
          <div id="allPagesGrid" class="grid md:grid-cols-2 lg:grid-cols-4 gap-3">
          </div>
        </div>

        <script>
          (function(){
            const pages = [
              {slug:'lp01',num:'01',title:'4개월 만에 200호점! 다쏜다 창업, 왜 이렇게 빠르게 성장했을까?',stage:'tofu'},
              {slug:'lp02',num:'02',title:'왜 다쏜다인가? 다른 곳과 뭐가 다를까요 (5가지 차이)',stage:'tofu'},
              {slug:'lp03',num:'03',title:'첫 달 매출 4,700만원? 다쏜다 수익 구조의 비밀',stage:'tofu'},
              {slug:'lp04',num:'04',title:'매장 없이, 부업으로도 됩니다! 무점포 창업의 비밀',stage:'tofu'},
              {slug:'lp05',num:'05',title:'다쏜다의 5대 수익원 - 고객 1명 = 수익 5배',stage:'tofu'},
              {slug:'lp06',num:'06',title:'이미 사업 중이신가요? 겸업으로 추가 수익 만들기',stage:'tofu'},
              {slug:'lp07',num:'07',title:'첫 달 문의 50건+! 본사 마케팅 지원의 힘',stage:'mofu'},
              {slug:'lp08',num:'08',title:'본사가 함께합니다 - 교육·마케팅·행정 전폭 지원',stage:'mofu'},
              {slug:'lp09',num:'09',title:'매장 없이 집에서 월 980만원? 온라인 비대면 창업',stage:'mofu'},
              {slug:'lp10',num:'10',title:'7일이면 오픈! 빠른 창업의 비밀',stage:'mofu'},
              {slug:'lp11',num:'11',title:'내 상권은 나만의 것! 다쏜다 상권보호 시스템',stage:'mofu'},
              {slug:'lp12',num:'12',title:'통신 경험 제로에서 첫달 4,700만원! 수원다 점주 후기',stage:'mofu'},
              {slug:'lp13',num:'13',title:'직장 다니면서 월 350만원? 부업 점주님 실제 후기',stage:'mofu'},
              {slug:'lp14',num:'14',title:'온라인/오프라인으로 창업상담 신청 가능합니다',stage:'bofu'},
              {slug:'lp15',num:'15',title:'한 고객에게 3번 팔기! 크로스셀링 수익 극대화',stage:'bofu'},
              {slug:'lp16',num:'16',title:'앱 하나로 다 되더라고요 - 다쏜다 전용 시스템',stage:'bofu'},
              {slug:'lp17',num:'17',title:'200호점 돌파! 멈추지 않는 다쏜다의 성장 스토리',stage:'bofu'},
              {slug:'lp18',num:'18',title:'인기 지역 마감 임박! 빠른 결정이 기회입니다',stage:'post'},
              {slug:'lp19',num:'19',title:'199만원이면 도전할 만하다 - 최저 리스크 창업',stage:'post'},
              {slug:'lp20',num:'20',title:'다쏜다 창업 총정리 - 199만원 올인원 패키지의 모든 것',stage:'post'}
            ];
            const colors = {tofu:'blue',mofu:'yellow',bofu:'red',post:'green'};
            const grid = document.getElementById('allPagesGrid');
            if(grid) grid.innerHTML = pages.map(p => {
              const c = colors[p.stage] || 'gray';
              return '<a href="/'+p.slug+'" class="flex items-start gap-2 bg-gray-50 hover:bg-gray-100 rounded-lg p-3 transition text-sm group"><span class="font-black">'+p.num+'</span><span class="text-navy-900 group-hover:text-brand-orange transition leading-tight">'+p.title+'</span></a>';
            }).join('');
          })();
        </script>
      </div>
    </section>`,
}

export function lp18Page(slug: string): string {
  const idx = LP_DATA.findIndex(p => p.slug === slug)
  const current = LP_DATA[idx]
  const next = LP_DATA[idx + 1]
  const content = postContent[slug] || postContent['lp18']

  const nextBanner = next ? `
    <section class="py-12 bg-navy-50">
      <div class="max-w-4xl mx-auto px-4 text-center">
        <p class="text-gray-500 text-sm mb-2">다음 이야기</p>
        <a href="/${next.slug}" class="group inline-flex items-center gap-3 text-navy-500 hover:text-brand-orange transition">
          <span class="text-xl md:text-2xl font-bold">${next.title}</span>
          <i class="fas fa-arrow-right text-xl group-hover:translate-x-2 transition-transform"></i>
        </a>
      </div>
    </section>` : ''

  return pageLayout(current.title, slug, 'post', content + nextBanner)
}
