import { pageLayout, baseHead, navbar, footer, floatingCTA, sectionCTA, trackingScript, LP_DATA, BRAND } from '../layout'

const bofuContent: Record<string, string> = {
  lp14: `
    <section class="gradient-navy relative overflow-hidden py-24 md:py-32">
      <div class="max-w-5xl mx-auto px-4 text-center relative z-10 animate-fade-in">
        <span class="inline-block bg-green-500/20 text-green-300 px-4 py-1.5 rounded-full text-sm font-medium mb-6"><i class="fas fa-headset mr-1"></i>무료 상담</span>
        <h1 class="text-4xl md:text-5xl font-black text-white leading-tight mb-6"><span class="text-brand-orange">온라인 · 오프라인</span>으로<br>창업상담 신청 가능합니다</h1>
        <p class="text-gray-300 text-lg max-w-2xl mx-auto">전문 상담사가 1:1로 맞춤 상담해드립니다. 부담 없이 시작하세요.</p>
      </div>
    </section>

    <section class="py-20 bg-white">
      <div class="max-w-5xl mx-auto px-4">
        <div class="grid md:grid-cols-2 gap-12">
          <!-- 상담 유형 선택 -->
          <div>
            <h2 class="text-2xl font-black text-navy-900 mb-8">상담 유형을 선택하세요</h2>
            <div class="space-y-4 mb-8">
              <div class="bg-brand-orange/5 border-2 border-brand-orange/20 rounded-xl p-6">
                <div class="flex items-center gap-4">
                  <div class="w-12 h-12 gradient-orange rounded-xl flex items-center justify-center"><i class="fas fa-video text-white text-lg"></i></div>
                  <div>
                    <h4 class="font-bold text-navy-900">온라인 상담</h4>
                    <p class="text-gray-500 text-sm">화상 또는 전화로 편하게</p>
                  </div>
                  <span class="ml-auto bg-brand-orange text-white text-xs px-3 py-1 rounded-full font-bold">인기</span>
                </div>
              </div>
              <div class="bg-gray-50 border border-gray-200 rounded-xl p-6">
                <div class="flex items-center gap-4">
                  <div class="w-12 h-12 bg-navy-500 rounded-xl flex items-center justify-center"><i class="fas fa-building text-white text-lg"></i></div>
                  <div>
                    <h4 class="font-bold text-navy-900">오프라인 상담</h4>
                    <p class="text-gray-500 text-sm">본사 방문 또는 지역 미팅</p>
                  </div>
                </div>
              </div>
            </div>
            <div class="bg-navy-50 rounded-xl p-6">
              <h4 class="font-bold text-navy-900 mb-4"><i class="fas fa-shield-alt text-green-500 mr-2"></i>상담 안내</h4>
              <ul class="space-y-2 text-sm text-gray-600">
                <li class="flex items-center gap-2"><i class="fas fa-check text-green-500"></i>완전 무료 상담 (비용 일절 없음)</li>
                <li class="flex items-center gap-2"><i class="fas fa-check text-green-500"></i>강매·강권 절대 없음</li>
                <li class="flex items-center gap-2"><i class="fas fa-check text-green-500"></i>상담 후 결정은 자유</li>
                <li class="flex items-center gap-2"><i class="fas fa-check text-green-500"></i>평균 상담 시간 30분</li>
                <li class="flex items-center gap-2"><i class="fas fa-check text-green-500"></i>신청 후 24시간 이내 연락</li>
              </ul>
            </div>
          </div>

          <!-- 상담 신청 폼 -->
          <div class="bg-white rounded-2xl p-8 border-2 border-navy-500 shadow-xl">
            <div class="text-center mb-6">
              <h3 class="text-2xl font-black text-navy-900 mb-2">무료 상담 신청</h3>
              <p class="text-gray-500 text-sm">30초면 신청 완료!</p>
            </div>
            <form id="consultForm" class="space-y-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">이름 <span class="text-red-500">*</span></label>
                <input type="text" name="name" required placeholder="홍길동" class="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20">
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">연락처 <span class="text-red-500">*</span></label>
                <input type="tel" name="phone" required placeholder="010-0000-0000" class="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20">
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">이메일</label>
                <input type="email" name="email" placeholder="example@email.com" class="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20">
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">관심 지역</label>
                <select name="region" class="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:border-brand-orange bg-white">
                  <option value="">선택해주세요</option>
                  <option>서울</option><option>경기</option><option>인천</option>
                  <option>부산</option><option>대구</option><option>대전</option>
                  <option>광주</option><option>울산</option><option>세종</option>
                  <option>강원</option><option>충북</option><option>충남</option>
                  <option>전북</option><option>전남</option><option>경북</option>
                  <option>경남</option><option>제주</option><option>전국 (비대면)</option>
                </select>
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">관심 유형</label>
                <select name="business_type" class="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:border-brand-orange bg-white">
                  <option value="">선택해주세요</option>
                  <option>매장형 창업</option>
                  <option>무점포 창업 (비대면)</option>
                  <option>부업 (겸업)</option>
                  <option>기존 매장 전환</option>
                  <option>아직 잘 모르겠어요</option>
                </select>
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">상담 방식</label>
                <div class="flex gap-4">
                  <label class="flex-1 cursor-pointer"><input type="radio" name="preferred_type" value="online" checked class="hidden peer"><div class="peer-checked:border-brand-orange peer-checked:bg-brand-orange/5 border-2 border-gray-200 rounded-xl p-3 text-center transition"><i class="fas fa-video text-brand-orange"></i><p class="text-sm font-medium mt-1">온라인</p></div></label>
                  <label class="flex-1 cursor-pointer"><input type="radio" name="preferred_type" value="offline" class="hidden peer"><div class="peer-checked:border-brand-orange peer-checked:bg-brand-orange/5 border-2 border-gray-200 rounded-xl p-3 text-center transition"><i class="fas fa-building text-navy-500"></i><p class="text-sm font-medium mt-1">오프라인</p></div></label>
                  <label class="flex-1 cursor-pointer"><input type="radio" name="preferred_type" value="phone" class="hidden peer"><div class="peer-checked:border-brand-orange peer-checked:bg-brand-orange/5 border-2 border-gray-200 rounded-xl p-3 text-center transition"><i class="fas fa-phone text-green-500"></i><p class="text-sm font-medium mt-1">전화</p></div></label>
                </div>
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-1">하고 싶은 말 (선택)</label>
                <textarea name="message" rows="3" placeholder="궁금한 점이 있으면 자유롭게 적어주세요" class="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/20 resize-none"></textarea>
              </div>
              <button type="submit" class="w-full gradient-orange text-white py-4 rounded-xl font-bold text-lg hover:opacity-90 transition cta-pulse">
                <i class="fas fa-paper-plane mr-2"></i>무료 상담 신청하기
              </button>
              <p class="text-center text-gray-400 text-xs">신청 후 24시간 이내 연락드립니다</p>
            </form>

            <div id="consultSuccess" class="hidden py-8">
              <div class="text-center mb-8">
                <div class="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6"><i class="fas fa-check text-green-500 text-3xl"></i></div>
                <h3 class="text-2xl font-black text-navy-900 mb-3">상담 신청이 완료되었습니다!</h3>
                <p class="text-gray-500">24시간 이내에 전문 상담사가 연락드립니다.</p>
              </div>

              <!-- 온라인 상담 선택 시 -->
              <div id="success-online" class="hidden">
                <div class="bg-brand-orange/5 border-2 border-brand-orange/20 rounded-2xl p-6 mb-4">
                  <div class="flex items-center gap-3 mb-3">
                    <div class="w-10 h-10 gradient-orange rounded-xl flex items-center justify-center"><i class="fas fa-video text-white"></i></div>
                    <div>
                      <h4 class="font-bold text-navy-900">온라인 줌 상담을 선택하셨군요!</h4>
                      <p class="text-gray-500 text-xs">지금 바로 원하시는 시간에 예약하세요</p>
                    </div>
                  </div>
                  <a href="https://leadgeny.kr/lpo.php?seq=4d7a51794d6a4179" target="_blank" rel="noopener"
                    class="w-full gradient-orange text-white py-3.5 rounded-xl font-bold text-sm hover:opacity-90 transition flex items-center justify-center gap-2">
                    <i class="fas fa-calendar-check"></i>줌 상담 일정 바로 예약하기
                    <i class="fas fa-external-link-alt text-xs opacity-70"></i>
                  </a>
                </div>
              </div>

              <!-- 오프라인 상담 선택 시 -->
              <div id="success-offline" class="hidden">
                <div class="bg-navy-50 border-2 border-navy-500/20 rounded-2xl p-6 mb-4">
                  <div class="flex items-center gap-3 mb-3">
                    <div class="w-10 h-10 bg-navy-500 rounded-xl flex items-center justify-center"><i class="fas fa-building text-white"></i></div>
                    <div>
                      <h4 class="font-bold text-navy-900">본사 방문 상담을 선택하셨군요!</h4>
                      <p class="text-gray-500 text-xs">방문 일정을 미리 잡아두시면 더 빠릅니다</p>
                    </div>
                  </div>
                  <a href="https://script.google.com/macros/s/AKfycbz-lZhHuImzZbzdrXf7kbkwRXTXhkYEA1XfQWSmZ_rBzLaeaBWV4f4I6tLRcdG0EQLh/exec" target="_blank" rel="noopener"
                    class="w-full bg-navy-500 text-white py-3.5 rounded-xl font-bold text-sm hover:bg-navy-600 transition flex items-center justify-center gap-2">
                    <i class="fas fa-map-marker-alt"></i>방문 상담 일정 잡기
                    <i class="fas fa-external-link-alt text-xs opacity-70"></i>
                  </a>
                </div>
              </div>

              <!-- 전화 상담 선택 시 -->
              <div id="success-phone" class="hidden">
                <div class="bg-green-50 border-2 border-green-200 rounded-2xl p-6 mb-4">
                  <div class="flex items-center gap-3 mb-3">
                    <div class="w-10 h-10 bg-green-500 rounded-xl flex items-center justify-center"><i class="fas fa-phone text-white"></i></div>
                    <div>
                      <h4 class="font-bold text-navy-900">전화 상담을 선택하셨군요!</h4>
                      <p class="text-gray-500 text-xs">빠른 상담을 원하시면 직접 전화해보세요</p>
                    </div>
                  </div>
                  <a href="tel:${BRAND.phone}"
                    class="w-full bg-green-500 text-white py-3.5 rounded-xl font-bold text-sm hover:bg-green-600 transition flex items-center justify-center gap-2">
                    <i class="fas fa-phone-alt"></i>${BRAND.phone} 바로 전화하기
                  </a>
                </div>
              </div>

              <!-- 공통 하단 -->
              <p class="text-center text-gray-400 text-xs mt-4 mb-6">상담 예약은 선택사항이며, 신청만으로도 상담사가 연락드립니다</p>
              <div class="flex flex-col sm:flex-row gap-3 justify-center">
                <a href="/lp12" class="bg-gray-100 text-navy-500 px-6 py-3 rounded-full font-bold text-sm text-center"><i class="fas fa-star mr-1"></i>점주 성공 후기</a>
                <a href="/lp20" class="bg-gray-100 text-navy-500 px-6 py-3 rounded-full font-bold text-sm text-center"><i class="fas fa-th mr-1"></i>전체 보기</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <script>
      document.getElementById('consultForm')?.addEventListener('submit', async(e)=>{
        e.preventDefault();
        const f = e.target;
        const preferredType = f.preferred_type.value;
        const data = {
          name: f.name.value, phone: f.phone.value, email: f.email.value,
          region: f.region.value, business_type: f.business_type.value,
          preferred_type: preferredType, message: f.message.value
        };
        try {
          const res = await fetch('/api/consultation',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});
          const json = await res.json();
          if(json.success){
            localStorage.setItem('dasonda_lead_id',json.consultation_id);
            f.classList.add('hidden');
            document.getElementById('consultSuccess').classList.remove('hidden');
            // 상담 유형에 맞는 안내 표시
            const typeMap = {online:'success-online', offline:'success-offline', phone:'success-phone'};
            const targetId = typeMap[preferredType] || 'success-online';
            document.getElementById(targetId)?.classList.remove('hidden');
            trackCTA('lp14');
          }
          else { alert(json.error || '잠시 후 다시 시도해주세요.'); }
        } catch(e){ alert('네트워크 오류. 잠시 후 다시 시도해주세요.'); }
      });
    </script>`,

  lp15: `
    <section class="gradient-navy relative overflow-hidden py-24 md:py-32">
      <div class="max-w-5xl mx-auto px-4 text-center relative z-10 animate-fade-in">
        <span class="inline-block bg-amber-500/20 text-amber-300 px-4 py-1.5 rounded-full text-sm font-medium mb-6"><i class="fas fa-cubes mr-1"></i>크로스셀링</span>
        <h1 class="text-4xl md:text-5xl font-black text-white leading-tight mb-6">한 고객에게<br><span class="text-brand-orange">3번 팔기!</span> 수익 극대화</h1>
        <p class="text-gray-300 text-lg max-w-2xl mx-auto">다쏜다의 핵심 경쟁력. 휴대폰 + 인터넷 + 렌탈로 객단가를 3배 올리는 전략</p>
      </div>
    </section>

    <section class="py-20 bg-white">
      <div class="max-w-5xl mx-auto px-4">
        <!-- 크로스셀 플로우 -->
        <div class="bg-gray-50 rounded-2xl p-8 md:p-12 mb-16">
          <h3 class="text-xl font-black text-navy-900 text-center mb-8">고객 1명 방문 → <span class="text-brand-orange">계약 3건</span> 시나리오</h3>
          <div class="max-w-2xl mx-auto space-y-4">
            <div class="flex items-center gap-4 bg-white rounded-xl p-5 border border-gray-100">
              <div class="w-10 h-10 gradient-orange rounded-lg flex items-center justify-center text-white font-bold flex-shrink-0">1</div>
              <div class="flex-1"><p class="font-bold text-navy-900">휴대폰 개통 계약</p><p class="text-gray-400 text-xs">고객이 원래 온 목적</p></div>
              <span class="font-black text-brand-orange">계약 1</span>
            </div>
            <div class="flex items-center gap-4 bg-white rounded-xl p-5 border border-gray-100">
              <div class="w-10 h-10 gradient-orange rounded-lg flex items-center justify-center text-white font-bold flex-shrink-0">2</div>
              <div class="flex-1"><p class="font-bold text-navy-900">"인터넷도 같이 하면 할인되세요"</p><p class="text-gray-400 text-xs">자연스러운 결합 제안</p></div>
              <span class="font-black text-blue-500">계약 2</span>
            </div>
            <div class="flex items-center gap-4 bg-brand-orange/5 rounded-xl p-5 border-2 border-brand-orange/20">
              <div class="w-10 h-10 gradient-orange rounded-lg flex items-center justify-center text-white font-bold flex-shrink-0">3</div>
              <div class="flex-1"><p class="font-bold text-navy-900">"공기청정기 렌탈도 할인 중이에요"</p><p class="text-gray-400 text-xs">추가 렌탈 상품 제안</p></div>
              <span class="font-black text-green-500">계약 3</span>
            </div>
            <div class="bg-navy-500 rounded-xl p-5 text-center text-white mt-6">
              <p class="text-sm mb-1">고객 1명당 총 계약</p>
              <p class="text-3xl font-black text-brand-orange">3건 = 매출 3배</p>
              <p class="text-gray-300 text-xs mt-1">일반 대리점 (폰만 판매) 대비 약 3배 수익</p>
            </div>
          </div>
        </div>

        <!-- 취급 상품 -->
        <div class="mb-16">
          <h3 class="text-2xl font-black text-navy-900 text-center mb-8">다쏜다가 <span class="text-brand-orange">취급하는 상품</span></h3>
          <div class="grid md:grid-cols-3 gap-6">
            <div class="card-hover bg-white rounded-2xl p-6 border border-gray-100 text-center">
              <div class="w-14 h-14 gradient-orange rounded-xl flex items-center justify-center mx-auto mb-4"><i class="fas fa-mobile-alt text-white text-xl"></i></div>
              <h4 class="font-bold text-navy-900 mb-2">휴대폰</h4>
              <p class="text-gray-500 text-sm">신규·번이·기변<br>SKT·KT·LG U+·알뜰폰</p>
            </div>
            <div class="card-hover bg-white rounded-2xl p-6 border border-gray-100 text-center">
              <div class="w-14 h-14 bg-blue-500 rounded-xl flex items-center justify-center mx-auto mb-4"><i class="fas fa-wifi text-white text-xl"></i></div>
              <h4 class="font-bold text-navy-900 mb-2">인터넷/TV</h4>
              <p class="text-gray-500 text-sm">신규·이전·변경<br>결합 할인 유치</p>
            </div>
            <div class="card-hover bg-white rounded-2xl p-6 border border-gray-100 text-center">
              <div class="w-14 h-14 bg-green-500 rounded-xl flex items-center justify-center mx-auto mb-4"><i class="fas fa-blender text-white text-xl"></i></div>
              <h4 class="font-bold text-navy-900 mb-2">가전 렌탈</h4>
              <p class="text-gray-500 text-sm">정수기·공기청정기<br>안마의자 등</p>
            </div>
          </div>
        </div>

        <!-- 혜택 -->
        <div class="gradient-navy rounded-2xl p-8 text-center text-white mb-12">
          <h3 class="text-xl font-bold mb-6">크로스셀링의 <span class="text-brand-orange">4가지 장점</span></h3>
          <div class="grid md:grid-cols-4 gap-6">
            <div><i class="fas fa-chart-line text-brand-orange text-2xl mb-3"></i><p class="font-medium text-sm">고객당 수익 3배</p></div>
            <div><i class="fas fa-expand-arrows-alt text-brand-orange text-2xl mb-3"></i><p class="font-medium text-sm">더 넓은 시장 커버</p></div>
            <div><i class="fas fa-redo text-brand-orange text-2xl mb-3"></i><p class="font-medium text-sm">반복 구매 유도</p></div>
            <div><i class="fas fa-balance-scale text-brand-orange text-2xl mb-3"></i><p class="font-medium text-sm">안정적 수입원</p></div>
          </div>
        </div>

        <div class="text-center">
          <a href="/lp14" class="gradient-orange text-white px-8 py-4 rounded-full font-bold inline-flex items-center gap-2 cta-pulse text-lg" onclick="trackCTA('lp15')"><i class="fas fa-paper-plane"></i>수익 극대화 전략 상담 받기</a>
        </div>
      </div>
    </section>`,

  lp16: `
    <section class="gradient-navy relative overflow-hidden py-24 md:py-32">
      <div class="max-w-5xl mx-auto px-4 text-center relative z-10 animate-fade-in">
        <span class="inline-block bg-purple-500/20 text-purple-300 px-4 py-1.5 rounded-full text-sm font-medium mb-6"><i class="fas fa-mobile-alt mr-1"></i>전용 앱</span>
        <h1 class="text-4xl md:text-5xl font-black text-white leading-tight mb-6">앱 하나로 다 되더라고요<br><span class="text-brand-orange">다쏜다 전용 시스템</span></h1>
        <p class="text-gray-300 text-lg max-w-2xl mx-auto">실시간 정책 확인, 자동 고객 배정, 매출 관리까지<br>앱 하나로 모든 것을 관리합니다.</p>
      </div>
    </section>

    <section class="py-20 bg-white">
      <div class="max-w-6xl mx-auto px-4">
        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          <div class="card-hover bg-white rounded-2xl p-8 border border-gray-100">
            <div class="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center mb-4"><i class="fas fa-file-alt text-blue-500 text-xl"></i></div>
            <h3 class="font-bold text-navy-900 mb-3">실시간 정책 확인</h3>
            <p class="text-gray-500 text-sm leading-relaxed">예전엔 본사에 전화해서 정책을 확인했지만, 이제 앱에서 바로 확인 가능. 상담 속도가 크게 빨라집니다.</p>
          </div>
          <div class="card-hover bg-white rounded-2xl p-8 border border-gray-100">
            <div class="w-14 h-14 bg-green-100 rounded-2xl flex items-center justify-center mb-4"><i class="fas fa-user-plus text-green-500 text-xl"></i></div>
            <h3 class="font-bold text-navy-900 mb-3">자동 고객 배정</h3>
            <p class="text-gray-500 text-sm leading-relaxed">광고를 통해 들어오는 문의가 앱으로 자동 전달됩니다. 광고 없이도 문의가 들어옵니다.</p>
          </div>
          <div class="card-hover bg-white rounded-2xl p-8 border border-gray-100">
            <div class="w-14 h-14 bg-purple-100 rounded-2xl flex items-center justify-center mb-4"><i class="fas fa-chart-bar text-purple-500 text-xl"></i></div>
            <h3 class="font-bold text-navy-900 mb-3">매출·정산 관리</h3>
            <p class="text-gray-500 text-sm leading-relaxed">일별/월별 매출 추이, 상품별 수익 분석을 실시간으로 확인할 수 있습니다.</p>
          </div>
          <div class="card-hover bg-white rounded-2xl p-8 border border-gray-100">
            <div class="w-14 h-14 bg-orange-100 rounded-2xl flex items-center justify-center mb-4"><i class="fas fa-comments text-brand-orange text-xl"></i></div>
            <h3 class="font-bold text-navy-900 mb-3">본사 실시간 소통</h3>
            <p class="text-gray-500 text-sm leading-relaxed">궁금한 점은 앱에서 바로 문의. 실시간으로 답변을 받을 수 있습니다.</p>
          </div>
          <div class="card-hover bg-white rounded-2xl p-8 border border-gray-100">
            <div class="w-14 h-14 bg-cyan-100 rounded-2xl flex items-center justify-center mb-4"><i class="fas fa-graduation-cap text-cyan-500 text-xl"></i></div>
            <h3 class="font-bold text-navy-900 mb-3">교육 콘텐츠</h3>
            <p class="text-gray-500 text-sm leading-relaxed">신상품 교육, 영업 노하우 등을 앱에서 바로 수강할 수 있습니다.</p>
          </div>
          <div class="card-hover bg-white rounded-2xl p-8 border border-gray-100">
            <div class="w-14 h-14 bg-red-100 rounded-2xl flex items-center justify-center mb-4"><i class="fas fa-globe text-red-500 text-xl"></i></div>
            <h3 class="font-bold text-navy-900 mb-3">무료 개인 웹사이트</h3>
            <p class="text-gray-500 text-sm leading-relaxed">본사 IT 시스템이 점주님 전용 웹사이트도 무료로 제공합니다.</p>
          </div>
        </div>

        <!-- Before & After -->
        <div class="bg-navy-50 rounded-2xl p-8 mb-12">
          <h3 class="text-xl font-black text-navy-900 text-center mb-8">기존 대리점 vs <span class="text-brand-orange">다쏜다 앱</span></h3>
          <div class="overflow-x-auto">
            <table class="w-full text-sm">
              <thead><tr class="border-b-2 border-gray-200"><th class="py-3 px-4 text-left text-gray-500">항목</th><th class="py-3 px-4 text-center text-gray-400">기존 대리점</th><th class="py-3 px-4 text-center text-brand-orange font-bold">다쏜다</th></tr></thead>
              <tbody>
                <tr class="border-b border-gray-100"><td class="py-3 px-4 font-medium">정책 확인</td><td class="py-3 px-4 text-center text-gray-400">본사 전화 문의</td><td class="py-3 px-4 text-center text-brand-orange font-bold">앱에서 즉시 확인</td></tr>
                <tr class="border-b border-gray-100"><td class="py-3 px-4 font-medium">고객 문의 처리</td><td class="py-3 px-4 text-center text-gray-400">수동 관리</td><td class="py-3 px-4 text-center text-brand-orange font-bold">자동 배정 시스템</td></tr>
                <tr class="border-b border-gray-100"><td class="py-3 px-4 font-medium">CS 민원</td><td class="py-3 px-4 text-center text-gray-400">직접 처리</td><td class="py-3 px-4 text-center text-brand-orange font-bold">본사 대행</td></tr>
                <tr><td class="py-3 px-4 font-medium">실적 확인</td><td class="py-3 px-4 text-center text-gray-400">엑셀 수동 관리</td><td class="py-3 px-4 text-center text-brand-orange font-bold">앱 실시간 대시보드</td></tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- Testimonial -->
        <div class="bg-white rounded-xl p-6 border border-gray-100 shadow-sm mb-12 max-w-3xl mx-auto">
          <p class="text-gray-600 leading-relaxed italic mb-3">"광고 없이도 앱으로 문의가 들어와서 3개월째 매출이 지속적으로 상승하고 있습니다. 정책도 바로바로 확인되니까 상담 속도가 훨씬 빨라졌어요."</p>
          <p class="text-navy-900 font-bold text-sm text-right">- 실제 다쏜다 점주님</p>
        </div>

        <div class="text-center">
          <a href="/lp14" class="gradient-orange text-white px-8 py-4 rounded-full font-bold inline-flex items-center gap-2 cta-pulse text-lg" onclick="trackCTA('lp16')"><i class="fas fa-paper-plane"></i>다쏜다 시스템 체험 상담</a>
        </div>
      </div>
    </section>`,

  lp17: `
    <section class="gradient-navy relative overflow-hidden py-24 md:py-32">
      <div class="max-w-5xl mx-auto px-4 text-center relative z-10 animate-fade-in">
        <span class="inline-block bg-green-500/20 text-green-300 px-4 py-1.5 rounded-full text-sm font-medium mb-6"><i class="fas fa-chart-line mr-1"></i>성장 스토리</span>
        <h1 class="text-4xl md:text-5xl font-black text-white leading-tight mb-6"><span class="text-brand-orange">200호점</span> 돌파!<br>멈추지 않는 다쏜다의 성장</h1>
        <p class="text-gray-300 text-lg max-w-2xl mx-auto">2025년 8월 첫 점주님 등록 이후, 빠르게 200호점을 돌파했습니다.</p>
      </div>
    </section>

    <section class="py-20 bg-white">
      <div class="max-w-6xl mx-auto px-4">
        <!-- 핵심 수치 -->
        <div class="grid md:grid-cols-3 gap-8 mb-16">
          <div class="card-hover bg-brand-orange/5 rounded-2xl p-8 text-center border-2 border-brand-orange/20">
            <p class="text-5xl font-black text-brand-orange mb-2">200+</p>
            <h3 class="font-bold text-navy-900 mb-1">현재 가맹점</h3>
            <p class="text-gray-500 text-sm">전국 운영 매장</p>
          </div>
          <div class="card-hover bg-gray-50 rounded-2xl p-8 text-center border border-gray-200">
            <p class="text-5xl font-black text-navy-500 mb-2">70+</p>
            <h3 class="font-bold text-navy-900 mb-1">오픈 준비 중</h3>
            <p class="text-gray-500 text-sm">예비 점주님</p>
          </div>
          <div class="card-hover bg-gray-50 rounded-2xl p-8 text-center border border-gray-200">
            <p class="text-5xl font-black text-navy-500 mb-2">10x</p>
            <h3 class="font-bold text-navy-900 mb-1">성장 속도</h3>
            <p class="text-gray-500 text-sm">일반 프랜차이즈 대비</p>
          </div>
        </div>

        <!-- Growth Timeline -->
        <div class="mb-16">
          <h2 class="text-3xl font-black text-navy-900 text-center mb-12">다쏜다 <span class="text-brand-orange">성장 연혁</span></h2>
          <div class="max-w-3xl mx-auto space-y-8">
            <div class="flex gap-6 items-start">
              <div class="flex flex-col items-center"><div class="w-12 h-12 bg-navy-500 rounded-full flex items-center justify-center text-white text-sm font-bold">시작</div><div class="w-0.5 h-16 bg-gray-200"></div></div>
              <div class="pb-4"><span class="text-sm text-brand-orange font-bold">2025년 8월</span><h4 class="text-lg font-bold text-navy-900 mt-1">다쏜다 첫 점주님 등록</h4><p class="text-gray-500 text-sm">본사 지원형 통신 창업 모델 론칭</p></div>
            </div>
            <div class="flex gap-6 items-start">
              <div class="flex flex-col items-center"><div class="w-12 h-12 bg-navy-500 rounded-full flex items-center justify-center text-white text-sm font-bold">100</div><div class="w-0.5 h-16 bg-gray-200"></div></div>
              <div class="pb-4"><span class="text-sm text-brand-orange font-bold">2025년 10월</span><h4 class="text-lg font-bold text-navy-900 mt-1">100호점 돌파</h4><p class="text-gray-500 text-sm">무점포·비대면 창업 모델 인기 급상승</p></div>
            </div>
            <div class="flex gap-6 items-start">
              <div class="flex flex-col items-center"><div class="w-12 h-12 gradient-orange rounded-full flex items-center justify-center text-white text-sm font-bold">200</div></div>
              <div class="pb-4"><span class="text-sm text-brand-orange font-bold">2025년 12월</span><h4 class="text-lg font-bold text-navy-900 mt-1">200호점 돌파!</h4><p class="text-gray-500 text-sm">전국 주요 상권 커버, 지속 성장 중</p></div>
            </div>
          </div>
        </div>

        <!-- 비교 -->
        <div class="bg-navy-50 rounded-2xl p-8 text-center mb-12">
          <h3 class="text-xl font-black text-navy-900 mb-4">일반 프랜차이즈 vs 다쏜다</h3>
          <div class="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
            <div class="bg-white rounded-xl p-6"><p class="text-gray-400 text-sm mb-2">일반 프랜차이즈</p><p class="text-2xl font-black text-gray-400">100호점 = 2~3년</p></div>
            <div class="bg-brand-orange/10 rounded-xl p-6 border-2 border-brand-orange/20"><p class="text-brand-orange text-sm mb-2">다쏜다</p><p class="text-2xl font-black text-brand-orange">200호점 = 4개월</p></div>
          </div>
        </div>

        <div class="text-center">
          <p class="text-gray-500 mb-4">이 성장세에 함께 하시겠습니까?</p>
          <a href="/lp14" class="gradient-orange text-white px-8 py-4 rounded-full font-bold inline-flex items-center gap-2 cta-pulse text-lg" onclick="trackCTA('lp17')"><i class="fas fa-paper-plane"></i>나도 다쏜다 가족 되기</a>
        </div>
      </div>
    </section>`,
}

export function lp14Page(slug: string): string {
  const idx = LP_DATA.findIndex(p => p.slug === slug)
  const current = LP_DATA[idx]
  const next = LP_DATA[idx + 1]
  const content = bofuContent[slug] || bofuContent['lp14']

  // LP14 doesn't need the generic CTA section since it IS the CTA
  if (slug === 'lp14') {
    return `<!DOCTYPE html>
<html lang="ko">
<head>${baseHead(current.title)}</head>
<body class="bg-white text-gray-800">
  ${navbar(slug)}
  <main class="pt-16">
    ${content}
  </main>
  ${footer()}
  ${floatingCTA()}
  ${trackingScript(slug, 'bofu')}
</body>
</html>`
  }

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

  return pageLayout(current.title, slug, 'bofu', content + nextBanner)
}
