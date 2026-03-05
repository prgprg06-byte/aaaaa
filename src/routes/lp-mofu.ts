import { pageLayout, LP_DATA } from '../layout'

const mofuContent: Record<string, string> = {
  lp07: `
    <section class="gradient-navy relative overflow-hidden py-24 md:py-32">
      <div class="max-w-5xl mx-auto px-4 text-center relative z-10 animate-fade-in">
        <span class="inline-block bg-green-500/20 text-green-300 px-4 py-1.5 rounded-full text-sm font-medium mb-6"><i class="fas fa-hands-helping mr-1"></i>본사 지원</span>
        <h1 class="text-4xl md:text-5xl font-black text-white leading-tight mb-6">혼자 하는 게 아닙니다.<br><span class="text-brand-orange">본사가 함께합니다</span></h1>
        <p class="text-gray-300 text-lg max-w-2xl mx-auto">창업부터 운영까지, 모든 과정에서 본사가 옆에 있습니다</p>
      </div>
    </section>

    <section class="py-20 bg-white">
      <div class="max-w-6xl mx-auto px-4">
        <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          ${[
            {icon:'fas fa-graduation-cap',color:'blue',title:'교육 지원',desc:'온/오프라인 체계적 교육 프로그램. 초보자도 전문가로.'},
            {icon:'fas fa-bullhorn',color:'orange',title:'마케팅 지원',desc:'온라인 광고, 전단지, SNS 마케팅을 본사가 전액 지원.'},
            {icon:'fas fa-file-signature',color:'green',title:'행정 지원',desc:'승낙서, 보증보험, 사업자등록 등 복잡한 서류 대행.'},
            {icon:'fas fa-tools',color:'purple',title:'시스템 지원',desc:'전용 앱으로 고객관리, 매출관리, 재고관리 한 번에.'}
          ].map(item => `
          <div class="card-hover bg-white rounded-2xl p-8 border border-gray-100 text-center">
            <div class="w-14 h-14 bg-${item.color}-100 rounded-2xl flex items-center justify-center mx-auto mb-4"><i class="${item.icon} text-${item.color}-500 text-xl"></i></div>
            <h3 class="font-bold text-navy-900 mb-3">${item.title}</h3>
            <p class="text-gray-500 text-sm leading-relaxed">${item.desc}</p>
          </div>`).join('')}
        </div>
        <div class="mt-16 gradient-navy rounded-2xl p-8 md:p-12">
          <div class="grid md:grid-cols-3 gap-8 text-center text-white">
            <div><p class="text-4xl font-black text-brand-orange mb-2">24/7</p><p class="text-gray-300 text-sm">본사 고객센터 운영</p></div>
            <div><p class="text-4xl font-black text-brand-orange mb-2">1:1</p><p class="text-gray-300 text-sm">전담 매니저 배정</p></div>
            <div><p class="text-4xl font-black text-brand-orange mb-2">100%</p><p class="text-gray-300 text-sm">마케팅비 본사 부담</p></div>
          </div>
        </div>
      </div>
    </section>`,

  lp08: `
    <section class="gradient-navy relative overflow-hidden py-24 md:py-32">
      <div class="max-w-5xl mx-auto px-4 text-center relative z-10 animate-fade-in">
        <span class="inline-block bg-yellow-500/20 text-yellow-300 px-4 py-1.5 rounded-full text-sm font-medium mb-6"><i class="fas fa-bullhorn mr-1"></i>마케팅 지원</span>
        <h1 class="text-4xl md:text-5xl font-black text-white leading-tight mb-6">'문의전화가 쏟아져요'<br><span class="text-brand-orange">본사 마케팅 지원의 힘</span></h1>
        <p class="text-gray-300 text-lg max-w-2xl mx-auto">점주님은 응대만 하세요. 고객을 모으는 건 본사가 합니다.</p>
      </div>
    </section>

    <section class="py-20 bg-white">
      <div class="max-w-6xl mx-auto px-4">
        <div class="grid md:grid-cols-2 gap-12 items-center">
          <div class="space-y-6">
            <div class="bg-white rounded-xl p-6 border-l-4 border-brand-orange shadow-sm">
              <h4 class="font-bold text-navy-900 mb-2"><i class="fas fa-ad text-brand-orange mr-2"></i>온라인 광고</h4>
              <p class="text-gray-500 text-sm">네이버, 구글, SNS 광고를 본사가 직접 운영합니다. 점주님 비용 부담 제로.</p>
            </div>
            <div class="bg-white rounded-xl p-6 border-l-4 border-blue-500 shadow-sm">
              <h4 class="font-bold text-navy-900 mb-2"><i class="fas fa-map-marker-alt text-blue-500 mr-2"></i>지역 마케팅</h4>
              <p class="text-gray-500 text-sm">매장 주변 전단지, 현수막, 지역 커뮤니티 마케팅 전액 지원.</p>
            </div>
            <div class="bg-white rounded-xl p-6 border-l-4 border-green-500 shadow-sm">
              <h4 class="font-bold text-navy-900 mb-2"><i class="fas fa-share-alt text-green-500 mr-2"></i>SNS 콘텐츠</h4>
              <p class="text-gray-500 text-sm">인스타그램, 블로그 콘텐츠를 본사 마케팅팀이 제작해드립니다.</p>
            </div>
            <div class="bg-white rounded-xl p-6 border-l-4 border-purple-500 shadow-sm">
              <h4 class="font-bold text-navy-900 mb-2"><i class="fas fa-phone-volume text-purple-500 mr-2"></i>DB 제공</h4>
              <p class="text-gray-500 text-sm">본사에서 수집한 상담 DB를 점주님께 직접 전달합니다.</p>
            </div>
          </div>
          <div class="bg-gray-50 rounded-2xl p-8">
            <h3 class="text-xl font-bold text-navy-900 mb-6 text-center">점주님 실제 후기</h3>
            <div class="space-y-4">
              <div class="bg-white rounded-xl p-5 border border-gray-100">
                <p class="text-gray-600 text-sm italic mb-3">"오픈하자마자 본사 광고 덕분에 문의전화가 쏟아졌어요. 제가 한 건 전화 받는 것뿐이었습니다."</p>
                <p class="text-navy-900 font-bold text-sm">- C 점주님 (인천)</p>
              </div>
              <div class="bg-white rounded-xl p-5 border border-gray-100">
                <p class="text-gray-600 text-sm italic mb-3">"마케팅 고민 없이 영업에만 집중할 수 있어서 정말 편합니다."</p>
                <p class="text-navy-900 font-bold text-sm">- D 점주님 (대전)</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>`,

  lp09: `
    <section class="gradient-navy relative overflow-hidden py-24 md:py-32">
      <div class="max-w-5xl mx-auto px-4 text-center relative z-10 animate-fade-in">
        <span class="inline-block bg-red-500/20 text-red-300 px-4 py-1.5 rounded-full text-sm font-medium mb-6"><i class="fas fa-fire mr-1"></i>실제 후기</span>
        <h1 class="text-4xl md:text-5xl font-black text-white leading-tight mb-6">첫 달에 <span class="text-brand-orange">4,700만원?</span><br>실제 점주님의 생생한 후기</h1>
        <p class="text-gray-300 text-lg max-w-2xl mx-auto">과장 없는 리얼 후기. 점주님들이 직접 이야기합니다.</p>
      </div>
    </section>

    <section class="py-20 bg-white">
      <div class="max-w-6xl mx-auto px-4">
        <div class="grid md:grid-cols-2 gap-8">
          ${[
            {name:'A 점주님',loc:'서울 강남구',type:'매장형',period:'6개월',revenue:'4,700만원/첫달',quote:'처음엔 반신반의했는데, 오픈 첫 달부터 4,700만원을 찍었습니다. 본사 마케팅 지원이 진짜 다르더라고요. 지금은 안정적으로 월 3,000만원 이상 유지하고 있어요.',stars:5},
            {name:'B 점주님',loc:'경기 수원시',type:'부업형',period:'1년',revenue:'350만원/월',quote:'직장 다니면서 시작했어요. 퇴근 후랑 주말에만 하는데 월 350만원 추가 수입이 생겼습니다. 본업을 그만둘 생각은 없고, 이대로 쭉 가려고요.',stars:5},
            {name:'E 점주님',loc:'부산 해운대구',type:'매장형',period:'3개월',revenue:'2,800만원/월',quote:'다른 데서 통신 매장 했을 때는 월 1,500만원이 한계였는데, 다쏜다로 전환하니까 다중 수익 구조 덕분에 거의 두 배가 됐어요.',stars:5},
            {name:'F 점주님',loc:'대구 수성구',type:'무점포',period:'8개월',revenue:'980만원/월',quote:'집에서 노트북 하나로 합니다. 매장 없이 월 980만원이요. 처음엔 가능한가 싶었는데, 본사 시스템이 워낙 잘 되어 있어서 가능하더라고요.',stars:5}
          ].map(r => `
          <div class="card-hover bg-white rounded-2xl p-8 border border-gray-100">
            <div class="flex items-center gap-3 mb-4">
              <div class="w-12 h-12 gradient-orange rounded-full flex items-center justify-center text-white font-bold">${r.name.charAt(0)}</div>
              <div>
                <p class="font-bold text-navy-900">${r.name}</p>
                <p class="text-gray-400 text-sm">${r.loc} · ${r.type} · ${r.period}</p>
              </div>
              <div class="ml-auto text-yellow-400 text-sm">${'<i class="fas fa-star"></i>'.repeat(r.stars)}</div>
            </div>
            <div class="bg-brand-orange/5 rounded-xl p-3 mb-4 text-center">
              <span class="text-brand-orange font-black text-lg">${r.revenue}</span>
            </div>
            <p class="text-gray-600 text-sm leading-relaxed">"${r.quote}"</p>
          </div>`).join('')}
        </div>
        <div class="mt-12 text-center">
          <p class="text-gray-400 text-sm mb-4">* 개인별 매출은 지역, 노력, 시장 상황에 따라 다를 수 있습니다</p>
          <a href="/lp14" class="gradient-orange text-white px-8 py-4 rounded-full font-bold inline-flex items-center gap-2 cta-pulse text-lg" onclick="trackCTA('lp09')"><i class="fas fa-paper-plane"></i>나도 성공 스토리 만들기</a>
        </div>
      </div>
    </section>`,

  lp10: `
    <section class="gradient-navy relative overflow-hidden py-24 md:py-32">
      <div class="max-w-5xl mx-auto px-4 text-center relative z-10 animate-fade-in">
        <span class="inline-block bg-blue-500/20 text-blue-300 px-4 py-1.5 rounded-full text-sm font-medium mb-6"><i class="fas fa-user-tie mr-1"></i>부업 후기</span>
        <h1 class="text-4xl md:text-5xl font-black text-white leading-tight mb-6">직장 다니면서 <span class="text-brand-orange">월 350만원?</span><br>부업 점주님 후기</h1>
        <p class="text-gray-300 text-lg max-w-2xl mx-auto">본업을 유지하면서도 안정적인 추가 수입을 만드는 방법</p>
      </div>
    </section>

    <section class="py-20 bg-white">
      <div class="max-w-5xl mx-auto px-4">
        <div class="bg-gray-50 rounded-2xl p-8 md:p-12 mb-12">
          <h3 class="text-2xl font-black text-navy-900 mb-8 text-center">부업 점주님의 <span class="text-brand-orange">하루 일과</span></h3>
          <div class="space-y-4 max-w-2xl mx-auto">
            ${[
              {time:'09:00~18:00', task:'본업 (회사 출근)', icon:'fas fa-building', color:'gray'},
              {time:'18:30~19:00', task:'다쏜다 앱 확인 & 문의 응답', icon:'fas fa-mobile-alt', color:'blue'},
              {time:'19:00~20:30', task:'고객 상담 2~3건', icon:'fas fa-phone', color:'orange'},
              {time:'주말 오전', task:'오프라인 상담 or 교육', icon:'fas fa-handshake', color:'green'},
            ].map(s => `
            <div class="flex items-center gap-4 bg-white rounded-xl p-4 border border-gray-100">
              <div class="w-10 h-10 bg-${s.color}-100 rounded-lg flex items-center justify-center flex-shrink-0"><i class="${s.icon} text-${s.color}-500"></i></div>
              <div class="flex-1"><span class="text-gray-400 text-sm">${s.time}</span><p class="font-medium text-navy-900">${s.task}</p></div>
            </div>`).join('')}
          </div>
        </div>
        <div class="text-center">
          <p class="text-gray-500 mb-6 text-lg">하루 <strong class="text-brand-orange">1~2시간</strong>으로 월 350만원 추가 수입</p>
          <a href="/lp14" class="gradient-orange text-white px-8 py-4 rounded-full font-bold inline-flex items-center gap-2 cta-pulse text-lg" onclick="trackCTA('lp10')"><i class="fas fa-paper-plane"></i>부업 상담 신청하기</a>
        </div>
      </div>
    </section>`,

  lp11: `
    <section class="gradient-navy relative overflow-hidden py-24 md:py-32">
      <div class="max-w-5xl mx-auto px-4 text-center relative z-10 animate-fade-in">
        <span class="inline-block bg-indigo-500/20 text-indigo-300 px-4 py-1.5 rounded-full text-sm font-medium mb-6"><i class="fas fa-sync-alt mr-1"></i>브랜드 전환</span>
        <h1 class="text-4xl md:text-5xl font-black text-white leading-tight mb-6">이미 통신매장 운영 중이신가요?<br><span class="text-brand-orange">다쏜다로 바꾸면 달라지는 것들</span></h1>
        <p class="text-gray-300 text-lg max-w-2xl mx-auto">같은 통신 사업, 브랜드만 바꿔도 매출이 달라집니다</p>
      </div>
    </section>

    <section class="py-20 bg-white">
      <div class="max-w-5xl mx-auto px-4">
        <div class="grid md:grid-cols-2 gap-8 mb-12">
          <div class="bg-gray-100 rounded-2xl p-8">
            <h3 class="font-bold text-gray-500 text-center mb-6"><i class="fas fa-frown mr-2"></i>전환 전</h3>
            <ul class="space-y-3">
              ${['단일 수익 구조 (개통만)','마케팅 자비 부담','교육·지원 부족','혼자 해결해야 하는 행정','매출 정체'].map(item =>
                `<li class="flex items-center gap-3 text-gray-500"><i class="fas fa-times-circle text-red-400"></i>${item}</li>`
              ).join('')}
            </ul>
          </div>
          <div class="bg-brand-orange/5 rounded-2xl p-8 border-2 border-brand-orange/20">
            <h3 class="font-bold text-brand-orange text-center mb-6"><i class="fas fa-smile mr-2"></i>전환 후 (다쏜다)</h3>
            <ul class="space-y-3">
              ${['다중 수익 구조 (5개+)','마케팅 100% 본사 지원','체계적 교육 시스템','행정 업무 본사 대행','평균 매출 2배 상승'].map(item =>
                `<li class="flex items-center gap-3 text-navy-900 font-medium"><i class="fas fa-check-circle text-green-500"></i>${item}</li>`
              ).join('')}
            </ul>
          </div>
        </div>
        <div class="text-center">
          <a href="/lp14" class="gradient-orange text-white px-8 py-4 rounded-full font-bold inline-flex items-center gap-2 cta-pulse text-lg" onclick="trackCTA('lp11')"><i class="fas fa-paper-plane"></i>브랜드 전환 상담 받기</a>
        </div>
      </div>
    </section>`,

  lp12: `
    <section class="gradient-navy relative overflow-hidden py-24 md:py-32">
      <div class="max-w-5xl mx-auto px-4 text-center relative z-10 animate-fade-in">
        <span class="inline-block bg-cyan-500/20 text-cyan-300 px-4 py-1.5 rounded-full text-sm font-medium mb-6"><i class="fas fa-laptop-house mr-1"></i>비대면 창업</span>
        <h1 class="text-4xl md:text-5xl font-black text-white leading-tight mb-6">매장 없이 집에서 <span class="text-brand-orange">월 980만원?</span><br>온라인 비대면 창업</h1>
        <p class="text-gray-300 text-lg max-w-2xl mx-auto">노트북 하나로 전국이 내 영업 구역이 됩니다</p>
      </div>
    </section>

    <section class="py-20 bg-white">
      <div class="max-w-6xl mx-auto px-4">
        <div class="grid md:grid-cols-3 gap-8 mb-16">
          <div class="card-hover bg-white rounded-2xl p-8 border border-gray-100 text-center">
            <div class="w-16 h-16 bg-cyan-50 rounded-2xl flex items-center justify-center mx-auto mb-4"><i class="fas fa-globe text-cyan-500 text-2xl"></i></div>
            <h3 class="font-bold text-navy-900 mb-2">전국 어디서나</h3>
            <p class="text-gray-500 text-sm">지역 제한 없이 전국 고객 대상 영업</p>
          </div>
          <div class="card-hover bg-white rounded-2xl p-8 border border-gray-100 text-center">
            <div class="w-16 h-16 bg-cyan-50 rounded-2xl flex items-center justify-center mx-auto mb-4"><i class="fas fa-clock text-cyan-500 text-2xl"></i></div>
            <h3 class="font-bold text-navy-900 mb-2">자유로운 시간</h3>
            <p class="text-gray-500 text-sm">출퇴근 없이 내가 원하는 시간에 일합니다</p>
          </div>
          <div class="card-hover bg-white rounded-2xl p-8 border border-gray-100 text-center">
            <div class="w-16 h-16 bg-cyan-50 rounded-2xl flex items-center justify-center mx-auto mb-4"><i class="fas fa-piggy-bank text-cyan-500 text-2xl"></i></div>
            <h3 class="font-bold text-navy-900 mb-2">고정비 제로</h3>
            <p class="text-gray-500 text-sm">월세, 관리비, 인건비 모두 0원</p>
          </div>
        </div>
        <div class="bg-navy-50 rounded-2xl p-8 text-center">
          <h3 class="text-2xl font-black text-navy-900 mb-4">비대면 창업 실제 수익</h3>
          <p class="text-5xl font-black text-brand-orange mb-2">월 980만원</p>
          <p class="text-gray-500 mb-6">F 점주님 (대구) · 무점포 · 8개월차</p>
          <a href="/lp14" class="gradient-orange text-white px-8 py-4 rounded-full font-bold inline-flex items-center gap-2 cta-pulse" onclick="trackCTA('lp12')"><i class="fas fa-paper-plane"></i>비대면 창업 상담 받기</a>
        </div>
      </div>
    </section>`,

  lp13: `
    <section class="gradient-navy relative overflow-hidden py-24 md:py-32">
      <div class="max-w-5xl mx-auto px-4 text-center relative z-10 animate-fade-in">
        <span class="inline-block bg-amber-500/20 text-amber-300 px-4 py-1.5 rounded-full text-sm font-medium mb-6"><i class="fas fa-cubes mr-1"></i>크로스셀링</span>
        <h1 class="text-4xl md:text-5xl font-black text-white leading-tight mb-6">한 고객에게<br><span class="text-brand-orange">여러 상품 판매하기</span></h1>
        <p class="text-gray-300 text-lg max-w-2xl mx-auto">다쏜다의 핵심 경쟁력. 객단가를 5배 올리는 크로스셀링 전략</p>
      </div>
    </section>

    <section class="py-20 bg-white">
      <div class="max-w-5xl mx-auto px-4">
        <div class="bg-gray-50 rounded-2xl p-8 md:p-12 mb-12">
          <h3 class="text-xl font-black text-navy-900 text-center mb-8">고객 1명 방문 → <span class="text-brand-orange">수익 5배</span> 시나리오</h3>
          <div class="max-w-2xl mx-auto space-y-4">
            ${[
              {step:'휴대폰 개통',amount:'30만원',desc:'기기변경 또는 신규 가입'},
              {step:'+ 인터넷/TV 결합',amount:'+15만원',desc:'결합 할인으로 자연스러운 유도'},
              {step:'+ 보험 가입',amount:'+20만원',desc:'단말기 보험·생활보험 제안'},
              {step:'+ 렌탈 상품',amount:'+12만원',desc:'정수기·안마의자 렌탈'},
              {step:'+ 액세서리 판매',amount:'+5만원',desc:'케이스·보호필름·충전기'},
            ].map((s, i) => `
            <div class="flex items-center gap-4 bg-white rounded-xl p-5 border border-gray-100 ${i === 4 ? 'border-brand-orange/30 bg-brand-orange/5' : ''}">
              <div class="w-10 h-10 ${i === 4 ? 'gradient-orange' : 'bg-navy-500'} rounded-lg flex items-center justify-center text-white font-bold flex-shrink-0">${i+1}</div>
              <div class="flex-1"><p class="font-bold text-navy-900">${s.step}</p><p class="text-gray-400 text-xs">${s.desc}</p></div>
              <span class="font-black ${i === 4 ? 'text-brand-orange' : 'text-navy-500'}">${s.amount}</span>
            </div>`).join('')}
            <div class="bg-navy-500 rounded-xl p-5 text-center text-white mt-6">
              <p class="text-sm mb-1">고객 1명당 총 수익</p>
              <p class="text-3xl font-black text-brand-orange">82만원</p>
              <p class="text-gray-300 text-xs mt-1">일반 대리점 대비 약 5배</p>
            </div>
          </div>
        </div>
        <div class="text-center">
          <a href="/lp14" class="gradient-orange text-white px-8 py-4 rounded-full font-bold inline-flex items-center gap-2 cta-pulse text-lg" onclick="trackCTA('lp13')"><i class="fas fa-paper-plane"></i>수익 극대화 전략 상담 받기</a>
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