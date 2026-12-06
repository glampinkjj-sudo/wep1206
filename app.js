(function () {
  const REVENUE_DATA = [
    { group: '이전재원', name: '국고보조금', y2027: 77927, share: 40.3, diff: '+7,121', rate: '+10.1%' },
    { group: '자체재원', name: '지방세', y2027: 53845, share: 27.8, diff: '+337', rate: '+0.6%' },
    { group: '이전재원', name: '지방교부세', y2027: 24137, share: 12.5, diff: '+5,305', rate: '+28.2%' },
    { group: '내부거래 등', name: '보전수입 등 내부거래', y2027: 17769, share: 9.2, diff: '+1,700', rate: '+10.6%' },
    { group: '자체재원', name: '세외수입', y2027: 11585, share: 6.0, diff: '-557', rate: '-4.6%' },
    { group: '지방채', name: '지방채 (기금 별도)', y2027: 8250, share: 4.2, diff: '+296', rate: '+3.7%' }
  ];

  const PILLARS_DATA = [
    {
      id: 'p1',
      short: '① 해양수도',
      title: '1. 세계를 연결하는 해양수도',
      budget: '1조 89억 원',
      delta: '+30.7% (전년 7,716억 원)',
      tasks: [
        {
          title: '해양수도 부산 핵심 기반 구축',
          budget: '2,645억 원 (+879억)',
          bullets: [
            '부산 이전 해운기업 직원·가족 이주정착금(1인 200만 원 등, 신규 20억), 유치기업·지방투자촉진 보조금',
            '북극항로 시범운항 유류비 지원(신규 5억), 가덕도 공항복합도시·국제물류진흥지역 계획',
            '북항 복합형 돔 아레나 사업화전략(신규 4억), 방산혁신클러스터 함정 MRO(신규 38억)'
          ]
        },
        {
          title: '해양 AI 대전환 선도도시',
          budget: '1,040억 원 (+358억)',
          bullets: [
            'K-해양 AI벨트 세부 실행계획 및 부산항 피지컬 AI 대전환(신규 5억)',
            '명지녹산 에코마린 소부장 AX 실증산단(26억), 엣지 AI 데이터 실증센터(신규 21억)',
            '중소기업·소상공인 맞춤형 AI 에이전트 보급, 청년 AI 허브(신규 8억)'
          ]
        },
        {
          title: '세계가 찾는 라이프스타일 관광도시',
          budget: '4,028억 원 (+615억)',
          bullets: [
            '노후 숙박시설 밸류업 금융지원(1,000억 대출 이차보전), 유라시아 플랫폼 환대거점(신규 18억)',
            '해운대 글로벌 관광특구(신규 20억), 크루즈 수용태세·마케팅 강화',
            '벡스코 제3전시장 본공사 착공(190억), 제1회 부산 세계유산 포럼(신규 20억)'
          ]
        },
        {
          title: '시민 체감 모두의 스포츠 도시',
          budget: '2,376억 원 (+521억)',
          bullets: [
            '유휴 공공용지 생활체육시설(80억), 동네체육센터(신규 20억), 반다비·엄궁 체육센터',
            '낙동강변 파크골프장 10곳 통합예약시스템(19억), 화명 야외수영장 사계절 놀이시설(31억)',
            '2027 부산브릿지마라톤대회(신규 7억), 전국(장애인) 생활체육대축전(신규 93억)'
          ]
        }
      ]
    },
    {
      id: 'p2',
      short: '② 혁신경제도시',
      title: '2. 미래를 열어가는 혁신경제도시',
      budget: '1조 32억 원',
      delta: '+24.9% (전년 8,030억 원)',
      tasks: [
        {
          title: '민생경제 활력 제고',
          budget: '3,858억 원 (+1,420억)',
          bullets: [
            '지역사랑상품권 총 1조 5천억 원 발행(1,200억, 연중 10% 캐시백·월 50만 원 한도)',
            '1만 원 임대료 빈점포 다시채움 프로젝트(신규 5억, 5개 권역 50개 점포)',
            '소상공인·중소기업 정책자금 신규 1조 3,220억 원 지원 및 신용보증재단 출연 확대(52억)'
          ]
        },
        {
          title: '지역산업 혁신생태계 조성',
          budget: '1,343억 원 (+95억)',
          bullets: [
            '부산 그린스타트업타운(30억)·글로벌 창업허브 부산(20억) 마무리',
            '해양수도 벤처펀드 조성(신규 50억), 서부산스마트밸리 문화선도산단(신규 15억)',
            '전력반도체 특화단지 테스트베드(151억), SMR 보조기기 제작지원센터(24억)'
          ]
        },
        {
          title: '미래성장 인재·연구 혁신',
          budget: '3,742억 원 (+40억)',
          bullets: [
            '동남권 지역자율 R&D(신규 15억), 동남권 공유대학 운영(신규 45억)',
            '탄성소재연구소 개소·운영(신규 8억), 중입자가속기 마무리(2억, \'27년 말 개소)',
            '지역성장 인재양성체계(1,440억), 부산청년미래인재학교(신규 15억)'
          ]
        },
        {
          title: '청년이 모여드는 미래도시',
          budget: '1,089억 원 (+447억)',
          bullets: [
            '중소기업 청년 근속장려금(35억), 부산청년 첫경력 보장사업(공공 84억+민간 177억)',
            '청년 월세플러스 지원(신규 25억, 월 20만 원), 임차보증금 대출이자 지원 확대(25억)',
            '청년 자산형성 지원(187억, 신규 7천 명), 청년 자기 탐색 보장제(신규 2억)'
          ]
        }
      ]
    },
    {
      id: 'p3',
      short: '③ 균형성장도시',
      title: '3. 어디나 살기좋은 균형성장도시',
      budget: '1조 7,519억 원',
      delta: '+12.8% (전년 1조 5,534억 원)',
      tasks: [
        {
          title: '미래지향적 도시공간 혁신',
          budget: '3,906억 원 (+146억)',
          bullets: [
            '중앙대로 확장공사 마무리(558억), 엄궁대교(530억), 승학터널(286억)',
            '수정산터널 민자 재정지원(186억, \'27.4. 통행료 무료화)',
            '2040년 부산도시기본계획 변경(신규 5억), 도시재생사업 12곳 노후 주거지 정비'
          ]
        },
        {
          title: '현장중심 스마트 안전도시',
          budget: '2,009억 원 (+437억)',
          bullets: [
            '공장·창고 화재안전 실태조사(신규 24억, 9,083동)',
            '특수구급차 21대(38억)·소방차량 16대(55억) 교체 및 소방정 건조',
            '자연재해위험지 16곳·풍수해 생활권 3곳·붕괴위험지 3곳 정비'
          ]
        },
        {
          title: '저탄소 그린·파크시티 조성',
          budget: '4,570억 원 (+1,001억)',
          bullets: [
            '시민 기후보험 가입 지원(신규 8억, 진단비 10만 원·사망위로금 300만 원 등)',
            '전기자동차 구매지원(903억, 9,400대), 사상숲체험 교육관(33억)',
            '동천본류 비점오염 저감(133억), 동물원 시설 개선(신규 30억), 어린이대공원 노후관로 정비'
          ]
        },
        {
          title: '지속가능한 시민교통 체계 구축',
          budget: '7,034억 원 (+401억)',
          bullets: [
            '동백패스(200억)와 K-패스(555억)를 2027년 5월부터 \'부산형 대중교통 통합패스\'로 일원화',
            '도시철도 양산선 개통(\'27.1.) 및 2호선 연결구간 운영(신규 38억)',
            '교통안전시설·노면표시 정비(33억)'
          ]
        }
      ]
    },
    {
      id: 'p4',
      short: '④ 시민행복도시',
      title: '4. 모두가 건강한 시민행복도시',
      budget: '9조 540억 원',
      delta: '+11.9% (전년 8조 946억 원)',
      tasks: [
        {
          title: '두터운 복지로 함께하는 상생도시',
          budget: '4조 3,438억 원 (+5,928억)',
          bullets: [
            '부산형 통합돌봄 확대(160억, 2만 명), 우선드림긴급복지 생계비 30만 원 선지급 신설',
            '장애인연금 확대(1,212억), 발달장애인 배상책임보험 지원(신규 7억)',
            '전세피해 임차인 월세 지원 연장(16억, 2년→3년)'
          ]
        },
        {
          title: '활기찬 내일을 여는 행복도시',
          budget: '3조 332억 원 (+2,317억)',
          bullets: [
            '기초연금 확대(2조 3,931억, 34만 9천→38만 원)',
            '노인요양시설 종사자 복지수당 확대(29억), 50+복합지원센터(신규 19억), 시니어 커리어링크(신규 4억)',
            '보훈명예수당 인상(45억, 월 5만→6만 원)'
          ]
        },
        {
          title: '따뜻한 가정을 지키는 돌봄도시',
          budget: '1조 3,847억 원 (+1,053억)',
          bullets: [
            '혼인지원금(신규 118억, 가구당 100만 원), 아이맞이지원금(신규 330억, 최대 1,500만 원)',
            '아동기본수당 신설(133억, 월 20만 원 + 가정보육 30만 원 추가), 아동수당 확대(만 10세 미만)',
            '어린이집 교사 대 아동비율 개선(신규 341억), 공공생리대 지원(신규 22억)'
          ]
        },
        {
          title: '건강한 삶을 지키는 안심도시',
          budget: '2,923억 원 (+296억)',
          bullets: [
            '산모신생아 건강관리 지원 확대(171억, 7,500→11,000명)',
            '해돋이 어린이병원 운영(신규 4억), 24시간 소아응급진료기관 확대(1→2곳), 부산 어린이병원 착공(100억)',
            '응급환자 순차진료제 확대(13억), 계약형 지역필수의사제 지원(신규 13억, 전문의 26명)'
          ]
        }
      ]
    }
  ];

  // 1. Render Revenue Bars
  const revList = document.getElementById('revenueList');
  const revSortBtn = document.getElementById('revSortBtn');
  let revSortDesc = true;

  function renderRevenue() {
    const data = [...REVENUE_DATA].sort((a, b) => revSortDesc ? b.y2027 - a.y2027 : a.y2027 - b.y2027);
    revList.innerHTML = data.map((d, idx) => `
      <div class="rev-row">
        <div>
          <div class="rev-name">${d.name}</div>
          <div class="rev-sub">${d.group} · ${d.rate}</div>
        </div>
        <div class="rev-bar-track" title="${d.name}: ${d.y2027.toLocaleString()}억 원 (${d.share}%)">
          <div class="rev-bar-fill ${idx % 2 === 1 ? 'soft' : ''}" style="width: ${Math.max(6, d.share * 2.2)}%"></div>
        </div>
        <div class="rev-num">${d.y2027.toLocaleString()}억 (${d.share}%)</div>
      </div>
    `).join('');
  }
  renderRevenue();

  revSortBtn.addEventListener('click', () => {
    revSortDesc = !revSortDesc;
    revSortBtn.textContent = revSortDesc ? '비중 높은 순 ↓' : '비중 낮은 순 ↑';
    renderRevenue();
  });

  // 2. Video Player Controls
  const video = document.getElementById('presentationVideo');
  const speedBtns = document.querySelectorAll('.speed-btn');
  speedBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const rate = parseFloat(btn.dataset.rate);
      video.playbackRate = rate;
      speedBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });

  // 3. 4 Pillars Tabs
  const pillarTabsEl = document.getElementById('pillarTabs');
  const pillarContentEl = document.getElementById('pillarContent');
  let activePillarId = 'p1';

  function renderPillars() {
    pillarTabsEl.innerHTML = PILLARS_DATA.map(p => `
      <button class="pillar-tab ${p.id === activePillarId ? 'active' : ''}" data-id="${p.id}" type="button">
        <span class="pillar-tab-title">${p.short}</span>
        <span class="pillar-tab-meta">${p.budget}</span>
      </button>
    `).join('');

    pillarTabsEl.querySelectorAll('.pillar-tab').forEach(btn => {
      btn.addEventListener('click', () => {
        activePillarId = btn.dataset.id;
        renderPillars();
      });
    });

    const cur = PILLARS_DATA.find(p => p.id === activePillarId);
    pillarContentEl.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
        <div>
          <h3 style="margin:0; font-size:22px; font-weight:800;">${cur.title}</h3>
          <div style="margin-top:4px; font-size:14px; font-weight:700; color:var(--ink-secondary);">
            2027년 예산 ${cur.budget} · ${cur.delta}
          </div>
        </div>
        <span class="blush-badge">4대 중점추진과제</span>
      </div>
      <div class="pillar-tasks-grid">
        ${cur.tasks.map(t => `
          <div class="task-box">
            <div class="task-box-head">
              <h4 class="task-box-title">${t.title}</h4>
              <span class="task-box-budget">${t.budget}</span>
            </div>
            <ul>
              ${t.bullets.map(b => `<li>${b}</li>`).join('')}
            </ul>
          </div>
        `).join('')}
      </div>
    `;
  }
  renderPillars();

  // 4. Policy Explorer (122 items)
  const items = Array.isArray(window.POLICY_ITEMS) ? window.POLICY_ITEMS : [];
  const searchInput = document.getElementById('policySearch');
  const fieldSelect = document.getElementById('fieldFilter');
  const typeSelect = document.getElementById('typeFilter');
  const countEl = document.getElementById('policyCount');
  const gridEl = document.getElementById('policyGrid');
  const showAllBtn = document.getElementById('showAllBtn');
  let showAll = false;

  const uniqueFields = [...new Set(items.map(i => i.field))];
  uniqueFields.forEach(f => {
    const opt = document.createElement('option');
    opt.value = f;
    opt.textContent = f;
    fieldSelect.appendChild(opt);
  });

  function formatDiff(diff) {
    if (diff > 0) return '+' + diff.toLocaleString() + '억';
    if (diff < 0) return diff.toLocaleString() + '억';
    return '0억';
  }

  function renderPolicies() {
    const q = searchInput.value.trim().toLowerCase();
    const f = fieldSelect.value;
    const t = typeSelect.value;

    const filtered = items.filter(it => {
      if (f !== 'ALL' && it.field !== f) return false;
      if (t !== 'ALL' && it.type !== t) return false;
      if (q) {
        const hay = `${it.name} ${it.detail} ${it.task} ${it.field}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    countEl.textContent = `총 ${filtered.length}건`;
    const limit = (showAll || q || f !== 'ALL' || t !== 'ALL') ? filtered.length : 12;
    const visible = filtered.slice(0, limit);

    if (visible.length === 0) {
      gridEl.innerHTML = `<div style="grid-column:1/-1; text-align:center; padding:32px; color:var(--ink-secondary); font-weight:700;">조건에 맞는 세부사업이 없습니다.</div>`;
    } else {
      gridEl.innerHTML = visible.map(it => `
        <article class="policy-item" data-no="${it.no}" tabindex="0">
          <div class="policy-item-top">
            <span class="pill-tag ${it.type === '신규' ? 'coral' : ''}">${it.type}</span>
            <span style="font-size:12px; font-weight:700; color:var(--ink-secondary);">#${it.no} · ${it.source}</span>
          </div>
          <h4 class="policy-item-name">${it.name}</h4>
          <p class="policy-item-detail">${it.detail}</p>
          <div class="policy-item-nums">
            <span>'26년 ${it.y2026.toLocaleString()}억</span>
            <span>→</span>
            <span>'27년 ${it.y2027.toLocaleString()}억</span>
            <span style="margin-left:auto; color:var(--ink-secondary);">${formatDiff(it.diff)} (${it.rate})</span>
          </div>
        </article>
      `).join('');
    }

    showAllBtn.style.display = (filtered.length > limit) ? 'inline-flex' : 'none';
    showAllBtn.textContent = `나머지 ${filtered.length - limit}건 모두 보기`;

    gridEl.querySelectorAll('.policy-item').forEach(card => {
      const openHandler = () => openModal(parseInt(card.dataset.no, 10));
      card.addEventListener('click', openHandler);
      card.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openHandler();
        }
      });
    });
  }

  searchInput.addEventListener('input', renderPolicies);
  fieldSelect.addEventListener('change', renderPolicies);
  typeSelect.addEventListener('change', renderPolicies);
  showAllBtn.addEventListener('click', () => {
    showAll = true;
    renderPolicies();
  });
  renderPolicies();

  // 5. Modal
  const modal = document.getElementById('policyModal');
  const modalTitle = document.getElementById('modalTitle');
  const modalBadge = document.getElementById('modalBadge');
  const modalBody = document.getElementById('modalBody');
  const modalClose = document.getElementById('modalClose');

  function openModal(no) {
    const it = items.find(x => x.no === no);
    if (!it) return;
    modalTitle.textContent = it.name;
    modalBadge.textContent = `#${it.no} · ${it.type}`;
    modalBody.innerHTML = `
      <table class="modal-table">
        <tr><th>투자중점</th><td>${it.field}</td></tr>
        <tr><th>중점추진과제</th><td>${it.task}</td></tr>
        <tr><th>세부내용</th><td>${it.detail}</td></tr>
        <tr><th>2026년 당초</th><td>${it.y2026.toLocaleString()}억 원</td></tr>
        <tr><th>2027년 변경</th><td><strong>${it.y2027.toLocaleString()}억 원</strong></td></tr>
        <tr><th>증감</th><td>${formatDiff(it.diff)} (${it.rate})</td></tr>
        <tr><th>출처</th><td>${it.source}</td></tr>
      </table>
    `;
    modal.classList.add('open');
  }

  modalClose.addEventListener('click', () => modal.classList.remove('open'));
  modal.addEventListener('click', e => {
    if (e.target === modal) modal.classList.remove('open');
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') modal.classList.remove('open');
  });

  // 6. PDF Embed Toggle
  const togglePdfBtn = document.getElementById('togglePdfBtn');
  const pdfWrap = document.getElementById('pdfEmbedWrap');
  togglePdfBtn.addEventListener('click', () => {
    const isHidden = pdfWrap.style.display === 'none';
    pdfWrap.style.display = isHidden ? 'block' : 'none';
    togglePdfBtn.textContent = isHidden ? '미리보기 닫기' : '웹에서 PDF 미리보기';
  });
})();
