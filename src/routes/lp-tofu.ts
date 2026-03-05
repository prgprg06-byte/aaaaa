import { pageLayout, LP_DATA } from '../layout'

const tofuContent: Record<string, string> = {
  lp01: `
    <!-- Hero -->
    <section class="gradient-navy relative overflow-hidden py-24 md:py-32">
      <div class="absolute inset-0 opacity-5"><div class="absolute top-20 right-20 w-96 h-96 bg-brand-orange rounded-full blur-3xl"></div></div>
      <div class="max-w-5xl mx-auto px-4 text-center relative z-10 animate-fade-in">
        <div class="inline-flex items-center gap-2 bg-brand-orange/20 text-brand-orange px-4 py-1.5 rounded-full text-sm font-medium mb-6">
          <i class="fas fa-fire"></i>누적 120호점 돌파
        </div>
        <h1 class="text-4xl md:text-6xl font-black text-white leading-tight mb-6">다쏜다 창업,<br><span class="text-brand-orange">왜 이렇게 빠르게</span><br>성장했을까?</h1>
        <p class="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto mb-10">2년 만에 120호점. 통신 창업 시장에서 가장 빠르게 성장하는 브랜드의 비밀을 공개합니다.</p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="/lp14" class="gradient-orange text-white px-8 py-4 rounded-full text-lg font-bold shadow-xl cta-pulse" onclick="trackCTA('lp01')"><i class="fas fa-paper-plane mr-2"></i>무료 상담 신청</a>
          <a href="/lp02" class="glass text-white px-8 py-4 rounded-full text-lg font-semibold"><i class="fas fa-arrow-right mr-2"></i>더 알아보기</a>
        </div>
      </div>
    </section>

    <!-- 3 Reasons -->
    <section class="py-20 bg-white">
      <div class="max-w-6xl mx-auto px-4">
        <div class="text-center mb-16">
          <h2 class="text-3xl md:text-4xl font-black text-navy-900 mb-4">빠른 성장의 <span class="text-brand-orange">3가지 비밀</span></h2>
        </div>
        <div class="grid md:grid-cols-3 gap-8">
          <div class="card-hover bg-white rounded-2xl p-8 border border-gray-100 text-center">
            <div class="w-16 h-16 gradient-orange rounded-2xl flex items-center justify-center mx-auto mb-6"><i class="fas fa-layer-group text-white text-2xl"></i></div>
            <h3 class="text-xl font-bold text-navy-900 mb-3">다중 수익 구조</h3>
            <p class="text-gray-500 leading-relaxed">휴대폰, 인터넷, 보험, 렌탈 등 한 고객에게 여러 상품을 판매하는 구조로 객단가를 극대화합니다.</p>
          </div>
          <div class="card-hover bg-white rounded-2xl p-8 border border-gray-100 text-center">
            <div class="w-16 h-16 bg-navy-500 rounded-2xl flex items-center justify-center mx-auto mb-6"><i class="fas fa-headset text-white text-2xl"></i></div>
            <h3 class="text-xl font-bold text-navy-900 mb-3">본사 전폭 지원</h3>
            <p class="text-gray-500 leading-relaxed">마케팅, 교육, 행정까지 본사가 전부 지원합니다. 점주님은 고객 응대에만 집중하세요.</p>
          </div>
          <div class="card-hover bg-white rounded-2xl p-8 border border-gray-100 text-center">
            <div class="w-16 h-16 bg-green-500 rounded-2xl flex items-center justify-center mx-auto mb-6"><i class="fas fa-tachometer-alt text-white text-2xl"></i></div>
            <h3 class="text-xl font-bold text-navy-900 mb-3">7일 빠른 오픈</h3>
            <p class="text-gray-500 leading-relaxed">복잡한 절차 없이 7일이면 오픈. 승낙서, 보증보험 등 행정 업무도 본사가 처리합니다.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Social Proof -->
    <section class="py-20 bg-gray-50">
      <div class="max-w-6xl mx-auto px-4">
        <div class="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 class="text-3xl font-black text-navy-900 mb-6">실제 점주님들의<br><span class="text-brand-orange">생생한 이야기</span></h2>
            <div class="space-y-6">
              <div class="bg-white rounded-xl p-6 border border-gray-100">
                <div class="flex items-center gap-3 mb-3"><div class="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center"><i class="fas fa-user text-blue-500"></i></div><div><p class="font-bold text-navy-900">A 점주님</p><p class="text-sm text-gray-400">서울 강남구</p></div><div class="ml-auto text-yellow-400"><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i></div></div>
                <p class="text-gray-600 leading-relaxed">"첫 달 매출 <strong class="text-brand-orange">4,700만원</strong>. 솔직히 저도 놀랐습니다. 본사 지원이 이 정도일 줄 몰랐어요."</p>
              </div>
              <div class="bg-white rounded-xl p-6 border border-gray-100">
                <div class="flex items-center gap-3 mb-3"><div class="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center"><i class="fas fa-user text-green-500"></i></div><div><p class="font-bold text-navy-900">B 점주님</p><p class="text-sm text-gray-400">경기 수원시</p></div><div class="ml-auto text-yellow-400"><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i></div></div>
                <p class="text-gray-600 leading-relaxed">"직장 다니면서 부업으로 시작했는데, 월 <strong class="text-brand-orange">350만원</strong> 추가 수입이 생겼어요."</p>
              </div>
            </div>
          </div>
          <div class="bg-white rounded-2xl p-8 border border-gray-100 shadow-lg">
            <h3 class="text-xl font-bold text-navy-900 mb-6 text-center"><i class="fas fa-chart-line text-brand-orange mr-2"></i>성장 현황</h3>
            <div class="space-y-6">
              <div><div class="flex justify-between mb-2"><span class="text-sm font-medium text-gray-600">누적 개설 매장</span><span class="text-sm font-bold text-navy-900">120+ 호점</span></div><div class="w-full bg-gray-200 rounded-full h-3"><div class="gradient-orange rounded-full h-3 progress-bar" style="width:85%"></div></div></div>
              <div><div class="flex justify-between mb-2"><span class="text-sm font-medium text-gray-600">점주 만족도</span><span class="text-sm font-bold text-navy-900">94%</span></div><div class="w-full bg-gray-200 rounded-full h-3"><div class="bg-green-500 rounded-full h-3 progress-bar" style="width:94%"></div></div></div>
              <div><div class="flex justify-between mb-2"><span class="text-sm font-medium text-gray-600">평균 매출 달성률</span><span class="text-sm font-bold text-navy-900">87%</span></div><div class="w-full bg-gray-200 rounded-full h-3"><div class="bg-blue-500 rounded-full h-3 progress-bar" style="width:87%"></div></div></div>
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
        <p class="text-gray-300 text-lg max-w-2xl mx-auto">같은 통신 창업이라도 구조가 다르면 결과가 다릅니다</p>
      </div>
    </section>

    <section class="py-20 bg-white">
      <div class="max-w-5xl mx-auto px-4">
        <div class="overflow-x-auto">
          <table class="w-full">
            <thead>
              <tr class="border-b-2 border-gray-200">
                <th class="py-4 px-6 text-left text-gray-500 font-medium">비교 항목</th>
                <th class="py-4 px-6 text-center bg-brand-orange/5 rounded-t-xl"><span class="gradient-orange text-transparent bg-clip-text font-black text-lg">다쏜다</span></th>
                <th class="py-4 px-6 text-center text-gray-400">일반 대리점</th>
              </tr>
            </thead>
            <tbody class="text-sm md:text-base">
              <tr class="border-b border-gray-100"><td class="py-5 px-6 font-medium">초기 비용</td><td class="py-5 px-6 text-center bg-brand-orange/5 font-bold text-brand-orange">199만원</td><td class="py-5 px-6 text-center text-gray-500">1,000~5,000만원</td></tr>
              <tr class="border-b border-gray-100"><td class="py-5 px-6 font-medium">오픈 소요일</td><td class="py-5 px-6 text-center bg-brand-orange/5 font-bold text-brand-orange">7일</td><td class="py-5 px-6 text-center text-gray-500">1~3개월</td></tr>
              <tr class="border-b border-gray-100"><td class="py-5 px-6 font-medium">수익 구조</td><td class="py-5 px-6 text-center bg-brand-orange/5 font-bold text-brand-orange">다중 (5개+)</td><td class="py-5 px-6 text-center text-gray-500">단일 (1~2개)</td></tr>
              <tr class="border-b border-gray-100"><td class="py-5 px-6 font-medium">마케팅 지원</td><td class="py-5 px-6 text-center bg-brand-orange/5 font-bold text-brand-orange">본사 전액 지원</td><td class="py-5 px-6 text-center text-gray-500">자비 부담</td></tr>
              <tr class="border-b border-gray-100"><td class="py-5 px-6 font-medium">행정 처리</td><td class="py-5 px-6 text-center bg-brand-orange/5 font-bold text-brand-orange">본사 대행</td><td class="py-5 px-6 text-center text-gray-500">본인 직접</td></tr>
              <tr class="border-b border-gray-100"><td class="py-5 px-6 font-medium">교육 시스템</td><td class="py-5 px-6 text-center bg-brand-orange/5 font-bold text-brand-orange">체계적 커리큘럼</td><td class="py-5 px-6 text-center text-gray-500">없거나 미흡</td></tr>
              <tr><td class="py-5 px-6 font-medium">무점포 가능</td><td class="py-5 px-6 text-center bg-brand-orange/5 font-bold text-brand-orange"><i class="fas fa-check-circle text-green-500"></i> 가능</td><td class="py-5 px-6 text-center text-gray-500"><i class="fas fa-times-circle text-red-400"></i> 불가</td></tr>
            </tbody>
          </table>
        </div>
        <div class="mt-12 text-center">
          <a href="/lp14" class="gradient-orange text-white px-8 py-4 rounded-full text-lg font-bold shadow-xl inline-flex items-center gap-2 cta-pulse" onclick="trackCTA('lp02')"><i class="fas fa-paper-plane"></i>무료 상담으로 자세히 알아보기</a>
        </div>
      </div>
    </section>`,

  lp03: `
    <section class="gradient-navy relative overflow-hidden py-24 md:py-32">
      <div class="max-w-5xl mx-auto px-4 text-center relative z-10 animate-fade-in">
        <span class="inline-block bg-red-500/20 text-red-300 px-4 py-1.5 rounded-full text-sm font-medium mb-6"><i class="fas fa-exclamation-triangle mr-1"></i>필독</span>
        <h1 class="text-4xl md:text-5xl font-black text-white leading-tight mb-6">이걸 모르고 창업하면<br><span class="text-brand-orange">5년을 버티기 어렵습니다</span></h1>
        <p class="text-gray-300 text-lg max-w-2xl mx-auto mb-4">창업 전 반드시 알아야 할 핵심 내용을 무료 전자책으로 정리했습니다</p>
      </div>
    </section>

    <section class="py-20 bg-white">
      <div class="max-w-5xl mx-auto px-4">
        <div class="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 class="text-2xl md:text-3xl font-black text-navy-900 mb-6">전자책에서 알려드리는 것들</h2>
            <div class="space-y-4">
              <div class="flex items-start gap-4 bg-gray-50 rounded-xl p-5"><div class="w-10 h-10 bg-brand-orange/10 rounded-lg flex items-center justify-center flex-shrink-0"><span class="text-brand-orange font-bold">1</span></div><div><h4 class="font-bold text-navy-900 mb-1">생존 창업 vs 성장 창업</h4><p class="text-gray-500 text-sm">같은 아이템이라도 구조가 다르면 결과가 완전히 달라집니다</p></div></div>
              <div class="flex items-start gap-4 bg-gray-50 rounded-xl p-5"><div class="w-10 h-10 bg-brand-orange/10 rounded-lg flex items-center justify-center flex-shrink-0"><span class="text-brand-orange font-bold">2</span></div><div><h4 class="font-bold text-navy-900 mb-1">수익 구조의 비밀</h4><p class="text-gray-500 text-sm">하나만 팔면 한계가 있습니다. 다중 수익 구조의 원리</p></div></div>
              <div class="flex items-start gap-4 bg-gray-50 rounded-xl p-5"><div class="w-10 h-10 bg-brand-orange/10 rounded-lg flex items-center justify-center flex-shrink-0"><span class="text-brand-orange font-bold">3</span></div><div><h4 class="font-bold text-navy-900 mb-1">본사 선택 체크리스트</h4><p class="text-gray-500 text-sm">이것만 확인하면 실패 확률이 80% 줄어듭니다</p></div></div>
              <div class="flex items-start gap-4 bg-gray-50 rounded-xl p-5"><div class="w-10 h-10 bg-brand-orange/10 rounded-lg flex items-center justify-center flex-shrink-0"><span class="text-brand-orange font-bold">4</span></div><div><h4 class="font-bold text-navy-900 mb-1">실전 매출 올리는 법</h4><p class="text-gray-500 text-sm">첫 달부터 매출을 만드는 구체적인 방법론</p></div></div>
            </div>
          </div>
          <div class="bg-gradient-to-br from-navy-500 to-navy-800 rounded-3xl p-8 text-white">
            <div class="text-center mb-6">
              <div class="w-20 h-20 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-4"><i class="fas fa-book-open text-brand-orange text-3xl"></i></div>
              <h3 class="text-2xl font-bold mb-2">무료 전자책 받기</h3>
              <p class="text-gray-300 text-sm">이메일로 즉시 전달됩니다</p>
            </div>
            <form id="leadMagnetForm" class="space-y-4">
              <input type="text" name="name" placeholder="이름" class="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:border-brand-orange">
              <input type="email" name="email" placeholder="이메일 주소 *" required class="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:border-brand-orange">
              <button type="submit" class="w-full gradient-orange text-white py-4 rounded-xl font-bold text-lg hover:opacity-90 transition cta-pulse"><i class="fas fa-download mr-2"></i>무료 전자책 받기</button>
              <p class="text-center text-gray-400 text-xs">스팸 메일을 보내지 않습니다. 언제든 수신 거부 가능.</p>
            </form>
            <div id="leadMagnetSuccess" class="hidden text-center py-8">
              <div class="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4"><i class="fas fa-check text-green-400 text-2xl"></i></div>
              <h4 class="text-xl font-bold mb-2">전자책이 발송되었습니다!</h4>
              <p class="text-gray-300 text-sm mb-4">이메일을 확인해주세요</p>
              <a href="/lp14" class="inline-block bg-white text-navy-500 px-6 py-3 rounded-full font-bold text-sm">무료 상담도 받아보기 →</a>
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
        <p class="text-gray-300 text-lg max-w-2xl mx-auto">보증금도, 월세도, 인테리어비도 필요 없습니다. 스마트폰과 노트북만 있으면 시작할 수 있습니다.</p>
      </div>
    </section>

    <section class="py-20 bg-white">
      <div class="max-w-6xl mx-auto px-4">
        <div class="grid md:grid-cols-3 gap-8">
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
        <div class="mt-16 bg-navy-50 rounded-2xl p-8 md:p-12">
          <h3 class="text-2xl font-black text-navy-900 text-center mb-8">무점포 창업 <span class="text-brand-orange">3단계</span></h3>
          <div class="grid md:grid-cols-3 gap-8">
            <div class="text-center"><div class="w-16 h-16 gradient-orange rounded-full flex items-center justify-center mx-auto mb-4 text-white text-2xl font-black">1</div><h4 class="font-bold text-navy-900 mb-2">상담 & 계약</h4><p class="text-gray-500 text-sm">무료 상담 후 간편 계약</p></div>
            <div class="text-center"><div class="w-16 h-16 gradient-orange rounded-full flex items-center justify-center mx-auto mb-4 text-white text-2xl font-black">2</div><h4 class="font-bold text-navy-900 mb-2">교육 수료</h4><p class="text-gray-500 text-sm">본사 온라인 교육 이수</p></div>
            <div class="text-center"><div class="w-16 h-16 gradient-orange rounded-full flex items-center justify-center mx-auto mb-4 text-white text-2xl font-black">3</div><h4 class="font-bold text-navy-900 mb-2">영업 시작</h4><p class="text-gray-500 text-sm">앱으로 바로 영업 개시</p></div>
          </div>
        </div>
      </div>
    </section>`,

  lp05: `
    <section class="gradient-navy relative overflow-hidden py-24 md:py-32">
      <div class="max-w-5xl mx-auto px-4 text-center relative z-10 animate-fade-in">
        <span class="inline-block bg-purple-500/20 text-purple-300 px-4 py-1.5 rounded-full text-sm font-medium mb-6"><i class="fas fa-coins mr-1"></i>수익 구조</span>
        <h1 class="text-4xl md:text-5xl font-black text-white leading-tight mb-6">휴대폰만 파는 줄 알았는데...<br><span class="text-brand-orange">수익 구조의 비밀</span></h1>
        <p class="text-gray-300 text-lg max-w-2xl mx-auto">한 고객에게 5가지 이상 상품을 판매하는 다중 수익 구조의 비밀을 알려드립니다</p>
      </div>
    </section>

    <section class="py-20 bg-white">
      <div class="max-w-6xl mx-auto px-4">
        <h2 class="text-3xl font-black text-navy-900 text-center mb-12">다쏜다의 <span class="text-brand-orange">5대 수익원</span></h2>
        <div class="grid md:grid-cols-5 gap-4">
          <div class="card-hover bg-gray-50 rounded-2xl p-6 text-center border border-gray-100">
            <div class="w-14 h-14 gradient-orange rounded-xl flex items-center justify-center mx-auto mb-4"><i class="fas fa-mobile-alt text-white text-xl"></i></div>
            <h4 class="font-bold text-navy-900 mb-2">휴대폰 개통</h4>
            <p class="text-gray-500 text-xs">신규 가입·기기변경 수수료</p>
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
            <p class="text-gray-500 text-xs">정수기·안마의자 등</p>
          </div>
          <div class="card-hover bg-gray-50 rounded-2xl p-6 text-center border border-gray-100">
            <div class="w-14 h-14 gradient-orange rounded-xl flex items-center justify-center mx-auto mb-4"><i class="fas fa-plus-circle text-white text-xl"></i></div>
            <h4 class="font-bold text-navy-900 mb-2">부가 서비스</h4>
            <p class="text-gray-500 text-xs">액세서리·보호필름 등</p>
          </div>
        </div>
        <div class="mt-16 bg-brand-orange/5 border-2 border-brand-orange/20 rounded-2xl p-8 text-center">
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
        <h1 class="text-4xl md:text-5xl font-black text-white leading-tight mb-6">이미 사업 중이신가요?<br><span class="text-brand-orange">겸업으로 추가 수익</span></h1>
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
              <div class="bg-white rounded-xl p-4 flex justify-between items-center"><span class="text-gray-600">월 10건 개통</span><span class="font-bold text-brand-orange">+150만원</span></div>
              <div class="bg-white rounded-xl p-4 flex justify-between items-center"><span class="text-gray-600">인터넷 5건 유치</span><span class="font-bold text-brand-orange">+75만원</span></div>
              <div class="bg-white rounded-xl p-4 flex justify-between items-center"><span class="text-gray-600">부가 서비스 판매</span><span class="font-bold text-brand-orange">+50만원</span></div>
              <div class="bg-brand-orange/10 rounded-xl p-4 flex justify-between items-center border-2 border-brand-orange/30"><span class="font-bold text-navy-900">예상 추가 월 수익</span><span class="font-black text-brand-orange text-xl">+275만원</span></div>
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