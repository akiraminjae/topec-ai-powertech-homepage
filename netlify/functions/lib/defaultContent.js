// Single source of truth for the site's editable ("CMS") content.
// This is the seed/fallback content shown until an admin saves changes,
// and also defines the shape that content-save.js validates against.
//
// Scope note: fast-changing marketing copy and card lists are editable here.
// The 설립배경 timeline, 성장로드맵 timeline, and 3개년 매출 표 on business.html
// are strategic-plan figures that don't change casually, so they are kept as
// plain static HTML (not wired to the CMS) to keep the admin panel focused.

module.exports = {
  site: {
    ceoName: "강대선",
    email: "minjae.kim@topec.co.kr",
    phone: "대표 전화번호는 확정 후 안내드릴 예정입니다.",
    addressLine1: "서울특별시 강남구 삼성로95길 6",
    addressLine2: "토펙삼성빌딩 (삼성동)",
  },

  home: {
    heroBadge: "2026년 7월 설립 · AI × ESS 전문기업",
    heroTitleLine1: "안전한 ESS, 똑똑한 AI로",
    heroTitleEm: "완성하는 탄소중립",
    heroLead:
      "TOPEC AI POWERTECH는 설계·감리·유지관리를 하나로 묶은 AI 기반 ESS(에너지저장장치) 토탈케어 솔루션으로, 안전하고 효율적인 에너지 인프라를 만듭니다.",
    stats: [
      { value: "618", suffix: "GWh", decimals: "0", label: "2035년 글로벌 ESS 시장 전망" },
      { value: "10.6", suffix: "%", decimals: "1", label: "글로벌 ESS 시장 연평균 성장률" },
      { value: "2", suffix: "건", decimals: "0", label: "AI ESS 관련 출원 특허" },
      { value: "3", suffix: "종", decimals: "0", label: "AI ESS 토탈케어 비즈니스 모델" },
    ],
    aboutBody:
      "주식회사 토펙에이아이파워텍(Topec AI Powertech Co., Ltd.)은 2026년 7월, 공공·업무시설 설계 및 감리 전문기업 토펙엔지니어링 건축사사무소, 토펙 건축사사무소와 건물관리 계열사 TOPEC FM solutions의 역량을 바탕으로 설립된 AI·ESS 전문기업입니다. 건축, 시설관리, 소프트웨어 전문 인력이 결합해 '설계–감리–유지관리'를 하나로 잇는 ESS 토탈케어 서비스를 제공합니다.",
    aboutBullets: [
      "AI 기반 온습도 패턴 분석 및 이상징후 탐지 특허기술 2건 출원",
      "모기업의 공공·업무시설 설계·감리 레퍼런스 기반 신뢰성 확보",
      "건물관리·ESG·IoT 시설관리 계열사 협업 체계로 운영단계까지 원스톱 대응",
    ],
    whyTitle: "ESS 시장은 커지지만, 안전은 아직 준비되지 않았습니다",
    whyDesc:
      "최근 5년 6개월간 국내 ESS 화재는 54건. 공공기관 ESS 설치 의무 이행률은 24.2%에 그칩니다. TOPEC AI POWERTECH는 이 공백을 AI와 건축 전문성으로 메웁니다.",
    whyCards: [
      {
        icon: "🛡️",
        title: "ProAudit AI",
        desc: "BIM 연계 설계검토와 안전인증까지, AI 기반 ESS 전문 감리 서비스로 도입 단계의 리스크를 줄입니다.",
      },
      {
        icon: "📡",
        title: "Insight AI",
        desc: "실시간 원격 모니터링과 열화 예측으로 24시간 안심 운영이 가능한 구독형 ESS 관리 서비스입니다.",
      },
      {
        icon: "🌱",
        title: "CarbonSuite",
        desc: "탄소중립·RE100 대응까지 아우르는 통합 컨설팅과 탄소저감 인증 패키지를 제공합니다.",
      },
    ],
    ceoQuote: "경영·투자·기술이 만나는 지점에서,\nESS 안전의 새로운 기준을 만들겠습니다.",
    ceoDesc:
      "대표이사 강대선 — 경영학 박사, 한국벤처투자(KVIC) 본부장, 팍스넷(주)·한일오닉스(주) 대표이사를 역임한 전문 경영인으로, TOPEC AI POWERTECH의 사업 전략과 투자 유치를 총괄합니다.",
  },

  about: {
    overviewP1:
      "주식회사 토펙에이아이파워텍은 2026년 7월 설립된 AI·ESS(에너지저장장치) 전문기업입니다. 공공·업무시설 설계 및 감리 전문기업인 모기업 토펙엔지니어링 건축사사무소, 건축 설계 전문기업 토펙 건축사사무소, 건물관리·ESG 시설관리 계열사 TOPEC FM solutions과의 협업을 기반으로 '설계–감리–유지관리'를 통합한 ESS 토탈케어 서비스를 제공합니다.",
    overviewP2:
      "AI 기반 온습도 패턴 분석 및 ESS 이상징후 탐지 기술 특허 2건을 출원했으며, 신축 건물뿐 아니라 기존 건축물(구축)까지 아우르는 맞춤형 ESS 안전관리 솔루션으로 시장의 공백을 채워가고 있습니다.",
    ceo: {
      quote: "경영·투자·기술이 만나는 지점에서,\nESS 안전의 새로운 기준을 만들겠습니다.",
      bioParagraph:
        "안녕하십니까, TOPEC AI POWERTECH 대표이사 강대선입니다. 저희는 건축·에너지·IT가 융합된 ESS 토탈케어 서비스로 안전하고 효율적인 에너지 인프라를 만들어가고 있습니다. 오랜 기간 자본시장과 경영 현장에서 쌓아온 경험을 바탕으로, ESS 산업의 신뢰를 높이고 지속가능한 성장을 이끌겠습니다.",
      bullets: [
        "경영학 박사 · 홍보학 석사",
        "한국벤처투자(KVIC) 본부장 역임",
        "자산운용사 사외이사 역임",
        "이음바이오랩 투자자문 사장 역임",
        "팍스넷(주) 사장 역임",
        "한일오닉스(주) 대표이사 역임",
        "SK텔레콤 · STX그룹 홍보본부장(실장) 역임",
        "경찰청 홍보자문위원 · 서울여성가족재단 홍보자문위원",
      ],
      photo: "assets/img/ceo-kangdaeseon.jpg",
    },
    orgIntro:
      "대표이사를 중심으로 건축공학·건축시공기술·소프트웨어 개발 분야의 전문 인력이 결합된 경영진이 회사를 이끌고 있습니다. '건축–에너지–IT'가 융합된 사업의 복합적 리스크 관리와 조직 운영 최적화가 가능한 4인 체제입니다.",
    orgLead: {
      role: "대표이사 · 벤처팀장 겸임",
      name: "강대선",
      photo: "assets/img/ceo-kangdaeseon.jpg",
      bullets: [
        "경영학 박사 · 한국벤처투자(KVIC) 본부장 역임",
        "팍스넷(주)·한일오닉스(주) 대표이사 역임 — 전문 경영인",
        "SK텔레콤·STX그룹 홍보본부장 출신 — 전략·투자유치 총괄",
      ],
    },
    execBios: [
      {
        role: "기술총괄",
        name: "조호규",
        photo: "assets/img/exec-johogyu.jpg",
        bullets: [
          "제로빌딩·건축 기술개발 분야 30년 이상 경력",
          "ESS실 구조·방재 기술 자문 및 기술개발 총괄",
        ],
      },
      {
        role: "기술개발",
        name: "이우연",
        photo: "assets/img/exec-leewooyeon.jpg",
        bullets: [
          "건축시공기술사 · PMP 자격 보유",
          "국가건축정책위원회 자문위원 역임",
        ],
      },
      {
        role: "SW개발 및 홍보",
        name: "김민재",
        photo: "assets/img/exec-kimminjae.jpg",
        bullets: [
          "컴퓨터공학과 · ERP, PMIS, E-accounting, AI 소프트웨어 구축 PM 다수 경력",
          "SW개발 및 홍보 업무 20년 이상 경력",
        ],
      },
    ],
    purposeCards: [
      { tag: "ESS", desc: "에너지저장장치(ESS) 유지보수 및 운영관리업" },
      { tag: "AI", desc: "데이터 분석 및 AI 솔루션 개발업" },
      { tag: "SaaS", desc: "AI 기반 서비스형 소프트웨어(SaaS) 개발 및 제공업" },
      { tag: "에너지", desc: "수소전지, 배터리 개발 및 그린에너지 개발 사업" },
      { tag: "기술", desc: "가상현실·증강현실·인공지능·로봇 관련 사업" },
      { tag: "컨설팅", desc: "경영자문, 교육 및 컨설팅업" },
      { tag: "부동산", desc: "부동산 개발과 매매·중개·임대 서비스업" },
      { tag: "기타", desc: "위 각 호에 부대되는 사업 일체" },
    ],
    partnerCards: [
      {
        icon: "🏛️",
        title: "토펙엔지니어링 건축사사무소 (모기업)",
        desc: "공공·업무시설 기계·전기·소방·BIM 설계 및 감리 전문기업. ESS실 구조 설계, 온습도·방재 계획 수립, 그린리모델링 연계 ESS 도입 전략 수립에 협력합니다.",
      },
      {
        icon: "📐",
        title: "토펙 건축사사무소 (설계 전문 기업)",
        desc: "건축 설계 전문기업으로, ESS 설치 대상 건축물의 설계 검토 및 도면 자문을 담당하며 ESS 토탈케어 서비스의 설계 단계 완성도를 높입니다.",
      },
      {
        icon: "🏢",
        title: "TOPEC FM solutions (계열사)",
        desc: "건물관리 전문기업으로 ESG 시설관리 컨설팅(에너지·ESG 관련 사업)과 IoT 기반 시설관리 서비스(스마트빌딩·IT 기반)를 제공하며, ESS 운영단계의 시설관리 역량을 더합니다.",
      },
    ],
  },

  business: {
    marketCards: [
      { tag: "시장규모", title: "618GWh", desc: "2035년 글로벌 ESS 시장 전망 (2024년 235GWh, 연평균 10.6% 성장)" },
      { tag: "국내정책", title: "설치 의무화", desc: "2023년 8월부터 계약전력 1,000kW 이상 공공기관 기존 건축물에 5% 이상 ESS 설치 의무" },
      { tag: "이행현황", title: "24.2%", desc: "ESS 설치 의무대상 공공기관의 실제 이행률 (2024.10 기준)" },
      { tag: "안전이슈", title: "54건", desc: "최근 5년 6개월간 발생한 국내 ESS 화재 건수" },
    ],
    problemBullets: [
      "신축과 달리 구축(기존 건축물)은 ESS실 밀폐성이 불완전해 온습도 제어와 방재관리가 어렵습니다.",
      "기존 ESS 업체는 MW급 대형 프로젝트에 집중, 100~500kW급 중소형 ESS에는 관심이 낮습니다.",
      "설치업체의 감리·안전관리 역량 부족으로 건축 전문성이 새로운 차별화 요소로 부상하고 있습니다.",
      "AI 기반 EMS 도입이 지연되고 있으며, 맞춤형 ESS 솔루션 개발이 부족한 상황입니다.",
    ],
    solutionBullets: [
      "(출원)특허 기반 온습도 제어장치로 기존 건축물 ESS실의 밀폐성 문제를 비전기적 환경제어 기법으로 해결합니다.",
      "AI 기반 에너지관리시스템이 건축물의 온습도 이력을 분석해 ESS 충·방전 최적 스케줄을 자동 생성합니다.",
      "BIM 연동 설계 지원으로 공간 분석 결과를 자동 연동, 설계 검토 시간을 40% 단축합니다.",
      "이상 온습도 변동 시 실시간 알림과 원격 제어가 가능한 모니터링 체계를 제공합니다.",
    ],
    patentCards: [
      { tag: "출원번호 10-2025-0192757", title: "AI 기반 온습도 패턴 분석 및 예측을 통한 ESS 설치환경 제어 기술" },
      { tag: "출원번호 10-2025-0192756", title: "AI 기반 ESS 이상징후 탐지 및 유지보수 지원 기술" },
    ],
    bmSteps: [
      {
        stepNo: "STEP 1",
        title: "ProAudit AI",
        bmName: "AI 기반 ESS 전문 감리 & 안전인증",
        desc: "공공기관 시설관리 담당자, 기존 건축물 소유자 대상. 예비조사 → 설계검토(BIM 연계) → 설치·안전감리 → 성능시험(충방전·안전성 검증)의 전 과정을 지원합니다.",
        bullets: [
          "설계검토 단축 (BIM 연계)",
          "화재 안전성 확보",
          "ESS 설치 의무이행 지원",
          "감리 단가 업계 대비 약 20% 절감",
        ],
      },
      {
        stepNo: "STEP 2",
        title: "Insight AI",
        bmName: "AI 예측 기반 구독형 ESS 모니터링",
        desc: "화재 불안감이 큰 기관, 운영 경험이 부족한 기관 대상. 하드웨어 렌탈(배터리·PCS 일체형)과 AI 모니터링 플랫폼을 월 구독형으로 제공합니다.",
        bullets: [
          "실시간 안심 운영 (24/365)",
          "열화 예측으로 유지보수 비용 절감",
          "초기 부담을 낮춘 구독형 모델",
          "분기별 현장점검 서비스 포함",
        ],
      },
      {
        stepNo: "STEP 3",
        title: "CarbonSuite",
        bmName: "ESS 통합컨설팅 & 탄소저감 인증 패키지",
        desc: "RE100 이행 계획 수립 기업, 그린리모델링 추진 건물주 대상. 건축+ESS+ESG를 결합한 컨설팅과 탄소저감량 정량화 서비스를 제공합니다.",
        bullets: [
          "탄소중립 목표 달성 (RE100) 지원",
          "정부 보조금 및 세제 혜택 확보 지원",
          "ESG 경영 지원 및 추가 수익 창출",
          "성과 기반 수수료 모델 적용",
        ],
      },
    ],
    esgCards: [
      {
        icon: "🌍",
        title: "환경",
        desc: "기존 건축물 ESS 도입을 통한 연간 탄소배출 20% 감축 목표 설정, 폐배터리 재활용 파트너십을 통해 연간 5톤 규모 재활용 처리 체계를 구축합니다.",
      },
      {
        icon: "🤝",
        title: "사회",
        desc: "공공기관·지자체 대상 무료 안전 워크숍을 운영하고, ESS 설계·감리 분야 지역 청년 인턴십으로 지역 일자리 창출에 기여합니다.",
      },
      {
        icon: "🏛️",
        title: "지배구조",
        desc: "윤리경영 매뉴얼 수립과 전 직원 연 1회 컴플라이언스 교육을 의무화하고, 이사회 내 ESG 위원회 구성으로 투명한 의사결정을 강화합니다.",
      },
    ],
  },
};
