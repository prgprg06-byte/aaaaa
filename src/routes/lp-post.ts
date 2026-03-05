import { pageLayout, LP_DATA } from '../layout'

const postContent: Record<string, string> = {
  lp18: `
    <section class="gradient-navy relative overflow-hidden py-24 md:py-32">
      <div class="max-w-5xl mx-auto px-4 text-center relative z-10 animate-fade-in">
        <span class="inline-block bg-purple-500/20 text-purple-300 px-4 py-1.5 rounded-full text-sm font-medium mb-6"><i class="fas fa-mobile-alt mr-1"></i>본사 시스템</span>
        <h1 class="text-4xl md:text-5xl font-black text-white leading-tight mb-6">앱 하나로 다 되더라고요<br><span class="text-brand-orange">다쏜다 본사 시스템</span></h1>
        <p class="text-gray-300 text-lg max-w-2xl mx-auto">고객관리, 매출관리, 재고관리까지. 전용 앱으로 모든 것을 한 번에.</p>
      </div>
    </section>

    <section class="py-20 bg-white">
      <div class="max-w-6xl mx-auto px-4">
        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          ${[
            {icon:'fas fa-users',color:'blue',title:'고객 관리',desc:'고객 정보, 상담 이력, 개통 내역을 한 눈에. 후속 관리도 자동 알림.'},
            {icon:'fas fa-chart-bar',color:'green',title:'매출 관리',desc:'일별/월별 매출 추이, 상품별 수익 분석을 실시간으로 확인.'},
            {icon:'fas fa-boxes',color:'purple',title:'재고 관리',desc:'단말기 재고, 액세서리 재고를 실시간 관리. 발주도 앱에서 바로.'},
            {icon:'fas fa-bullhorn',color:'orange',title:'마케팅 도구',desc:'문자, 카카오톡 자동 발송. 고객 세그먼트별 맞춤 마케팅.'},
            {icon:'fas fa-graduation-cap',color:'cyan',title:'교육 콘텐츠',desc:'신상품 교육, 영업 노하우 영상을 앱에서 바로 수강.'},
            {icon:'fas fa-headset',color:'red',title:'본사 채팅',desc:'궁금한 점은 앱 내 채팅으로 본사에 바로 문의. 실시간 응답.'},
          ].map(f => `
          <div class="card-hover bg-white rounded-2xl p-8 border border-gray-100">
            <div class="w-14 h-14 bg-${f.color}-100 rounded-2xl flex items-center justify-center mb-4"><i class="${f.icon} text-${f.color}-500 text-xl"></i></div>
            <h3 class="font-bold text-navy-900 mb-3">${f.title}</h3>
            <p class="text-gray-500 text-sm leading-relaxed">${f.desc}</p>
          </div>`).join('')}
        </div>
        <div class="mt-16 bg-navy-50 rounded-2xl p-8 text-center">
          <p class="text-lg text-gray-600 mb-2">점주님 평가</p>
          <div class="text-yellow-400 text-2xl mb-4"><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i></div>
          <p class="text-navy-900 font-medium italic max-w-xl mx-auto">"예전엔 엑셀로 관리했는데 이제 앱 하나로 끝. 고객 후속 관리까지 자동이니까 매출이 자연스럽게 올라요."</p>
          <p class="text-gray-400 text-sm mt-3">- G 점주님 (광주)</p>
        </div>
      </div>
    </section>`,

  lp19: `
    <section class="gradient-navy relative overflow-hidden py-24 md:py-32">
      <div class="max-w-5xl mx-auto px-4 text-center relative z-10 animate-fade-in">
        <span class="inline-block bg-green-500/20 text-green-300 px-4 py-1.5 rounded-full text-sm font-medium mb-6"><i class="fas fa-chart-line mr-1"></i>성장 스토리</span>
        <h1 class="text-4xl md:text-5xl font-black text-white leading-tight mb-6">빠르게 성장 중!<br><span class="text-brand-orange">120호점 돌파</span></h1>
        <p class="text-gray-300 text-lg max-w-2xl mx-auto">2년 만에 120호점. 멈추지 않는 성장에는 이유가 있습니다.</p>
      </div>
    </section>

    <section class="py-20 bg-white">
      <div class="max-w-6xl mx-auto px-4">
        <!-- Growth Timeline -->
        <div class="mb-16">
          <h2 class="text-3xl font-black text-navy-900 text-center mb-12">다쏜다 <span class="text-brand-orange">성장 연혁</span></h2>
          <div class="max-w-3xl mx-auto space-y-8">
            ${[
              {year:'2024 Q1',title:'다쏜다 창업 시스템 론칭',desc:'본사 지원형 통신 창업 모델 구축',count:'10호점'},
              {year:'2024 Q3',title:'50호점 돌파',desc:'무점포 창업 모델 도입, 전국 확장',count:'50호점'},
              {year:'2025 Q1',title:'100호점 돌파',desc:'비대면 창업 모델 인기 급상승',count:'100호점'},
              {year:'2025 Q4',title:'120호점+ 운영 중',desc:'전국 주요 상권 커버, 지속 성장',count:'120+호점'},
            ].map((m,i) => `
            <div class="flex gap-6 items-start">
              <div class="flex flex-col items-center">
                <div class="w-12 h-12 ${i===3?'gradient-orange':'bg-navy-500'} rounded-full flex items-center justify-center text-white text-sm font-bold">${m.count.replace('호점','').replace('+','')}</div>
                ${i<3?'<div class="w-0.5 h-16 bg-gray-200"></div>':''}
              </div>
              <div class="pb-4">
                <span class="text-sm text-brand-orange font-bold">${m.year}</span>
                <h4 class="text-lg font-bold text-navy-900 mt-1">${m.title}</h4>
                <p class="text-gray-500 text-sm">${m.desc}</p>
              </div>
            </div>`).join('')}
          </div>
        </div>

        <!-- Map Visual -->
        <div class="bg-navy-50 rounded-2xl p-8 text-center">
          <h3 class="text-2xl font-black text-navy-900 mb-6">전국 120+ 매장 운영 중</h3>
          <div class="grid grid-cols-3 md:grid-cols-6 gap-3">
            ${['서울 25+','경기 30+','인천 10+','부산 12+','대구 8+','대전 7+','광주 6+','울산 4+','강원 5+','충청 6+','전라 4+','경상 8+'].map(r => `
            <div class="bg-white rounded-xl p-3 text-center"><p class="text-sm font-bold text-navy-900">${r.split(' ')[0]}</p><p class="text-brand-orange text-xs font-bold">${r.split(' ')[1]}</p></div>
            `).join('')}
          </div>
          <div class="mt-8">
            <a href="/lp14" class="gradient-orange text-white px-8 py-4 rounded-full font-bold inline-flex items-center gap-2 cta-pulse" onclick="trackCTA('lp19')"><i class="fas fa-paper-plane"></i>나도 다쏜다 가족 되기</a>
          </div>
        </div>
      </div>
    </section>`,

  lp20: `
    <section class="gradient-navy relative overflow-hidden py-24 md:py-32">
      <div class="max-w-5xl mx-auto px-4 text-center relative z-10 animate-fade-in">
        <span class="inline-block bg-brand-orange/20 text-brand-orange px-4 py-1.5 rounded-full text-sm font-medium mb-6"><i class="fas fa-th mr-1"></i>종합 가이드</span>
        <h1 class="text-4xl md:text-5xl font-black text-white leading-tight mb-6">다쏜다 창업의<br><span class="text-brand-orange">모든 것</span></h1>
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
          <a href="/lp09" class="card-hover bg-yellow-50 rounded-2xl p-6 text-center border border-yellow-100 block">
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

        <!-- FAQ -->
        <div class="mb-16">
          <h2 class="text-3xl font-black text-navy-900 text-center mb-10">자주 묻는 질문</h2>
          <div class="max-w-3xl mx-auto space-y-4">
            ${[
              {q:'초기 비용이 정말 199만원인가요?',a:'네, 199만원에 승낙서, 교육, 시스템, 마케팅 지원 등 모든 것이 포함됩니다. 추가 비용은 없습니다.'},
              {q:'매장 없이도 가능한가요?',a:'네, 무점포(비대면) 창업이 가능합니다. 실제로 집에서 노트북만으로 월 980만원을 달성하신 분도 계십니다.'},
              {q:'경험이 없어도 되나요?',a:'전혀 문제 없습니다. 본사 교육 프로그램을 통해 처음부터 체계적으로 배울 수 있고, 전담 매니저가 배정됩니다.'},
              {q:'부업으로도 할 수 있나요?',a:'네, 많은 점주님들이 직장을 다니면서 부업으로 시작하셨습니다. 하루 1~2시간 투자로 월 350만원 추가 수입도 가능합니다.'},
              {q:'마케팅은 어떻게 하나요?',a:'온라인 광고, 지역 마케팅, SNS 콘텐츠 제작 등 모든 마케팅을 본사가 100% 지원합니다. 점주님은 응대에만 집중하시면 됩니다.'},
              {q:'상담 신청하면 강매하나요?',a:'절대 아닙니다. 무료 상담은 정보 제공이 목적이며, 결정은 100% 점주님의 자유입니다. 편하게 궁금한 점을 물어보세요.'},
            ].map((faq, i) => `
            <div class="bg-gray-50 rounded-xl border border-gray-100 overflow-hidden">
              <button onclick="this.nextElementSibling.classList.toggle('hidden');this.querySelector('i').classList.toggle('fa-chevron-down');this.querySelector('i').classList.toggle('fa-chevron-up')" class="w-full text-left px-6 py-5 flex items-center justify-between hover:bg-gray-100 transition">
                <span class="font-bold text-navy-900 pr-4">${faq.q}</span>
                <i class="fas fa-chevron-down text-gray-400 flex-shrink-0"></i>
              </button>
              <div class="hidden px-6 pb-5">
                <p class="text-gray-600 text-sm leading-relaxed">${faq.a}</p>
              </div>
            </div>`).join('')}
          </div>
        </div>

        <!-- All Pages Directory -->
        <div>
          <h2 class="text-2xl font-black text-navy-900 text-center mb-8">전체 콘텐츠 보기</h2>
          <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-3">
            ${LP_DATA.map(p => {
              const stageColors: Record<string,string> = {tofu:'blue',mofu:'yellow',bofu:'red',post:'green'}
              const c = stageColors[p.stage] || 'gray'
              return `<a href="/${p.slug}" class="flex items-start gap-2 bg-gray-50 hover:bg-${c}-50 rounded-lg p-3 transition text-sm group">
                <span class="text-${c}-500 font-black">${p.num}</span>
                <span class="text-navy-900 group-hover:text-brand-orange transition leading-tight">${p.title}</span>
              </a>`
            }).join('')}
          </div>
        </div>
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