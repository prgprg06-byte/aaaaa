import { pageLayout, LP_DATA } from '../layout'

const tofuContent: Record<string, string> = {
  lp01: `
    <!-- Hero -->
    <section class="gradient-navy relative overflow-hidden py-24 md:py-32">
      <div class="absolute inset-0 opacity-5"><div class="absolute top-20 right-20 w-96 h-96 bg-brand-orange rounded-full blur-3xl"></div></div>
      <div class="max-w-5xl mx-auto px-4 text-center relative z-10 animate-fade-in">
        <div class="inline-flex items-center gap-2 bg-brand-orange/20 text-brand-orange px-4 py-1.5 rounded-full text-sm font-medium mb-6">
          <i class="fas fa-fire"></i>4개월 만에 200호점 돌파!
        </div>
        <h1 class="text-4xl md:text-6xl font-black text-white leading-tight mb-6">다쏜다 창업,<br><span class="text-brand-orange">왜 이렇게 빠르게</span><br>성장했을까?</h1>
        <p class="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mb-4">2025년 6월 기준, 운영 매장 200호점 돌파.<br>일반 프랜차이즈가 100호점 도달에 2~3년 걸리는 것과 비교하면<br><strong class="text-brand-orange">약 10배 빠른 성장 속도</strong>입니다.</p>
        <p class="text-gray-400 text-sm mb-10">+ 현재 오픈 준비 중인 예비 점주님만 70분 이상</p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="/lp14" class="gradient-orange text-white px-8 py-4 rounded-full text-lg font-bold shadow-xl cta-pulse" onclick="trackCTA('lp01')"><i class="fas fa-paper-plane mr-2"></i>무료 상담 신청</a>
          <a href="/lp02" class="glass text-white px-8 py-4 rounded-full text-lg font-semibold"><i class="fas fa-arrow-right mr-2"></i>더 알아보기</a>
        </div>
      </div>
    </section>

    <!-- Why So Fast -->
    <section class="py-20 bg-white">
      <div class="max-w-6xl mx-auto px-4">
        <div class="text-center mb-16">
          <h2 class="text-3xl md:text-4xl font-black text-navy-900 mb-4">다쏜다가 <span class="text-brand-orange">빠르게 성장하는 이유</span></h2>
          <p class="text-gray-500">구조가 다르면 결과도 다릅니다</p>
        </div>
        <div class="grid md:grid-cols-3 gap-8">
          <div class="card-hover bg-white rounded-2xl p-8 border border-gray-100 text-center">
            <div class="w-16 h-16 gradient-orange rounded-2xl flex items-center justify-center mx-auto mb-6"><i class="fas fa-won-sign text-white text-2xl"></i></div>
            <h3 class="text-xl font-bold text-navy-900 mb-3">초저비용 창업</h3>
            <p class="text-gray-500 leading-relaxed">창업 비용 <strong class="text-brand-orange">199만원</strong>(VAT 별도). 가맹비 0원, 로열티 0원, 보증금 0원, 인테리어 강제 없음. 일반 프랜차이즈의 1/10 수준.</p>
          </div>
          <div class="card-hover bg-white rounded-2xl p-8 border border-gray-100 text-center">
            <div class="w-16 h-16 bg-navy-500 rounded-2xl flex items-center justify-center mx-auto mb-6"><i class="fas fa-handshake text-white text-2xl"></i></div>
            <h3 class="text-xl font-bold text-navy-900 mb-3">Win-Win 수익 구조</h3>
            <p class="text-gray-500 leading-relaxed">본사는 통신 정책에서 수익을 얻고, <strong class="text-brand-orange">점주 매출의 100%가 점주 계좌로 직접 입금</strong>됩니다. 본사와 점주가 이해관계가 일치합니다.</p>
          </div>
          <div class="card-hover bg-white rounded-2xl p-8 border border-gray-100 text-center">
            <div class="w-16 h-16 bg-green-500 rounded-2xl flex items-center justify-center mx-auto mb-6"><i class="fas fa-laptop-house text-white text-2xl"></i></div>
            <h3 class="text-xl font-bold text-navy-900 mb-3">온라인 비대면 승인</h3>
            <p class="text-gray-500 leading-relaxed">매장 없이도 시작 가능. 온라인 비대면 개통 시스템으로 전국 어디서나 영업할 수 있습니다.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Core Advantages -->
    <section class="py-20 bg-gray-50">
      <div class="max-w-6xl mx-auto px-4">
        <div class="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 class="text-3xl font-black text-navy-900 mb-6">왜 점주님들이<br><span class="text-brand-orange">다쏜다를 선택할까?</span></h2>
            <div class="space-y-5">
              <div class="flex items-start gap-4 bg-white rounded-xl p-5 border border-gray-100">
                <div class="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0"><i class="fas fa-check text-green-500"></i></div>
                <div><h4 class="font-bold text-navy-900 mb-1">인테리어 규정 없음</h4><p class="text-gray-500 text-sm">기존 매장 그대로 사용 가능. 추가 비용 부담 제로.</p></div>
              </div>
              <div class="flex items-start gap-4 bg-white rounded-xl p-5 border border-gray-100">
                <div class="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0"><i class="fas fa-check text-green-500"></i></div>
                <div><h4 class="font-bold text-navy-900 mb-1">상권 보호 (지역 독점권)</h4><p class="text-gray-500 text-sm">같은 지역에 다쏜다 매장 1곳만! 경쟁 없이 안정적 운영.</p></div>
              </div>
              <div class="flex items-start gap-4 bg-white rounded-xl p-5 border border-gray-100">
                <div class="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0"><i class="fas fa-check text-green-500"></i></div>
                <div><h4 class="font-bold text-navy-900 mb-1">빠른 오픈 프로세스</h4><p class="text-gray-500 text-sm">상담부터 오픈까지 최단 7일. 온라인 창업은 1개월 이내.</p></div>
              </div>
            </div>
          </div>
          <div class="bg-white rounded-2xl p-8 border border-gray-100 shadow-lg">
            <h3 class="text-xl font-bold text-navy-900 mb-6 text-center"><i class="fas fa-chart-line text-brand-orange mr-2"></i>성장 현황</h3>
            <div class="space-y-6">
              <div><div class="flex justify-between mb-2"><span class="text-sm font-medium text-gray-600">누적 개설 매장</span><span class="text-sm font-bold text-navy-900">200+ 호점</span></div><div class="w-full bg-gray-200 rounded-full h-3"><div class="gradient-orange rounded-full h-3 progress-bar" style="width:92%"></div></div></div>
              <div><div class="flex justify-between mb-2"><span class="text-sm font-medium text-gray-600">오픈 준비 중</span><span class="text-sm font-bold text-navy-900">70+ 분</span></div><div class="w-full bg-gray-200 rounded-full h-3"><div class="bg-blue-500 rounded-full h-3 progress-bar" style="width:70%"></div></div></div>
              <div><div class="flex justify-between mb-2"><span class="text-sm font-medium text-gray-600">성장 속도 (vs 일반)</span><span class="text-sm font-bold text-navy-900">약 10배</span></div><div class="w-full bg-gray-200 rounded-full h-3"><div class="bg-green-500 rounded-full h-3 progress-bar" style="width:95%"></div></div></div>
            </div>
            <div class="mt-6 bg-brand-orange/5 rounded-xl p-4 text-center">
              <p class="text-sm text-gray-600">일반 프랜차이즈 100호점 달성</p>
              <p class="text-lg font-bold text-gray-400 line-through">2~3년</p>
              <p class="text-sm text-gray-600 mt-2">다쏜다 200호점 달성</p>
              <p class="text-2xl font-black text-brand-orange">단 4개월</p>
            </div>
          </div>
        </div>
      </div>
    </section>`,

  lp02: `
    <section class="gradient-navy relative overflow-hidden py-24 md:py-32">
      <div class="max-w-5xl mx-auto px-4 text-center relative z-10 animate-fade-in">
        <span class="inline-block bg-blue-500/20 text-blue-300 px-4 py-1.5 rounded-full text-sm font-medium mb-6">COMPARISON</span>
        <h1 class="text-4xl md:text-6xl font-black text-white leading-tight mb-6">왜 <span class="text-brand-orange">다쏜다</span>인가?<br>다른 곳과 뭐가 다를까요</h1>
        <p class="text-gray-300 text-lg max-w-2xl mx-auto">같은 통신 창업이라도 구조가 다르면 결과가 다릅니다.<br>다쏜다만의 <strong class="text-white">5가지 핵심 차이</strong>를 확인하세요.</p>
      </div>
    </section>

    <!-- 5 Differences -->
    <section class="py-20 bg-white">
      <div class="max-w-6xl mx-auto px-4">
        <div class="grid md:grid-cols-1 gap-6 mb-16">
          <div class="card-hover bg-white rounded-2xl p-8 border border-gray-100">
            <div class="flex items-start gap-6">
              <div class="w-14 h-14 gradient-orange rounded-2xl flex items-center justify-center flex-shrink-0"><span class="text-white text-2xl font-black">1</span></div>
              <div>
                <h3 class="text-xl font-bold text-navy-900 mb-3">초기 비용: 199만원 vs 1,000~5,000만원</h3>
                <p class="text-gray-500 leading-relaxed">일반 프랜차이즈는 가맹비, 로열티, 보증금, 인테리어비까지 수천만원이 들지만 다쏜다는 <strong class="text-brand-orange">단 199만원</strong>(VAT 별도)으로 시작합니다. 가맹비 0원, 로열티 0원, 보증금 0원, 인테리어 강제 없음.</p>
              </div>
            </div>
          </div>
          <div class="card-hover bg-white rounded-2xl p-8 border border-gray-100">
            <div class="flex items-start gap-6">
              <div class="w-14 h-14 gradient-orange rounded-2xl flex items-center justify-center flex-shrink-0"><span class="text-white text-2xl font-black">2</span></div>
              <div>
                <h3 class="text-xl font-bold text-navy-900 mb-3">업계 최고 수수료율</h3>
                <p class="text-gray-500 leading-relaxed">같은 개통 1건이라도 다쏜다에서 하면 수수료가 다릅니다. <strong class="text-brand-orange">건당 수익이 더 높아</strong> 같은 노력으로 더 많은 수입을 올릴 수 있습니다. 점주님의 매출 100%가 점주 계좌로 직입금됩니다.</p>
              </div>
            </div>
          </div>
          <div class="card-hover bg-white rounded-2xl p-8 border border-gray-100">
            <div class="flex items-start gap-6">
              <div class="w-14 h-14 gradient-orange rounded-2xl flex items-center justify-center flex-shrink-0"><span class="text-white text-2xl font-black">3</span></div>
              <div>
                <h3 class="text-xl font-bold text-navy-900 mb-3">오프라인 + 온라인 이중 채널</h3>
                <p class="text-gray-500 leading-relaxed">일반 대리점은 매장에서만 영업합니다. 다쏜다는 <strong class="text-brand-orange">매장(오프라인) + 온라인(비대면)</strong> 두 채널로 동시에 영업 가능합니다. 매장이 없어도 비대면으로 전국 고객을 대상으로 영업할 수 있습니다.</p>
              </div>
            </div>
          </div>
          <div class="card-hover bg-white rounded-2xl p-8 border border-gray-100">
            <div class="flex items-start gap-6">
              <div class="w-14 h-14 gradient-orange rounded-2xl flex items-center justify-center flex-shrink-0"><span class="text-white text-2xl font-black">4</span></div>
              <div>
                <h3 class="text-xl font-bold text-navy-900 mb-3">본사 마케팅 100% 지원</h3>
                <p class="text-gray-500 leading-relaxed">다른 프랜차이즈는 마케팅을 점주가 직접 해야 합니다. 다쏜다는 <strong class="text-brand-orange">카카오 비즈채널, 네이버 플레이스, 블로그, 광고까지 본사가 전부 셋팅</strong>해드립니다. 점주님 광고비 부담 0원.</p>
              </div>
            </div>
          </div>
          <div class="card-hover bg-white rounded-2xl p-8 border border-gray-100">
            <div class="flex items-start gap-6">
              <div class="w-14 h-14 gradient-orange rounded-2xl flex items-center justify-center flex-shrink-0"><span class="text-white text-2xl font-black">5</span></div>
              <div>
                <h3 class="text-xl font-bold text-navy-900 mb-3">Win-Win 구조 (본사 수익 = 점주 성장)</h3>
                <p class="text-gray-500 leading-relaxed">본사는 점주 매출에서 수익을 가져가지 않습니다. <strong class="text-brand-orange">본사는 통신사 정책에서 수익</strong>을 얻기 때문에, 점주가 잘 되어야 본사도 잘 됩니다. 그래서 지원이 진심입니다.</p>
              </div>
            </div>
          </div>
        </div>

        <!-- 점주 후기 -->
        <div class="bg-navy-50 rounded-2xl p-8 mb-12">
          <h3 class="text-xl font-bold text-navy-900 text-center mb-6"><i class="fas fa-quote-left text-brand-orange mr-2"></i>실제 점주님 후기</h3>
          <div class="max-w-3xl mx-auto bg-white rounded-xl p-6 border border-gray-100">
            <p class="text-gray-600 leading-relaxed italic mb-4">"전에 다른 데서 통신 일 해봤는데, 수수료가 이렇게까지 차이 나는 줄 몰랐어요. 같은 건수를 해도 다쏜다 수수료가 훨씬 높아서 지금은 월수입이 거의 두 배 이상 늘었습니다."</p>
            <p class="text-navy-900 font-bold text-sm text-right">- 실제 다쏜다 점주님</p>
          </div>
        </div>

        <div class="text-center">
          <a href="/lp14" class="gradient-orange text-white px-8 py-4 rounded-full text-lg font-bold shadow-xl inline-flex items-center gap-2 cta-pulse" onclick="trackCTA('lp02')"><i class="fas fa-paper-plane"></i>무료 상담으로 자세히 알아보기</a>
        </div>
      </div>
    </section>`,

  lp03: `
    <section class="gradient-navy relative overflow-hidden py-24 md:py-32">
      <div class="max-w-5xl mx-auto px-4 text-center relative z-10 animate-fade-in">
        <span class="inline-block bg-green-500/20 text-green-300 px-4 py-1.5 rounded-full text-sm font-medium mb-6"><i class="fas fa-chart-bar mr-1"></i>수익 구조 공개</span>
        <h1 class="text-4xl md:text-5xl font-black text-white leading-tight mb-6">신규 매장 첫 달 매출<br><span class="text-brand-orange">4,700만원</span>의 비밀</h1>
        <p class="text-gray-300 text-lg max-w-2xl mx-auto mb-4">휴대폰, 인터넷, 렌탈을 묶어서 파는 번들 판매 전략으로<br>고객 1명에게 약 3건의 계약을 성사시킵니다.</p>
      </div>
    </section>

    <!-- Revenue Structure -->
    <section class="py-20 bg-white">
      <div class="max-w-6xl mx-auto px-4">
        <div class="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h2 class="text-2xl md:text-3xl font-black text-navy-900 mb-6">고객 1명 = <span class="text-brand-orange">계약 3건</span></h2>
            <p class="text-gray-500 leading-relaxed mb-6">다쏜다는 단순히 휴대폰만 파는 것이 아닙니다. 고객 한 분이 오시면 휴대폰 + 인터넷/TV + 렌탈 상품까지 자연스럽게 묶어서 판매합니다.</p>
            <div class="space-y-4">
              <div class="flex items-center gap-4 bg-gray-50 rounded-xl p-5 border border-gray-100">
                <div class="w-12 h-12 gradient-orange rounded-xl flex items-center justify-center flex-shrink-0"><i class="fas fa-mobile-alt text-white text-lg"></i></div>
                <div class="flex-1"><p class="font-bold text-navy-900">휴대폰 개통</p><p class="text-gray-400 text-sm">신규·번이·기변</p></div>
                <span class="font-black text-brand-orange">건당 20~30만원</span>
              </div>
              <div class="flex items-center gap-4 bg-gray-50 rounded-xl p-5 border border-gray-100">
                <div class="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center flex-shrink-0"><i class="fas fa-wifi text-white text-lg"></i></div>
                <div class="flex-1"><p class="font-bold text-navy-900">인터넷/TV</p><p class="text-gray-400 text-sm">결합 할인 유치</p></div>
                <span class="font-black text-blue-500">추가 수수료</span>
              </div>
              <div class="flex items-center gap-4 bg-gray-50 rounded-xl p-5 border border-gray-100">
                <div class="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center flex-shrink-0"><i class="fas fa-blender text-white text-lg"></i></div>
                <div class="flex-1"><p class="font-bold text-navy-900">렌탈 상품</p><p class="text-gray-400 text-sm">정수기·공기청정기·안마의자</p></div>
                <span class="font-black text-green-500">추가 수수료</span>
              </div>
            </div>
          </div>
          <div class="bg-gradient-to-br from-navy-500 to-navy-800 rounded-3xl p-8 text-white">
            <h3 class="text-2xl font-bold text-center mb-6">실제 수익 시뮬레이션</h3>
            <div class="space-y-4">
              <div class="bg-white/10 rounded-xl p-4">
                <p class="text-sm text-gray-300">4대 통신사 모두 취급</p>
                <p class="text-lg font-bold">SKT · KT · LG U+ · 알뜰폰</p>
              </div>
              <div class="bg-white/10 rounded-xl p-4">
                <p class="text-sm text-gray-300">건당 수익 범위</p>
                <p class="text-2xl font-black text-brand-orange">20만원 ~ 30만원</p>
              </div>
              <div class="bg-white/10 rounded-xl p-4">
                <p class="text-sm text-gray-300">번들 판매 시 고객 1명당</p>
                <p class="text-2xl font-black text-brand-orange">약 3건 계약 성사</p>
              </div>
              <div class="bg-brand-orange/20 border border-brand-orange/30 rounded-xl p-4 text-center">
                <p class="text-sm text-gray-300">신규 매장 첫 달 실제 매출</p>
                <p class="text-3xl font-black text-brand-orange">4,700만원</p>
              </div>
            </div>
            <p class="text-center text-gray-400 text-xs mt-4">* 자세한 정책과 수수료는 상담 시 공개됩니다</p>
          </div>
        </div>

        <!-- Lead Magnet -->
        <div class="bg-navy-50 rounded-2xl p-8 md:p-12">
          <div class="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 class="text-2xl font-black text-navy-900 mb-4">이걸 모르고 창업하면<br><span class="text-brand-orange">5년을 버티기 어렵습니다</span></h3>
              <p class="text-gray-500 mb-6">창업 전 반드시 알아야 할 통신 사업의 수익 구조와 성공 전략을 무료 전자책으로 정리했습니다.</p>
              <ul class="space-y-2 text-sm text-gray-600">
                <li class="flex items-center gap-2"><i class="fas fa-check text-green-500"></i>생존 창업 vs 성장 창업의 차이</li>
                <li class="flex items-center gap-2"><i class="fas fa-check text-green-500"></i>다중 수익 구조의 원리</li>
                <li class="flex items-center gap-2"><i class="fas fa-check text-green-500"></i>본사 선택 체크리스트</li>
                <li class="flex items-center gap-2"><i class="fas fa-check text-green-500"></i>첫 달부터 매출 올리는 법</li>
              </ul>
            </div>
            <div class="bg-white rounded-2xl p-6 border border-gray-200">
              <div class="text-center mb-4">
                <div class="w-16 h-16 bg-brand-orange/10 rounded-2xl flex items-center justify-center mx-auto mb-3"><i class="fas fa-book-open text-brand-orange text-2xl"></i></div>
                <h4 class="text-lg font-bold text-navy-900">무료 전자책 받기</h4>
                <p class="text-gray-400 text-sm">이메일로 즉시 전달됩니다</p>
              </div>
              <form id="leadMagnetForm" class="space-y-3">
                <input type="text" name="name" placeholder="이름" class="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20">
                <input type="email" name="email" placeholder="이메일 주소 *" required class="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20">
                <button type="submit" class="w-full gradient-orange text-white py-3.5 rounded-xl font-bold text-lg hover:opacity-90 transition cta-pulse"><i class="fas fa-download mr-2"></i>무료 전자책 받기</button>
                <p class="text-center text-gray-400 text-xs">스팸 없음 · 언제든 수신 거부 가능</p>
              </form>
              <div id="leadMagnetSuccess" class="hidden py-6">
                <div class="text-center mb-5">
                  <div class="w-14 h-14 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-3"><i class="fas fa-check text-green-400 text-2xl"></i></div>
                  <h4 class="text-lg font-bold text-navy-900 mb-1">전자책 다운로드 준비 완료!</h4>
                  <p class="text-gray-400 text-sm">아래 버튼을 눌러 바로 받아보세요</p>
                </div>

                <a href="/ebook/dasonda-ebook.pdf" download="다쏜다_창업_생존전략_리포트.pdf"
                  class="w-full gradient-orange text-white py-3.5 rounded-xl font-bold text-base hover:opacity-90 transition flex items-center justify-center gap-2 mb-5">
                  <i class="fas fa-file-pdf"></i>PDF 다운로드하기
                </a>

                <div class="bg-navy-50 rounded-xl p-4 border border-navy-500/10">
                  <p class="text-navy-900 font-bold text-sm mb-1"><i class="fas fa-lightbulb text-brand-orange mr-1"></i>전자책만으로는 부족합니다</p>
                  <p class="text-gray-500 text-xs mb-3">실제 수익 구조와 최신 정책은<br>1:1 무료 상담에서 자세히 공개됩니다</p>
                  <a href="/lp14" class="w-full bg-navy-500 text-white py-2.5 rounded-lg font-bold text-sm hover:bg-navy-600 transition flex items-center justify-center gap-1.5">
                    <i class="fas fa-headset"></i>무료 상담 신청하기
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <script>
      document.getElementById('leadMagnetForm')?.addEventListener('submit', async(e)=>{
        e.preventDefault();
        const form = e.target;
        const data = { name: form.name.value, email: form.email.value };
        try {
          const res = await fetch('/api/lead-magnet',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});
          const json = await res.json();
          if(json.success){ localStorage.setItem('dasonda_lead_id',json.lead_id); form.classList.add('hidden'); document.getElementById('leadMagnetSuccess').classList.remove('hidden'); }
        } catch(e){ alert('잠시 후 다시 시도해주세요.'); }
      });
    </script>`,

  lp04: `
    <section class="gradient-navy relative overflow-hidden py-24 md:py-32">
      <div class="max-w-5xl mx-auto px-4 text-center relative z-10 animate-fade-in">
        <span class="inline-block bg-green-500/20 text-green-300 px-4 py-1.5 rounded-full text-sm font-medium mb-6"><i class="fas fa-home mr-1"></i>무점포 창업</span>
        <h1 class="text-4xl md:text-5xl font-black text-white leading-tight mb-6">매장 없이, 부업으로도 됩니다!<br><span class="text-brand-orange">무점포 창업의 비밀</span></h1>
        <p class="text-gray-300 text-lg max-w-2xl mx-auto">보증금도, 월세도, 인테리어비도 필요 없습니다.<br>스마트폰과 노트북만 있으면 시작할 수 있습니다.</p>
      </div>
    </section>

    <section class="py-20 bg-white">
      <div class="max-w-6xl mx-auto px-4">
        <div class="grid md:grid-cols-3 gap-8 mb-16">
          <div class="card-hover bg-white rounded-2xl p-8 border border-gray-100 text-center">
            <div class="w-16 h-16 bg-red-50 rounded-2xl flex items-center justify-center mx-auto mb-6"><i class="fas fa-times text-red-400 text-2xl"></i></div>
            <h3 class="font-bold text-lg mb-2 text-navy-900">보증금 X</h3>
            <p class="text-gray-500 text-sm">별도의 보증금이 필요 없습니다</p>
          </div>
          <div class="card-hover bg-white rounded-2xl p-8 border border-gray-100 text-center">
            <div class="w-16 h-16 bg-red-50 rounded-2xl flex items-center justify-center mx-auto mb-6"><i class="fas fa-times text-red-400 text-2xl"></i></div>
            <h3 class="font-bold text-lg mb-2 text-navy-900">월세 X</h3>
            <p class="text-gray-500 text-sm">고정 비용 부담이 없습니다</p>
          </div>
          <div class="card-hover bg-white rounded-2xl p-8 border border-gray-100 text-center">
            <div class="w-16 h-16 bg-red-50 rounded-2xl flex items-center justify-center mx-auto mb-6"><i class="fas fa-times text-red-400 text-2xl"></i></div>
            <h3 class="font-bold text-lg mb-2 text-navy-900">인테리어비 X</h3>
            <p class="text-gray-500 text-sm">집에서 바로 시작 가능합니다</p>
          </div>
        </div>

        <div class="bg-navy-50 rounded-2xl p-8 md:p-12 mb-12">
          <h3 class="text-2xl font-black text-navy-900 text-center mb-8">무점포 비대면 개통 <span class="text-brand-orange">프로세스</span></h3>
          <div class="grid md:grid-cols-5 gap-6">
            <div class="text-center">
              <div class="w-14 h-14 gradient-orange rounded-full flex items-center justify-center mx-auto mb-3 text-white text-xl font-black">1</div>
              <h4 class="font-bold text-navy-900 text-sm mb-1">고객 상담</h4>
              <p class="text-gray-500 text-xs">전화·카카오톡</p>
            </div>
            <div class="text-center">
              <div class="w-14 h-14 gradient-orange rounded-full flex items-center justify-center mx-auto mb-3 text-white text-xl font-black">2</div>
              <h4 class="font-bold text-navy-900 text-sm mb-1">QR 접수</h4>
              <p class="text-gray-500 text-xs">간편 QR 신청서</p>
            </div>
            <div class="text-center">
              <div class="w-14 h-14 gradient-orange rounded-full flex items-center justify-center mx-auto mb-3 text-white text-xl font-black">3</div>
              <h4 class="font-bold text-navy-900 text-sm mb-1">전자서명</h4>
              <p class="text-gray-500 text-xs">비대면 계약</p>
            </div>
            <div class="text-center">
              <div class="w-14 h-14 gradient-orange rounded-full flex items-center justify-center mx-auto mb-3 text-white text-xl font-black">4</div>
              <h4 class="font-bold text-navy-900 text-sm mb-1">택배 배송</h4>
              <p class="text-gray-500 text-xs">단말기 배송</p>
            </div>
            <div class="text-center">
              <div class="w-14 h-14 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-3 text-white text-xl font-black">5</div>
              <h4 class="font-bold text-navy-900 text-sm mb-1">비대면 개통</h4>
              <p class="text-gray-500 text-xs">개통 완료!</p>
            </div>
          </div>
          <p class="text-center text-gray-500 text-sm mt-6">점주님은 <strong class="text-brand-orange">상담만 하면 됩니다.</strong> 나머지는 시스템이 처리합니다.</p>
        </div>

        <div class="bg-brand-orange/5 border-2 border-brand-orange/20 rounded-2xl p-8 text-center">
          <p class="text-lg text-gray-600 mb-2">무점포 창업 실제 수익</p>
          <p class="text-5xl font-black text-brand-orange mb-2">월 980만원</p>
          <p class="text-gray-500 mb-6">경북 점주님 · 무점포 · 비대면 운영</p>
          <a href="/lp14" class="gradient-orange text-white px-8 py-4 rounded-full font-bold inline-flex items-center gap-2 cta-pulse" onclick="trackCTA('lp04')"><i class="fas fa-paper-plane"></i>무점포 창업 상담 받기</a>
        </div>
      </div>
    </section>`,

  lp05: `
    <section class="gradient-navy relative overflow-hidden py-24 md:py-32">
      <div class="max-w-5xl mx-auto px-4 text-center relative z-10 animate-fade-in">
        <span class="inline-block bg-purple-500/20 text-purple-300 px-4 py-1.5 rounded-full text-sm font-medium mb-6"><i class="fas fa-coins mr-1"></i>수익 구조</span>
        <h1 class="text-4xl md:text-5xl font-black text-white leading-tight mb-6">다쏜다의 <span class="text-brand-orange">5대 수익원</span><br>고객 1명 = 수익 5배</h1>
        <p class="text-gray-300 text-lg max-w-2xl mx-auto">한 고객에게 5가지 이상 상품을 판매하는 다중 수익 구조의 비밀을 알려드립니다</p>
      </div>
    </section>

    <section class="py-20 bg-white">
      <div class="max-w-6xl mx-auto px-4">
        <h2 class="text-3xl font-black text-navy-900 text-center mb-12">다쏜다의 <span class="text-brand-orange">5대 수익원</span></h2>
        <div class="grid md:grid-cols-5 gap-4 mb-12">
          <div class="card-hover bg-gray-50 rounded-2xl p-6 text-center border border-gray-100">
            <div class="w-14 h-14 gradient-orange rounded-xl flex items-center justify-center mx-auto mb-4"><i class="fas fa-mobile-alt text-white text-xl"></i></div>
            <h4 class="font-bold text-navy-900 mb-2">휴대폰 개통</h4>
            <p class="text-gray-500 text-xs">신규·번이·기변 수수료</p>
          </div>
          <div class="card-hover bg-gray-50 rounded-2xl p-6 text-center border border-gray-100">
            <div class="w-14 h-14 gradient-orange rounded-xl flex items-center justify-center mx-auto mb-4"><i class="fas fa-wifi text-white text-xl"></i></div>
            <h4 class="font-bold text-navy-900 mb-2">인터넷/TV</h4>
            <p class="text-gray-500 text-xs">결합 할인 유치 수수료</p>
          </div>
          <div class="card-hover bg-gray-50 rounded-2xl p-6 text-center border border-gray-100">
            <div class="w-14 h-14 gradient-orange rounded-xl flex items-center justify-center mx-auto mb-4"><i class="fas fa-shield-alt text-white text-xl"></i></div>
            <h4 class="font-bold text-navy-900 mb-2">보험 상품</h4>
            <p class="text-gray-500 text-xs">보험 연계 판매 수수료</p>
          </div>
          <div class="card-hover bg-gray-50 rounded-2xl p-6 text-center border border-gray-100">
            <div class="w-14 h-14 gradient-orange rounded-xl flex items-center justify-center mx-auto mb-4"><i class="fas fa-blender text-white text-xl"></i></div>
            <h4 class="font-bold text-navy-900 mb-2">렌탈 상품</h4>
            <p class="text-gray-500 text-xs">정수기·공기청정기·안마의자</p>
          </div>
          <div class="card-hover bg-gray-50 rounded-2xl p-6 text-center border border-gray-100">
            <div class="w-14 h-14 gradient-orange rounded-xl flex items-center justify-center mx-auto mb-4"><i class="fas fa-plus-circle text-white text-xl"></i></div>
            <h4 class="font-bold text-navy-900 mb-2">부가 서비스</h4>
            <p class="text-gray-500 text-xs">액세서리·보호필름 등</p>
          </div>
        </div>

        <div class="bg-brand-orange/5 border-2 border-brand-orange/20 rounded-2xl p-8 text-center">
          <h3 class="text-2xl font-black text-navy-900 mb-2">고객 1명 = <span class="text-brand-orange">수익 5배</span></h3>
          <p class="text-gray-500 mb-6">단일 상품만 판매하는 경쟁사 대비, 한 고객에게 5배 이상의 수익을 만들 수 있습니다</p>
          <a href="/lp14" class="gradient-orange text-white px-8 py-4 rounded-full font-bold inline-flex items-center gap-2 cta-pulse" onclick="trackCTA('lp05')"><i class="fas fa-paper-plane"></i>수익 구조 상세 상담 받기</a>
        </div>
      </div>
    </section>`,

  lp06: `
    <section class="gradient-navy relative overflow-hidden py-24 md:py-32">
      <div class="max-w-5xl mx-auto px-4 text-center relative z-10 animate-fade-in">
        <span class="inline-block bg-teal-500/20 text-teal-300 px-4 py-1.5 rounded-full text-sm font-medium mb-6"><i class="fas fa-briefcase mr-1"></i>겸업 창업</span>
        <h1 class="text-4xl md:text-5xl font-black text-white leading-tight mb-6">이미 사업 중이신가요?<br><span class="text-brand-orange">겸업으로 추가 수익</span> 만들기</h1>
        <p class="text-gray-300 text-lg max-w-2xl mx-auto">기존 사업에 다쏜다를 더하면, 같은 고객에게 추가 매출을 만들 수 있습니다</p>
      </div>
    </section>

    <section class="py-20 bg-white">
      <div class="max-w-6xl mx-auto px-4">
        <div class="grid md:grid-cols-2 gap-12">
          <div>
            <h2 class="text-2xl font-black text-navy-900 mb-6">이런 분들에게 <span class="text-brand-orange">딱</span>입니다</h2>
            <div class="space-y-4">
              <div class="flex items-center gap-3 bg-green-50 rounded-xl p-4"><i class="fas fa-check-circle text-green-500 text-lg"></i><span class="text-navy-900 font-medium">부동산·보험·자동차 등 기존 고객이 있는 사업자</span></div>
              <div class="flex items-center gap-3 bg-green-50 rounded-xl p-4"><i class="fas fa-check-circle text-green-500 text-lg"></i><span class="text-navy-900 font-medium">카페·편의점 등 오프라인 매장 운영 중인 분</span></div>
              <div class="flex items-center gap-3 bg-green-50 rounded-xl p-4"><i class="fas fa-check-circle text-green-500 text-lg"></i><span class="text-navy-900 font-medium">프리랜서로 여유 시간이 있는 분</span></div>
              <div class="flex items-center gap-3 bg-green-50 rounded-xl p-4"><i class="fas fa-check-circle text-green-500 text-lg"></i><span class="text-navy-900 font-medium">퇴직 후 안정적인 추가 수입이 필요한 분</span></div>
            </div>
          </div>
          <div class="bg-navy-50 rounded-2xl p-8">
            <h3 class="text-xl font-bold text-navy-900 mb-6 text-center">겸업 수익 시뮬레이션</h3>
            <div class="space-y-4">
              <div class="bg-white rounded-xl p-4 flex justify-between items-center"><span class="text-gray-600">월 10건 개통</span><span class="font-bold text-brand-orange">+200~300만원</span></div>
              <div class="bg-white rounded-xl p-4 flex justify-between items-center"><span class="text-gray-600">인터넷 5건 유치</span><span class="font-bold text-brand-orange">+75만원</span></div>
              <div class="bg-white rounded-xl p-4 flex justify-between items-center"><span class="text-gray-600">렌탈 3건 판매</span><span class="font-bold text-brand-orange">+36만원</span></div>
              <div class="bg-brand-orange/10 rounded-xl p-4 flex justify-between items-center border-2 border-brand-orange/30"><span class="font-bold text-navy-900">예상 추가 월 수익</span><span class="font-black text-brand-orange text-xl">+300만원~</span></div>
            </div>
            <div class="mt-6 text-center">
              <a href="/lp14" class="gradient-orange text-white px-6 py-3 rounded-full font-bold inline-flex items-center gap-2 text-sm" onclick="trackCTA('lp06')"><i class="fas fa-calculator"></i>맞춤 수익 분석 받기</a>
            </div>
          </div>
        </div>
      </div>
    </section>`,
}

export function lp01Page(slug: string): string {
  const idx = LP_DATA.findIndex(p => p.slug === slug)
  const current = LP_DATA[idx]
  const next = LP_DATA[idx + 1]
  const content = tofuContent[slug] || tofuContent['lp01']

  let nextBanner = ''
  if (next) {
    nextBanner = '<section class="py-12 bg-navy-50"><div class="max-w-4xl mx-auto px-4 text-center"><p class="text-gray-500 text-sm mb-2">다음 이야기</p><a href="/' + next.slug + '" class="group inline-flex items-center gap-3 text-navy-500 hover:text-brand-orange transition"><span class="text-xl md:text-2xl font-bold">' + next.title + '</span><i class="fas fa-arrow-right text-xl group-hover:translate-x-2 transition-transform"></i></a></div></section>'
  }

  return pageLayout(current.title, slug, 'tofu', content + nextBanner)
}
