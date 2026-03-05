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

            <div id="consultSuccess" class="hidden text-center py-12">
              <div class="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6"><i class="fas fa-check text-green-500 text-3xl"></i></div>
              <h3 class="text-2xl font-black text-navy-900 mb-3">상담 신청이 완료되었습니다!</h3>
              <p class="text-gray-500 mb-2">24시간 이내에 전문 상담사가 연락드립니다.</p>
              <p class="text-gray-400 text-sm mb-8">그동안 다쏜다 창업에 대해 더 알아보세요</p>
              <div class="flex flex-col sm:flex-row gap-3 justify-center">
                <a href="/lp09" class="bg-navy-500 text-white px-6 py-3 rounded-full font-bold text-sm"><i class="fas fa-star mr-1"></i>점주 후기 보기</a>
                <a href="/lp20" class="bg-gray-100 text-navy-500 px-6 py-3 rounded-full font-bold text-sm"><i class="fas fa-th mr-1"></i>전체 보기</a>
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
        const data = {
          name: f.name.value, phone: f.phone.value, email: f.email.value,
          region: f.region.value, business_type: f.business_type.value,
          preferred_type: f.preferred_type.value, message: f.message.value
        };
        try {
          const res = await fetch('/api/consultation',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});
          const json = await res.json();
          if(json.success){ localStorage.setItem('dasonda_lead_id',json.consultation_id); f.classList.add('hidden'); document.getElementById('consultSuccess').classList.remove('hidden'); trackCTA('lp14'); }
          else { alert(json.error || '잠시 후 다시 시도해주세요.'); }
        } catch(e){ alert('네트워크 오류. 잠시 후 다시 시도해주세요.'); }
      });
    </script>`,

  lp15: `
    <section class="gradient-navy relative overflow-hidden py-24 md:py-32">
      <div class="max-w-5xl mx-auto px-4 text-center relative z-10 animate-fade-in">
        <span class="inline-block bg-green-500/20 text-green-300 px-4 py-1.5 rounded-full text-sm font-medium mb-6"><i class="fas fa-file-contract mr-1"></i>행정 지원</span>
        <h1 class="text-4xl md:text-5xl font-black text-white leading-tight mb-6">승낙서? 보증보험?<br><span class="text-brand-orange">본사가 다 도와드려요</span></h1>
        <p class="text-gray-300 text-lg max-w-2xl mx-auto">복잡한 행정 절차, 걱정하지 마세요. 본사가 A부터 Z까지 처리합니다.</p>
      </div>
    </section>

    <section class="py-20 bg-white">
      <div class="max-w-5xl mx-auto px-4">
        <div class="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 class="text-2xl font-black text-navy-900 mb-6">본사가 <span class="text-brand-orange">대행하는 것들</span></h2>
            <div class="space-y-4">
              ${['통신사 승낙서 발급','보증보험 가입 안내 및 대행','사업자등록증 발급 가이드','매장 계약 검토 (매장형)','인테리어 설계 및 시공 (매장형)','POS 시스템 설치','초기 재고 세팅'].map(item =>
                `<div class="flex items-center gap-3 bg-green-50 rounded-xl p-4"><i class="fas fa-check-circle text-green-500"></i><span class="font-medium text-navy-900">${item}</span></div>`
              ).join('')}
            </div>
          </div>
          <div class="bg-navy-50 rounded-2xl p-8">
            <h3 class="text-xl font-bold text-navy-900 text-center mb-6">오픈까지 타임라인</h3>
            <div class="space-y-6">
              ${[
                {day:'Day 1~2', task:'상담 & 계약', desc:'무료 상담 후 간편 계약'},
                {day:'Day 3~4', task:'행정 처리', desc:'승낙서, 보증보험 등 본사 대행'},
                {day:'Day 5~6', task:'교육 수료', desc:'실전 위주 집중 교육'},
                {day:'Day 7', task:'오픈!', desc:'영업 시작 + 본사 마케팅 가동'},
              ].map((s,i) => `
              <div class="flex gap-4">
                <div class="flex flex-col items-center">
                  <div class="w-10 h-10 ${i===3?'gradient-orange':'bg-navy-500'} rounded-full flex items-center justify-center text-white font-bold text-sm">${i+1}</div>
                  ${i<3?'<div class="w-0.5 h-full bg-gray-200 my-1"></div>':''}
                </div>
                <div class="pb-6"><p class="text-sm text-brand-orange font-bold">${s.day}</p><p class="font-bold text-navy-900">${s.task}</p><p class="text-gray-500 text-sm">${s.desc}</p></div>
              </div>`).join('')}
            </div>
          </div>
        </div>
      </div>
    </section>`,

  lp16: `
    <section class="gradient-navy relative overflow-hidden py-24 md:py-32">
      <div class="max-w-5xl mx-auto px-4 text-center relative z-10 animate-fade-in">
        <span class="inline-block bg-yellow-500/20 text-yellow-300 px-4 py-1.5 rounded-full text-sm font-medium mb-6"><i class="fas fa-bolt mr-1"></i>빠른 오픈</span>
        <h1 class="text-4xl md:text-5xl font-black text-white leading-tight mb-6"><span class="text-brand-orange">7일</span>이면 오픈합니다</h1>
        <p class="text-gray-300 text-lg max-w-2xl mx-auto">좋은 상권, 먼저 잡는 사람이 임자입니다. 고민하는 사이 기회는 줄어듭니다.</p>
      </div>
    </section>

    <section class="py-20 bg-white">
      <div class="max-w-5xl mx-auto px-4 text-center">
        <div class="grid grid-cols-7 gap-2 md:gap-4 mb-12">
          ${['상담','계약','승낙서','보증보험','교육','세팅','오픈!'].map((d,i) => `
          <div class="bg-gray-50 rounded-xl p-3 md:p-4 ${i===6?'bg-brand-orange/10 border-2 border-brand-orange/30':''}">
            <div class="w-8 h-8 md:w-10 md:h-10 ${i===6?'gradient-orange':'bg-navy-500'} rounded-full flex items-center justify-center mx-auto text-white text-xs md:text-sm font-bold mb-2">${i+1}</div>
            <p class="text-xs md:text-sm font-medium ${i===6?'text-brand-orange':'text-navy-900'}">${d}</p>
          </div>`).join('')}
        </div>

        <div class="bg-red-50 border-2 border-red-200 rounded-2xl p-8 mb-12">
          <h3 class="text-xl font-black text-red-600 mb-3"><i class="fas fa-map-marker-alt mr-2"></i>인기 지역 마감 임박!</h3>
          <p class="text-gray-600 mb-6">아래 지역은 현재 신청이 많아 조기 마감될 수 있습니다</p>
          <div class="flex flex-wrap justify-center gap-3">
            ${['서울 강남','서울 마포','경기 수원','경기 성남','부산 해운대','대구 수성'].map(area =>
              `<span class="bg-red-100 text-red-600 px-4 py-2 rounded-full text-sm font-medium">${area}</span>`
            ).join('')}
          </div>
        </div>

        <a href="/lp14" class="gradient-orange text-white px-10 py-5 rounded-full font-bold inline-flex items-center gap-2 cta-pulse text-xl" onclick="trackCTA('lp16')"><i class="fas fa-paper-plane"></i>지금 바로 상담 신청</a>
      </div>
    </section>`,

  lp17: `
    <section class="gradient-navy relative overflow-hidden py-24 md:py-32">
      <div class="max-w-5xl mx-auto px-4 text-center relative z-10 animate-fade-in">
        <span class="inline-block bg-green-500/20 text-green-300 px-4 py-1.5 rounded-full text-sm font-medium mb-6"><i class="fas fa-won-sign mr-1"></i>창업 비용</span>
        <h1 class="text-4xl md:text-5xl font-black text-white leading-tight mb-6"><span class="text-brand-orange">199만원</span>이면 해볼 만하다<br>빠른 결정의 힘</h1>
        <p class="text-gray-300 text-lg max-w-2xl mx-auto">다른 창업 대비 압도적으로 낮은 진입 비용. 리스크 없이 시작하세요.</p>
      </div>
    </section>

    <section class="py-20 bg-white">
      <div class="max-w-5xl mx-auto px-4">
        <div class="grid md:grid-cols-3 gap-8 mb-16">
          <div class="card-hover bg-gray-50 rounded-2xl p-8 text-center border border-gray-200">
            <h4 class="text-gray-400 font-bold mb-2">일반 프랜차이즈</h4>
            <p class="text-3xl font-black text-gray-400 line-through">3,000만원~</p>
            <p class="text-gray-400 text-sm mt-2">인테리어+보증금+재고</p>
          </div>
          <div class="card-hover bg-brand-orange/5 rounded-2xl p-8 text-center border-2 border-brand-orange relative">
            <div class="absolute -top-3 left-1/2 -translate-x-1/2 bg-brand-orange text-white px-4 py-1 rounded-full text-xs font-bold">추천</div>
            <h4 class="text-brand-orange font-bold mb-2">다쏜다 창업</h4>
            <p class="text-4xl font-black text-brand-orange">199만원</p>
            <p class="text-navy-900 text-sm mt-2 font-medium">올인원 패키지</p>
          </div>
          <div class="card-hover bg-gray-50 rounded-2xl p-8 text-center border border-gray-200">
            <h4 class="text-gray-400 font-bold mb-2">일반 통신 대리점</h4>
            <p class="text-3xl font-black text-gray-400 line-through">1,000만원~</p>
            <p class="text-gray-400 text-sm mt-2">보증금+시설비</p>
          </div>
        </div>

        <div class="bg-navy-50 rounded-2xl p-8 mb-12">
          <h3 class="text-xl font-black text-navy-900 text-center mb-6">199만원에 포함된 것</h3>
          <div class="grid md:grid-cols-2 gap-4 max-w-3xl mx-auto">
            ${['통신사 승낙서 발급 대행','보증보험 가입 지원','전용 앱 (고객/매출관리)','본사 교육 프로그램','마케팅 지원 (100% 본사 부담)','전담 매니저 배정','초기 영업 도구 제공','지속적인 신상품 교육'].map(item =>
              `<div class="flex items-center gap-3 bg-white rounded-lg p-3"><i class="fas fa-check-circle text-green-500"></i><span class="text-sm font-medium text-navy-900">${item}</span></div>`
            ).join('')}
          </div>
        </div>

        <div class="text-center">
          <p class="text-gray-500 mb-6 text-lg">고민하는 동안 좋은 상권은 사라집니다</p>
          <a href="/lp14" class="gradient-orange text-white px-10 py-5 rounded-full font-bold inline-flex items-center gap-2 cta-pulse text-xl" onclick="trackCTA('lp17')"><i class="fas fa-paper-plane"></i>199만원으로 시작하기</a>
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