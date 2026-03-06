import { pageLayout, LP_DATA } from '../layout'

const mofuContent: Record<string, string> = {
  lp07: `
    <section class="gradient-navy relative overflow-hidden py-24 md:py-32">
      <div class="max-w-5xl mx-auto px-4 text-center relative z-10 animate-fade-in">
        <span class="inline-block bg-yellow-500/20 text-yellow-300 px-4 py-1.5 rounded-full text-sm font-medium mb-6"><i class="fas fa-bullhorn mr-1"></i>본사 마케팅 지원</span>
        <h1 class="text-4xl md:text-5xl font-black text-white leading-tight mb-6">첫 달 문의 <span class="text-brand-orange">50건 이상!</span><br>본사 마케팅 지원의 힘</h1>
        <p class="text-gray-300 text-lg max-w-2xl mx-auto">프랜차이즈 폐업의 80%는 고객을 못 모아서입니다.<br>다쏜다는 <strong class="text-white">본사가 직접</strong> 고객을 모아드립니다.</p>
      </div>
    </section>

    <section class="py-20 bg-white">
      <div class="max-w-6xl mx-auto px-4">
        <!-- Core Message -->
        <div class="bg-red-50 border-2 border-red-200 rounded-2xl p-8 text-center mb-16">
          <p class="text-red-600 font-bold text-lg mb-2"><i class="fas fa-exclamation-triangle mr-2"></i>프랜차이즈 폐업 원인 1위</p>
          <p class="text-3xl font-black text-navy-900 mb-3">고객을 못 모아서 (80%)</p>
          <p class="text-gray-500">다쏜다는 이 문제를 본사가 직접 해결합니다. <strong class="text-brand-orange">점주님 광고비 = 0원</strong></p>
        </div>

        <h2 class="text-3xl font-black text-navy-900 text-center mb-12">본사 마케팅 지원 <span class="text-brand-orange">전체 맵</span></h2>

        <!-- Offline Support -->
        <div class="mb-12">
          <h3 class="text-xl font-bold text-navy-900 mb-6"><i class="fas fa-store text-brand-orange mr-2"></i>오프라인 매장 지원</h3>
          <div class="grid md:grid-cols-2 gap-6">
            <div class="bg-gray-50 rounded-xl p-6 border border-gray-100">
              <h4 class="font-bold text-navy-900 mb-3">본사 광고로 문의 전달</h4>
              <p class="text-gray-500 text-sm">본사가 운영하는 광고를 통해 첫 달 <strong class="text-brand-orange">50건 이상의 문의</strong>를 점주님께 직접 전달합니다.</p>
            </div>
            <div class="bg-gray-50 rounded-xl p-6 border border-gray-100">
              <h4 class="font-bold text-navy-900 mb-3">지역 고객 연결</h4>
              <p class="text-gray-500 text-sm">점주님 상권 내 고객을 본사가 직접 연결해드립니다. 점주님은 응대에만 집중하세요.</p>
            </div>
          </div>
        </div>

        <!-- Online Support -->
        <div class="mb-12">
          <h3 class="text-xl font-bold text-navy-900 mb-6"><i class="fas fa-globe text-blue-500 mr-2"></i>온라인 마케팅 지원</h3>
          <div class="grid md:grid-cols-3 gap-6">
            <div class="card-hover bg-white rounded-2xl p-6 border border-gray-100">
              <div class="w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center mb-4"><i class="fas fa-comment-dots text-yellow-500 text-lg"></i></div>
              <h4 class="font-bold text-navy-900 mb-2">카카오 비즈채널</h4>
              <p class="text-gray-500 text-sm">본사가 비즈채널 생성부터 운영까지 전부 셋팅. 자동 응답 시스템 구축.</p>
            </div>
            <div class="card-hover bg-white rounded-2xl p-6 border border-gray-100">
              <div class="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center mb-4"><i class="fas fa-carrot text-orange-500 text-lg"></i></div>
              <h4 class="font-bold text-navy-900 mb-2">당근마켓 마케팅</h4>
              <p class="text-gray-500 text-sm">당근 광고로 <strong class="text-brand-orange">월 20~30건 계약</strong> 가능. 3만원 투자로 수십~수백만원 수익.</p>
            </div>
            <div class="card-hover bg-white rounded-2xl p-6 border border-gray-100">
              <div class="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-4"><i class="fas fa-users text-blue-500 text-lg"></i></div>
              <h4 class="font-bold text-navy-900 mb-2">뽐뿌 커뮤니티</h4>
              <p class="text-gray-500 text-sm">뽐뿌 게시물 하나로 <strong class="text-brand-orange">하루 10~20건 문의</strong>. 월 500만원 이상 달성 점주님도.</p>
            </div>
          </div>
        </div>

        <!-- Additional Support -->
        <div class="mb-12">
          <div class="grid md:grid-cols-2 gap-6">
            <div class="bg-green-50 rounded-xl p-6 border border-green-100">
              <h4 class="font-bold text-navy-900 mb-3"><i class="fas fa-pen-fancy text-green-500 mr-2"></i>블로그·SEO 지원</h4>
              <p class="text-gray-500 text-sm">본사 마케팅팀이 SEO 최적화 블로그 글을 대신 작성해드립니다. 검색 유입으로 자동으로 고객이 들어옵니다.</p>
            </div>
            <div class="bg-purple-50 rounded-xl p-6 border border-purple-100">
              <h4 class="font-bold text-navy-900 mb-3"><i class="fas fa-graduation-cap text-purple-500 mr-2"></i>지속적 교육</h4>
              <p class="text-gray-500 text-sm">실시간 카카오톡 소통, 정기 교육으로 마케팅 역량을 계속 키워드립니다.</p>
            </div>
          </div>
        </div>

        <!-- Stats -->
        <div class="gradient-navy rounded-2xl p-8 md:p-12">
          <div class="grid md:grid-cols-4 gap-8 text-center text-white">
            <div><p class="text-3xl font-black text-brand-orange mb-2">0원</p><p class="text-gray-300 text-sm">점주님 광고비 부담</p></div>
            <div><p class="text-3xl font-black text-brand-orange mb-2">50건+</p><p class="text-gray-300 text-sm">첫 달 문의 수</p></div>
            <div><p class="text-3xl font-black text-brand-orange mb-2">70%+</p><p class="text-gray-300 text-sm">마케팅 미경험 점주님</p></div>
            <div><p class="text-3xl font-black text-brand-orange mb-2">100%</p><p class="text-gray-300 text-sm">마케팅 셋팅 대행</p></div>
          </div>
        </div>
      </div>
    </section>`,

  lp08: `
    <section class="gradient-navy relative overflow-hidden py-24 md:py-32">
      <div class="max-w-5xl mx-auto px-4 text-center relative z-10 animate-fade-in">
        <span class="inline-block bg-green-500/20 text-green-300 px-4 py-1.5 rounded-full text-sm font-medium mb-6"><i class="fas fa-hands-helping mr-1"></i>본사 지원</span>
        <h1 class="text-4xl md:text-5xl font-black text-white leading-tight mb-6">혼자 하는 게 아닙니다.<br><span class="text-brand-orange">본사가 함께합니다</span></h1>
        <p class="text-gray-300 text-lg max-w-2xl mx-auto">창업부터 운영까지, 모든 과정에서 본사가 옆에 있습니다.<br>교육·마케팅·행정까지 전폭 지원.</p>
      </div>
    </section>

    <section class="py-20 bg-white">
      <div class="max-w-6xl mx-auto px-4">
        <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          <div class="card-hover bg-white rounded-2xl p-8 border border-gray-100 text-center">
            <div class="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4"><i class="fas fa-graduation-cap text-blue-500 text-xl"></i></div>
            <h3 class="font-bold text-navy-900 mb-3">교육 지원</h3>
            <p class="text-gray-500 text-sm leading-relaxed">온/오프라인 체계적 교육. 3일 집중 교육으로 초보자도 전문가로 변신.</p>
          </div>
          <div class="card-hover bg-white rounded-2xl p-8 border border-gray-100 text-center">
            <div class="w-14 h-14 bg-orange-100 rounded-2xl flex items-center justify-center mx-auto mb-4"><i class="fas fa-bullhorn text-brand-orange text-xl"></i></div>
            <h3 class="font-bold text-navy-900 mb-3">마케팅 지원</h3>
            <p class="text-gray-500 text-sm leading-relaxed">온라인 광고, 지역 마케팅, SNS 콘텐츠를 본사가 100% 전액 지원.</p>
          </div>
          <div class="card-hover bg-white rounded-2xl p-8 border border-gray-100 text-center">
            <div class="w-14 h-14 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-4"><i class="fas fa-file-signature text-green-500 text-xl"></i></div>
            <h3 class="font-bold text-navy-900 mb-3">행정 지원</h3>
            <p class="text-gray-500 text-sm leading-relaxed">승낙서, 보증보험, 사업자등록 등 복잡한 서류를 본사가 대행.</p>
          </div>
          <div class="card-hover bg-white rounded-2xl p-8 border border-gray-100 text-center">
            <div class="w-14 h-14 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-4"><i class="fas fa-headset text-purple-500 text-xl"></i></div>
            <h3 class="font-bold text-navy-900 mb-3">CS 대행</h3>
            <p class="text-gray-500 text-sm leading-relaxed">고객 CS 민원 처리를 본사가 대행. 점주님은 영업에만 집중.</p>
          </div>
        </div>

        <!-- 본사 대행 리스트 -->
        <div class="bg-navy-50 rounded-2xl p-8 md:p-12 mb-12">
          <h3 class="text-xl font-black text-navy-900 text-center mb-8">본사가 대행하는 것들</h3>
          <div class="grid md:grid-cols-2 gap-4 max-w-3xl mx-auto">
            <div class="flex items-center gap-3 bg-white rounded-lg p-4"><i class="fas fa-check-circle text-green-500"></i><span class="text-sm font-medium text-navy-900">통신사 승낙서 발급 대행</span></div>
            <div class="flex items-center gap-3 bg-white rounded-lg p-4"><i class="fas fa-check-circle text-green-500"></i><span class="text-sm font-medium text-navy-900">보증보험 가입 안내 및 대행</span></div>
            <div class="flex items-center gap-3 bg-white rounded-lg p-4"><i class="fas fa-check-circle text-green-500"></i><span class="text-sm font-medium text-navy-900">사업자등록증 발급 가이드</span></div>
            <div class="flex items-center gap-3 bg-white rounded-lg p-4"><i class="fas fa-check-circle text-green-500"></i><span class="text-sm font-medium text-navy-900">전용 앱 & IT 시스템 세팅</span></div>
            <div class="flex items-center gap-3 bg-white rounded-lg p-4"><i class="fas fa-check-circle text-green-500"></i><span class="text-sm font-medium text-navy-900">카카오·블로그 마케팅 셋팅</span></div>
            <div class="flex items-center gap-3 bg-white rounded-lg p-4"><i class="fas fa-check-circle text-green-500"></i><span class="text-sm font-medium text-navy-900">실시간 카카오톡 소통 지원</span></div>
            <div class="flex items-center gap-3 bg-white rounded-lg p-4"><i class="fas fa-check-circle text-green-500"></i><span class="text-sm font-medium text-navy-900">고객 CS 민원 대행</span></div>
            <div class="flex items-center gap-3 bg-white rounded-lg p-4"><i class="fas fa-check-circle text-green-500"></i><span class="text-sm font-medium text-navy-900">지속적 업데이트 교육</span></div>
          </div>
        </div>

        <div class="gradient-navy rounded-2xl p-8 md:p-12">
          <div class="grid md:grid-cols-3 gap-8 text-center text-white">
            <div><p class="text-4xl font-black text-brand-orange mb-2">24/7</p><p class="text-gray-300 text-sm">실시간 카톡 지원</p></div>
            <div><p class="text-4xl font-black text-brand-orange mb-2">1:1</p><p class="text-gray-300 text-sm">전담 매니저 배정</p></div>
            <div><p class="text-4xl font-black text-brand-orange mb-2">100%</p><p class="text-gray-300 text-sm">마케팅비 본사 부담</p></div>
          </div>
        </div>
      </div>
    </section>`,

  lp09: `
    <section class="gradient-navy relative overflow-hidden py-24 md:py-32">
      <div class="max-w-5xl mx-auto px-4 text-center relative z-10 animate-fade-in">
        <span class="inline-block bg-cyan-500/20 text-cyan-300 px-4 py-1.5 rounded-full text-sm font-medium mb-6"><i class="fas fa-laptop-house mr-1"></i>비대면 창업</span>
        <h1 class="text-4xl md:text-5xl font-black text-white leading-tight mb-6">매장 없이 집에서 <span class="text-brand-orange">월 980만원?</span><br>온라인 비대면 창업 시스템</h1>
        <p class="text-gray-300 text-lg max-w-2xl mx-auto">노트북 하나로 전국이 내 영업 구역이 됩니다</p>
      </div>
    </section>

    <section class="py-20 bg-white">
      <div class="max-w-6xl mx-auto px-4">
        <!-- 비대면 프로세스 -->
        <div class="mb-16">
          <h2 class="text-3xl font-black text-navy-900 text-center mb-4">비대면 개통 <span class="text-brand-orange">프로세스</span></h2>
          <p class="text-gray-500 text-center mb-10">점주님은 상담만 하면 됩니다. 나머지는 시스템이 알아서.</p>
          <div class="grid md:grid-cols-5 gap-4">
            <div class="card-hover bg-gray-50 rounded-2xl p-6 text-center border border-gray-100">
              <div class="w-14 h-14 gradient-orange rounded-full flex items-center justify-center mx-auto mb-4 text-white text-xl font-black">1</div>
              <h4 class="font-bold text-navy-900 text-sm mb-1">고객 상담</h4>
              <p class="text-gray-500 text-xs">전화·카카오톡</p>
            </div>
            <div class="card-hover bg-gray-50 rounded-2xl p-6 text-center border border-gray-100">
              <div class="w-14 h-14 gradient-orange rounded-full flex items-center justify-center mx-auto mb-4 text-white text-xl font-black">2</div>
              <h4 class="font-bold text-navy-900 text-sm mb-1">QR 접수</h4>
              <p class="text-gray-500 text-xs">간편 QR 신청</p>
            </div>
            <div class="card-hover bg-gray-50 rounded-2xl p-6 text-center border border-gray-100">
              <div class="w-14 h-14 gradient-orange rounded-full flex items-center justify-center mx-auto mb-4 text-white text-xl font-black">3</div>
              <h4 class="font-bold text-navy-900 text-sm mb-1">전자서명</h4>
              <p class="text-gray-500 text-xs">비대면 계약</p>
            </div>
            <div class="card-hover bg-gray-50 rounded-2xl p-6 text-center border border-gray-100">
              <div class="w-14 h-14 gradient-orange rounded-full flex items-center justify-center mx-auto mb-4 text-white text-xl font-black">4</div>
              <h4 class="font-bold text-navy-900 text-sm mb-1">택배 배송</h4>
              <p class="text-gray-500 text-xs">단말기 배송</p>
            </div>
            <div class="card-hover bg-gray-50 rounded-2xl p-6 text-center border border-gray-100">
              <div class="w-14 h-14 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4 text-white text-xl font-black">5</div>
              <h4 class="font-bold text-navy-900 text-sm mb-1">비대면 개통</h4>
              <p class="text-gray-500 text-xs">완료!</p>
            </div>
          </div>
        </div>

        <!-- Zero Cost -->
        <div class="grid md:grid-cols-3 gap-8 mb-16">
          <div class="card-hover bg-white rounded-2xl p-8 border border-gray-100 text-center">
            <p class="text-4xl font-black text-brand-orange mb-3">0원</p>
            <h3 class="font-bold text-navy-900 mb-2">매장 임대료</h3>
            <p class="text-gray-500 text-sm">집에서 바로 운영</p>
          </div>
          <div class="card-hover bg-white rounded-2xl p-8 border border-gray-100 text-center">
            <p class="text-4xl font-black text-brand-orange mb-3">0원</p>
            <h3 class="font-bold text-navy-900 mb-2">인테리어비</h3>
            <p class="text-gray-500 text-sm">매장 꾸밀 필요 없음</p>
          </div>
          <div class="card-hover bg-white rounded-2xl p-8 border border-gray-100 text-center">
            <p class="text-4xl font-black text-brand-orange mb-3">0시간</p>
            <h3 class="font-bold text-navy-900 mb-2">출퇴근 시간</h3>
            <p class="text-gray-500 text-sm">자유로운 시간 관리</p>
          </div>
        </div>

        <!-- Testimonial -->
        <div class="bg-navy-50 rounded-2xl p-8 mb-12">
          <h3 class="text-xl font-bold text-navy-900 text-center mb-6"><i class="fas fa-quote-left text-brand-orange mr-2"></i>경북 점주님 실제 후기</h3>
          <div class="max-w-3xl mx-auto bg-white rounded-xl p-6 border border-gray-100">
            <div class="flex items-center gap-4 mb-4">
              <div class="w-12 h-12 gradient-orange rounded-full flex items-center justify-center text-white font-bold">경</div>
              <div><p class="font-bold text-navy-900">경북 점주님</p><p class="text-gray-400 text-sm">무점포 · 비대면 운영</p></div>
              <div class="ml-auto text-yellow-400"><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i></div>
            </div>
            <p class="text-gray-600 leading-relaxed">"처음엔 매장 없이 될까 반신반의했는데, 비대면 시스템이 워낙 잘 되어 있어서 매장 없이도 <strong class="text-brand-orange">월 순이익 980만원</strong>을 달성했습니다. CS도 본사에서 대행해주니까 저는 상담에만 집중합니다."</p>
          </div>
        </div>

        <div class="text-center">
          <p class="text-gray-500 mb-3">추가 비용: <strong class="text-brand-orange">199만원</strong> (VAT 별도)</p>
          <a href="/lp14" class="gradient-orange text-white px-8 py-4 rounded-full font-bold inline-flex items-center gap-2 cta-pulse text-lg" onclick="trackCTA('lp09')"><i class="fas fa-paper-plane"></i>비대면 창업 상담 받기</a>
        </div>
      </div>
    </section>`,

  lp10: `
    <section class="gradient-navy relative overflow-hidden py-24 md:py-32">
      <div class="max-w-5xl mx-auto px-4 text-center relative z-10 animate-fade-in">
        <span class="inline-block bg-yellow-500/20 text-yellow-300 px-4 py-1.5 rounded-full text-sm font-medium mb-6"><i class="fas fa-bolt mr-1"></i>빠른 오픈</span>
        <h1 class="text-4xl md:text-5xl font-black text-white leading-tight mb-6"><span class="text-brand-orange">7일</span>이면 오픈!<br>빠른 창업의 비밀</h1>
        <p class="text-gray-300 text-lg max-w-2xl mx-auto">일반 프랜차이즈가 2~3개월 걸리는 오픈을, 다쏜다는 7일이면 끝냅니다.</p>
      </div>
    </section>

    <section class="py-20 bg-white">
      <div class="max-w-5xl mx-auto px-4">
        <!-- 비교 -->
        <div class="grid md:grid-cols-2 gap-8 mb-16">
          <div class="bg-gray-100 rounded-2xl p-8 text-center">
            <h3 class="font-bold text-gray-500 mb-4"><i class="fas fa-frown mr-2"></i>일반 프랜차이즈</h3>
            <p class="text-4xl font-black text-gray-400 mb-4">2~3개월</p>
            <ul class="space-y-2 text-left text-gray-500 text-sm">
              <li class="flex items-center gap-2"><i class="fas fa-times-circle text-red-400"></i>인테리어 공사 1~2개월</li>
              <li class="flex items-center gap-2"><i class="fas fa-times-circle text-red-400"></i>각종 허가·인허가 절차</li>
              <li class="flex items-center gap-2"><i class="fas fa-times-circle text-red-400"></i>설비·장비 설치</li>
              <li class="flex items-center gap-2"><i class="fas fa-times-circle text-red-400"></i>교육 2~4주</li>
            </ul>
          </div>
          <div class="bg-brand-orange/5 rounded-2xl p-8 border-2 border-brand-orange/20 text-center">
            <h3 class="font-bold text-brand-orange mb-4"><i class="fas fa-smile mr-2"></i>다쏜다</h3>
            <p class="text-4xl font-black text-brand-orange mb-4">7일!</p>
            <ul class="space-y-2 text-left text-navy-900 text-sm font-medium">
              <li class="flex items-center gap-2"><i class="fas fa-check-circle text-green-500"></i>인테리어 강제 없음</li>
              <li class="flex items-center gap-2"><i class="fas fa-check-circle text-green-500"></i>허가 절차 없음</li>
              <li class="flex items-center gap-2"><i class="fas fa-check-circle text-green-500"></i>본사 전산·마케팅 세팅 제공</li>
              <li class="flex items-center gap-2"><i class="fas fa-check-circle text-green-500"></i>3일 집중 교육만으로 시작</li>
            </ul>
          </div>
        </div>

        <!-- 7일 타임라인 -->
        <div class="bg-navy-50 rounded-2xl p-8 md:p-12 mb-12">
          <h3 class="text-2xl font-black text-navy-900 text-center mb-8">실제 7일 오픈 <span class="text-brand-orange">타임라인</span></h3>
          <div class="max-w-3xl mx-auto space-y-6">
            <div class="flex gap-4 items-start">
              <div class="w-12 h-12 bg-navy-500 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">월</div>
              <div><p class="text-sm text-brand-orange font-bold">Day 1</p><p class="font-bold text-navy-900">본사 상담 & 계약</p><p class="text-gray-500 text-sm">무료 상담 후 간편 계약 체결</p></div>
            </div>
            <div class="flex gap-4 items-start">
              <div class="w-12 h-12 bg-navy-500 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">화</div>
              <div><p class="text-sm text-brand-orange font-bold">Day 2</p><p class="font-bold text-navy-900">행정 처리 시작</p><p class="text-gray-500 text-sm">승낙서·보증보험 본사 대행</p></div>
            </div>
            <div class="flex gap-4 items-start">
              <div class="w-12 h-12 bg-navy-500 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">수~금</div>
              <div><p class="text-sm text-brand-orange font-bold">Day 3~5</p><p class="font-bold text-navy-900">3일 집중 교육</p><p class="text-gray-500 text-sm">실전 위주 교육 수료</p></div>
            </div>
            <div class="flex gap-4 items-start">
              <div class="w-12 h-12 bg-navy-500 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">토</div>
              <div><p class="text-sm text-brand-orange font-bold">Day 6</p><p class="font-bold text-navy-900">전산·채널 세팅</p><p class="text-gray-500 text-sm">앱, 카카오, 마케팅 채널 본사 세팅</p></div>
            </div>
            <div class="flex gap-4 items-start">
              <div class="w-12 h-12 gradient-orange rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">일</div>
              <div><p class="text-sm text-brand-orange font-bold">Day 7</p><p class="font-bold text-navy-900 text-brand-orange">오픈! 첫 고객 문의·계약 시작</p><p class="text-gray-500 text-sm">빠른 시작 = 빠른 수익</p></div>
            </div>
          </div>
        </div>

        <div class="text-center">
          <p class="text-gray-500 mb-4 text-sm">* 온라인 창업은 사전승낙서 발급 절차로 약간 더 소요될 수 있습니다</p>
          <a href="/lp14" class="gradient-orange text-white px-8 py-4 rounded-full font-bold inline-flex items-center gap-2 cta-pulse text-lg" onclick="trackCTA('lp10')"><i class="fas fa-paper-plane"></i>7일 오픈 상담 신청</a>
        </div>
      </div>
    </section>`,

  lp11: `
    <section class="gradient-navy relative overflow-hidden py-24 md:py-32">
      <div class="max-w-5xl mx-auto px-4 text-center relative z-10 animate-fade-in">
        <span class="inline-block bg-indigo-500/20 text-indigo-300 px-4 py-1.5 rounded-full text-sm font-medium mb-6"><i class="fas fa-shield-alt mr-1"></i>상권 보호</span>
        <h1 class="text-4xl md:text-5xl font-black text-white leading-tight mb-6">내 상권은 <span class="text-brand-orange">나만의 것!</span><br>다쏜다 상권보호 시스템</h1>
        <p class="text-gray-300 text-lg max-w-2xl mx-auto">같은 지역에 다쏜다 매장은 단 1곳! 선점하면 독점적 권리를 보장합니다.</p>
      </div>
    </section>

    <section class="py-20 bg-white">
      <div class="max-w-5xl mx-auto px-4">
        <div class="bg-red-50 border-2 border-red-200 rounded-2xl p-8 text-center mb-16">
          <h3 class="text-xl font-black text-red-600 mb-3"><i class="fas fa-exclamation-triangle mr-2"></i>인기 지역은 빠르게 마감됩니다!</h3>
          <p class="text-gray-600 mb-4">현재 운영 매장 <strong class="text-brand-orange">200호점</strong>, 오픈 준비 중 <strong class="text-brand-orange">70분 이상</strong></p>
          <p class="text-gray-500 text-sm">먼저 신청한 분이 해당 지역을 선점합니다. 다른 점주가 먼저 등록하면 그 지역은 마감됩니다.</p>
        </div>

        <div class="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h2 class="text-2xl font-black text-navy-900 mb-6">상권 보호란?</h2>
            <div class="space-y-4">
              <div class="flex items-start gap-4 bg-green-50 rounded-xl p-5">
                <div class="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0"><i class="fas fa-check text-green-500"></i></div>
                <div><h4 class="font-bold text-navy-900 mb-1">1지역 1매장 원칙</h4><p class="text-gray-500 text-sm">같은 지역에 다쏜다 매장은 한 곳만 오픈합니다. 같은 브랜드끼리 경쟁할 일이 없습니다.</p></div>
              </div>
              <div class="flex items-start gap-4 bg-green-50 rounded-xl p-5">
                <div class="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0"><i class="fas fa-check text-green-500"></i></div>
                <div><h4 class="font-bold text-navy-900 mb-1">선착순 마감</h4><p class="text-gray-500 text-sm">원하는 지역이 있다면 빠르게 상담 신청하세요. 다른 분이 먼저 등록하면 해당 지역은 마감됩니다.</p></div>
              </div>
              <div class="flex items-start gap-4 bg-green-50 rounded-xl p-5">
                <div class="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0"><i class="fas fa-check text-green-500"></i></div>
                <div><h4 class="font-bold text-navy-900 mb-1">안정적 운영 보장</h4><p class="text-gray-500 text-sm">경쟁 없는 환경에서 안정적으로 사업을 키울 수 있습니다.</p></div>
              </div>
            </div>
          </div>
          <div class="bg-white rounded-2xl p-8 border border-gray-100 shadow-lg">
            <h3 class="text-xl font-bold text-navy-900 mb-6 text-center">점주님 실제 후기</h3>
            <div class="bg-gray-50 rounded-xl p-5 mb-4">
              <p class="text-gray-600 text-sm italic mb-3">"제가 1주일만 늦었으면 그 지역을 다른 분이 가져갈 뻔했어요. 빠르게 결정하길 잘했습니다. 지금 그 지역에서 혼자 안정적으로 운영 중이에요."</p>
              <p class="text-navy-900 font-bold text-sm text-right">- 실제 점주님</p>
            </div>
            <div class="bg-gray-50 rounded-xl p-5">
              <p class="text-gray-600 text-sm italic mb-3">"상권보호 덕분에 마음 편하게 영업합니다. 같은 브랜드끼리 경쟁할 걱정이 없으니까요."</p>
              <p class="text-navy-900 font-bold text-sm text-right">- 실제 점주님</p>
            </div>
          </div>
        </div>

        <div class="text-center">
          <a href="/lp14" class="gradient-orange text-white px-8 py-4 rounded-full font-bold inline-flex items-center gap-2 cta-pulse text-lg" onclick="trackCTA('lp11')"><i class="fas fa-map-marker-alt"></i>내 원하는 지역 상담 받기</a>
        </div>
      </div>
    </section>`,

  lp12: `
    <section class="gradient-navy relative overflow-hidden py-24 md:py-32">
      <div class="max-w-5xl mx-auto px-4 text-center relative z-10 animate-fade-in">
        <span class="inline-block bg-green-500/20 text-green-300 px-4 py-1.5 rounded-full text-sm font-medium mb-6"><i class="fas fa-trophy mr-1"></i>성공 사례</span>
        <h1 class="text-4xl md:text-5xl font-black text-white leading-tight mb-6">통신 경험 제로에서<br>첫달 <span class="text-brand-orange">4,700만원!</span></h1>
        <p class="text-gray-300 text-lg max-w-2xl mx-auto">수원다 점주님 실제 후기 - 40대 초반, 통신 경험 전무</p>
      </div>
    </section>

    <section class="py-20 bg-white">
      <div class="max-w-5xl mx-auto px-4">
        <!-- 점주 프로필 -->
        <div class="bg-navy-50 rounded-2xl p-8 mb-12">
          <div class="flex flex-col md:flex-row items-center gap-6">
            <div class="w-20 h-20 gradient-orange rounded-full flex items-center justify-center text-white text-3xl font-black flex-shrink-0">수</div>
            <div class="text-center md:text-left">
              <h3 class="text-xl font-black text-navy-900 mb-2">수원다 점주님</h3>
              <p class="text-gray-500">40대 초반 · 통신업 경험 전무 · 투자금 199만원</p>
            </div>
            <div class="md:ml-auto bg-brand-orange/10 rounded-xl p-4 text-center">
              <p class="text-sm text-gray-600">첫달 정산 금액</p>
              <p class="text-3xl font-black text-brand-orange">4,700만원</p>
            </div>
          </div>
        </div>

        <!-- 성공 과정 -->
        <div class="mb-12">
          <h3 class="text-2xl font-black text-navy-900 text-center mb-8">성공까지의 <span class="text-brand-orange">4단계</span></h3>
          <div class="grid md:grid-cols-4 gap-6">
            <div class="bg-gray-50 rounded-2xl p-6 text-center border border-gray-100">
              <div class="w-12 h-12 gradient-orange rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold">1</div>
              <h4 class="font-bold text-navy-900 mb-2">본사 상담</h4>
              <p class="text-gray-500 text-sm">무료 상담 후 사업 가능성 확인</p>
            </div>
            <div class="bg-gray-50 rounded-2xl p-6 text-center border border-gray-100">
              <div class="w-12 h-12 gradient-orange rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold">2</div>
              <h4 class="font-bold text-navy-900 mb-2">3일 교육</h4>
              <p class="text-gray-500 text-sm">통신 기초부터 실전까지</p>
            </div>
            <div class="bg-gray-50 rounded-2xl p-6 text-center border border-gray-100">
              <div class="w-12 h-12 gradient-orange rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold">3</div>
              <h4 class="font-bold text-navy-900 mb-2">마케팅 세팅</h4>
              <p class="text-gray-500 text-sm">본사가 전부 셋팅 완료</p>
            </div>
            <div class="bg-gray-50 rounded-2xl p-6 text-center border border-gray-100">
              <div class="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold">4</div>
              <h4 class="font-bold text-navy-900 mb-2">2주 만에 첫 개통!</h4>
              <p class="text-gray-500 text-sm">이후 매출 꾸준히 상승</p>
            </div>
          </div>
        </div>

        <!-- 핵심 성공 요인 -->
        <div class="bg-brand-orange/5 border-2 border-brand-orange/20 rounded-2xl p-8 mb-12">
          <h3 class="text-xl font-black text-navy-900 text-center mb-6">핵심 성공 비결</h3>
          <p class="text-gray-600 text-center max-w-2xl mx-auto leading-relaxed">인터넷, 가전 렌탈을 함께 판매하는 <strong class="text-brand-orange">업셀링(크로스셀링) 전략</strong>으로 객단가를 극대화했습니다. 경험이 없어도 본사 교육과 지원으로 첫달부터 수천만원 매출이 가능합니다.</p>
        </div>

        <div class="text-center">
          <p class="text-gray-400 text-sm mb-4">* 3개월째 꾸준한 매출 유지 중</p>
          <a href="/lp14" class="gradient-orange text-white px-8 py-4 rounded-full font-bold inline-flex items-center gap-2 cta-pulse text-lg" onclick="trackCTA('lp12')"><i class="fas fa-paper-plane"></i>나도 성공 스토리 만들기</a>
        </div>
      </div>
    </section>`,

  lp13: `
    <section class="gradient-navy relative overflow-hidden py-24 md:py-32">
      <div class="max-w-5xl mx-auto px-4 text-center relative z-10 animate-fade-in">
        <span class="inline-block bg-blue-500/20 text-blue-300 px-4 py-1.5 rounded-full text-sm font-medium mb-6"><i class="fas fa-user-tie mr-1"></i>부업 후기</span>
        <h1 class="text-4xl md:text-5xl font-black text-white leading-tight mb-6">직장 다니면서 <span class="text-brand-orange">월 350만원?</span><br>부업 점주님 실제 후기</h1>
        <p class="text-gray-300 text-lg max-w-2xl mx-auto">본업을 유지하면서도 안정적인 추가 수입을 만드는 방법</p>
      </div>
    </section>

    <section class="py-20 bg-white">
      <div class="max-w-5xl mx-auto px-4">
        <!-- 전북 점주님 -->
        <div class="grid md:grid-cols-2 gap-8 mb-12">
          <div class="card-hover bg-white rounded-2xl p-8 border border-gray-100">
            <div class="flex items-center gap-4 mb-6">
              <div class="w-14 h-14 gradient-orange rounded-full flex items-center justify-center text-white font-bold text-xl">전</div>
              <div>
                <p class="font-bold text-navy-900 text-lg">전북 점주님</p>
                <p class="text-gray-400 text-sm">직장인 · 부업</p>
              </div>
              <div class="ml-auto bg-brand-orange/10 rounded-lg px-4 py-2"><p class="font-black text-brand-orange">월 350만원</p></div>
            </div>
            <div class="bg-gray-50 rounded-xl p-5 mb-4">
              <h4 class="font-bold text-navy-900 mb-3">하루 일과</h4>
              <div class="space-y-2 text-sm">
                <div class="flex items-center gap-3"><span class="text-gray-400 w-20">09:00~18:00</span><span class="text-navy-900">본업 (회사 출근)</span></div>
                <div class="flex items-center gap-3"><span class="text-gray-400 w-20">19:00~22:00</span><span class="text-navy-900 font-medium text-brand-orange">부업 상담 (하루 2~3시간)</span></div>
              </div>
            </div>
            <p class="text-gray-600 text-sm leading-relaxed">"퇴근 후 2~3시간만 투자하는데 월 350만원이 추가로 들어옵니다. 때로는 본업 월급보다 더 벌 때도 있어요. 본사가 CS와 마케팅을 다 해주니까 저는 상담만 합니다."</p>
          </div>

          <div class="card-hover bg-white rounded-2xl p-8 border border-gray-100">
            <div class="flex items-center gap-4 mb-6">
              <div class="w-14 h-14 bg-navy-500 rounded-full flex items-center justify-center text-white font-bold text-xl">양</div>
              <div>
                <p class="font-bold text-navy-900 text-lg">양주 점주님</p>
                <p class="text-gray-400 text-sm">육아맘 · 부업</p>
              </div>
              <div class="ml-auto bg-brand-orange/10 rounded-lg px-4 py-2"><p class="font-black text-brand-orange">월 240만원</p></div>
            </div>
            <div class="bg-gray-50 rounded-xl p-5 mb-4">
              <h4 class="font-bold text-navy-900 mb-3">운영 방식</h4>
              <div class="space-y-2 text-sm">
                <div class="flex items-center gap-3"><span class="text-gray-400">아이 재우고</span><span class="text-navy-900 font-medium text-brand-orange">하루 2~3시간 상담</span></div>
                <div class="flex items-center gap-3"><span class="text-gray-400">고정비</span><span class="text-navy-900 font-medium text-brand-orange">매장 임대료 0원</span></div>
              </div>
            </div>
            <p class="text-gray-600 text-sm leading-relaxed">"아이를 재우고 2~3시간 정도 하는데 월 240만원이 들어와요. 매장 임대료도 없으니 거의 다 순수익이에요. 육아 중에도 할 수 있어서 정말 좋습니다."</p>
          </div>
        </div>

        <!-- 핵심 포인트 -->
        <div class="gradient-navy rounded-2xl p-8 text-center text-white mb-12">
          <div class="grid md:grid-cols-3 gap-8">
            <div><p class="text-3xl font-black text-brand-orange mb-2">2~3시간</p><p class="text-gray-300 text-sm">하루 투자 시간</p></div>
            <div><p class="text-3xl font-black text-brand-orange mb-2">0원</p><p class="text-gray-300 text-sm">매장 임대료·고정비</p></div>
            <div><p class="text-3xl font-black text-brand-orange mb-2">240~350만원</p><p class="text-gray-300 text-sm">월 추가 수입</p></div>
          </div>
        </div>

        <div class="text-center">
          <a href="/lp14" class="gradient-orange text-white px-8 py-4 rounded-full font-bold inline-flex items-center gap-2 cta-pulse text-lg" onclick="trackCTA('lp13')"><i class="fas fa-paper-plane"></i>부업 상담 신청하기</a>
        </div>
      </div>
    </section>`,
}

export function lp07Page(slug: string): string {
  const idx = LP_DATA.findIndex(p => p.slug === slug)
  const current = LP_DATA[idx]
  const next = LP_DATA[idx + 1]
  const content = mofuContent[slug] || mofuContent['lp07']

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

  return pageLayout(current.title, slug, 'mofu', content + nextBanner)
}
