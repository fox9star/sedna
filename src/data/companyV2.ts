/**
 * `src/old` 공식 자료 기반 v2(index2.html) 확장 데이터
 * ---------------------------------------------------------------------------
 * 출처:
 * - logo_sedna2026(2).pptx (2026 신규 로고: Red / Navy / Olive Green 3분할 육각형)
 * - 기업소개 자료 231010세드나.pdf (공식 8P 브로슈어, 2023.10)
 * - 기업소개(세드나)2023-5.ppt (기업소개 발표자료, 2023.05)
 *
 * 보안·정확성 원칙:
 * - 본사 주소 및 공식 이메일은 최신 홈페이지 기준(`테크노9로 35 무선통신융합지원센터 209호`, `jahn@sedna-lab.com`) 유지
 * - 미확정 플레이스홀더(`OOO: ETRI 원장`), 내부 매출 추정치(2022~2028), 개인 주주명·개인 메일은 제외
 */

export const V2_BRAND = {
  slogan: "Think Unknown, and Unveil",
  motto: "Serve the Data, Network and AI",
  vision: "생명이 자유를 누리는 안전공간 창조",
  visionSub: "AIoT 플랫폼 기반 재난예측 및 환경·에너지 스마트 안전관리 혁신기업",
  mission: "개인의 자유로운 삶과 사회안전을 돕는 기업 ㈜세드나",
  missionDetail: "누구나 안전하고 자기답게 살아가는 자유로운 세상의 꿈을 실현한다.",
  triad: [
    {
      key: "data",
      label: "Data",
      color: "#E61919",
      colorClass: "text-[#E61919] dark:text-[#FF453A]",
      bgClass: "bg-[#E61919]/8 border-[#E61919]/25 dark:bg-[#E61919]/15 dark:border-[#FF453A]/30",
      subtitle: "IoT Sensor Device & Edge Node",
      desc: "화재·가스·전력·충돌·활동·환경 감지 복합 센서 모듈과 초저전력 엣지 디바이스를 설계·제작합니다.",
    },
    {
      key: "network",
      label: "Network",
      color: "#1F4E79",
      colorClass: "text-[#1F4E79] dark:text-sky-300",
      bgClass: "bg-[#1F4E79]/8 border-[#1F4E79]/25 dark:bg-sky-500/15 dark:border-sky-400/30",
      subtitle: "IoT Massive Connectivity & Cloud Big Data",
      desc: "447MHz/920MHz LPWA, BLE/ZigBee/WiFi/LTE 및 oneM2M 표준 MQTT 기반 클라우드 빅데이터 플랫폼을 구축합니다.",
    },
    {
      key: "ai",
      label: "AI",
      color: "#548235",
      colorClass: "text-[#548235] dark:text-lime-300",
      bgClass: "bg-[#548235]/8 border-[#548235]/25 dark:bg-lime-500/15 dark:border-lime-400/30",
      subtitle: "Artificial Intelligence (DL / ML / AI)",
      desc: "멀티모달 인공지능과 디지털 트윈 분석으로 재난·산업·생활 위험을 사전에 예측하고 자율 대응을 지원합니다.",
    },
  ],
  highlights: [
    { value: "38년+", label: "대표이사 ETRI 연구경력", detail: "TDX·CDMA·WCDMA·WiBro·IoT" },
    { value: "6건", label: "주요 R&D·기술용역", detail: "2018–2023 수행과제" },
    { value: "7건", label: "특허·SW 저작권", detail: "출원 3 · 보유 2 · 저작권 2" },
    { value: "4대 포상", label: "대표이사 주요 공적", detail: "철탑산업훈장·대통령표창 외" },
  ],
} as const;

export const V2_OVERVIEW = {
  purposes: [
    "누구나 안전하고 자기답게 살아가는 자유로운 세상의 꿈을 실현한다.",
    "센서, IoT 네트워크, 빅데이터, 인공지능 플랫폼으로 서로를 연결하여 안전한 세상을 이룬다.",
    "ICT 기술을 융합하여 사회 및 산업의 지능화, 지속가능한 양질의 일자리 창출을 통한 사회기여.",
  ],
  pillars: [
    {
      title: "경영방침",
      accent: "#1F4E79",
      items: ["자율 (自律)", "신뢰 (信賴)", "가치 (價値)"],
    },
    {
      title: "핵심가치",
      accent: "#E61919",
      items: ["간절함 (懇切)", "호기심 (好奇心)", "창의성 (創意性)", "혁신 (革新)"],
    },
    {
      title: "핵심역량",
      accent: "#548235",
      items: ["IoT 네트워크 솔루션", "AIoT 기술 융합", "소프트웨어 및 인공지능"],
    },
  ],
  maxims: [
    "지금의 과정(過程)이 내일을 창조(創造)한다.",
    "우리는 고난(苦難) 너머 희망(希望)에 도달할 때까지 의지(意志)를 지속한다.",
    "오늘 상상(想像)과 사유(思惟), 의지(意志)가 나 다움을 만든다.",
  ],
  philosophyTable: [
    {
      key: "사유 (思惟)",
      desc: "결핍을 극복할 생각을 짓고(思惟),",
      essence: "솟음과 피움",
    },
    {
      key: "창조 (創造)",
      desc: "사유(思惟)를 나눔(交流)으로 빚어(協力),",
      essence: "나눔과 빚음",
    },
    {
      key: "자유 (自由)",
      desc: "비움으로 새로운 가치(價値)를 시작한다.",
      essence: "비움과 자유",
    },
  ],
  cycle: [
    { step: "Identity", ko: "결핍", color: "#548235" },
    { step: "Open", ko: "사유", color: "#E61919" },
    { step: "Network", ko: "교류", color: "#1F4E79" },
    { step: "Creation", ko: "협력", color: "#334155" },
    { step: "Free", ko: "자유", color: "#0f172a" },
  ],
  businessFields: "소프트웨어, 인공지능, IoT, 통신·전자 기기·시스템",
} as const;

export const V2_CEO = {
  name: "안지환",
  title: "대표이사 (CEO) · 전 ETRI 이동통신연구부장",
  summary:
    "1982년부터 2020년까지 38년간 한국전자통신연구원(ETRI)에서 대한민국 이동통신 핵심 국책사업(TDX, CDMA, WCDMA, WiBro, IoT 네트워크)을 이끌었으며, 2020년 4월부터 ㈜세드나를 경영하고 있습니다.",
  career: [
    { org: "충남대학교", period: "1975.03 – 1979.02", detail: "공과대학교 전자공학과 (공학학사)" },
    { org: "서울대학교", period: "1979.03 – 1981.02", detail: "공과대학교 전자공학과 (공학석사)" },
    { org: "ETRI", period: "1982.07 – 1991.12", detail: "전전자교환기 TDX 개발 — 선임연구원" },
    { org: "ETRI", period: "1992.01 – 1994.02", detail: "CDMA 이동통신 교환기 개발 — 선임연구원" },
    { org: "ETRI", period: "1994.03 – 2000.01", detail: "CDMA 이동통신 기지국 개발 — 실장 / 책임연구원" },
    { org: "ETRI", period: "2000.01 – 2002.12", detail: "WCDMA 기지국 개발 — 부장 / 책임연구원" },
    { org: "ETRI", period: "2003.01 – 2010.01", detail: "WiBro 시스템 개발 — 부장 / 책임연구원" },
    { org: "ETRI", period: "2010.01 – 2020.06", detail: "IoT 네트워크 기술 — 책임연구원" },
    { org: "한밭대학교", period: "1987.03 – 1987.08", detail: "겸임강사" },
    { org: "충남대학교", period: "2006.03 – 2008.02", detail: "겸임교수" },
    { org: "㈜세드나", period: "2020.04.23 – 현재", detail: "대표이사 (2기 대표)" },
  ],
  awards: [
    {
      date: "2008.01.15",
      title: "철탑산업훈장",
      project: "와이브로 이동통신 국제표준",
      role: "총괄 협약사업책임자 (부장)",
      tier: "훈장",
    },
    {
      date: "2005.04.22",
      title: "대통령표창",
      project: "와이브로 시스템 개발",
      role: "총괄 협약사업책임자 (부장)",
      tier: "표창",
    },
    {
      date: "1996.12.31",
      title: "정보통신부장관표창",
      project: "CDMA 이동통신 기지국 개발",
      role: "과제책임자 (실장)",
      tier: "장관표창",
    },
    {
      date: "1991.11.29",
      title: "체신부장관표창",
      project: "전전자교환기 TDX 개발",
      role: "과제책임자 (선임연구원)",
      tier: "장관표창",
    },
  ],
} as const;

export const V2_HISTORY = [
  {
    date: "2022.07.05",
    title: "전문연구사업자 신고증",
    issuer: "과학기술정보통신부장관",
    detail: "신고번호 제20223417호 · 주문연구(융합연구개발업)",
    note: "자료상 유효기간 ~2025.07.04 (갱신 여부 확인 권장)",
    badge: "인증",
  },
  {
    date: "2022.06.20",
    title: "창업기업확인서 발급",
    issuer: "중소벤처기업부장관",
    detail: "발급번호 제202206-63999-0011592호 (초기창업기간 2018.01.25–2021.01.25)",
    note: "자료상 유효기간 ~2025.01.25 (갱신 여부 확인 권장)",
    badge: "인증",
  },
  {
    date: "2022.04.12",
    title: "중소기업확인서 [소기업(소상공인)]",
    issuer: "중소벤처기업부장관",
    detail: "발급번호 0010-2022-214801",
    badge: "인증",
  },
  {
    date: "2021.07.20",
    title: "직접생산확인증명서",
    issuer: "중소기업중앙회장",
    detail: "제2021-0507-03267호 · 공학연구및기술기반서비스 (소프트웨어엔지니어링업)",
    badge: "인증",
  },
  {
    date: "2020.11.23",
    title: "기업부설 '생활안전연구소' 인정서",
    issuer: "한국산업기술진흥협회장",
    detail: "제2020116156호 (2020.07.01 설립)",
    badge: "연구소",
  },
  {
    date: "2020.04.23",
    title: "대표이사 변경 (안지환 2기 대표 취임)",
    issuer: "주식회사 세드나",
    detail: "전 ETRI 이동통신연구부장 안지환 대표이사 취임",
    badge: "연혁",
  },
  {
    date: "2018.10.01",
    title: "K-Water 협력 스타트업 선정 (제2기)",
    issuer: "한국수자원공사 사장",
    detail: "제2018-10호 (협력 스타트업 2기)",
    badge: "협력",
  },
  {
    date: "2018.01.23",
    title: "주식회사 세드나 설립",
    issuer: "대전광역시",
    detail: "공동창업: 조남빈(초대 대표), 방기홍(감사·마케팅이사), 안지환(기술이사)",
    badge: "연혁",
  },
] as const;

export const V2_ORG_DIVISIONS = [
  {
    name: "생활안전연구소",
    tag: "기업부설연구소 · 4명",
    planned: false,
    tasks: ["R&D (AI · IoT)", "IoT 네트워크", "인공지능", "재난안전"],
    members: [
      { code: "i1", role: "연구소장 (ETRI 연구경력 34년)", skill: "소프트웨어, AI, 디지털 트윈, 보안" },
      { code: "i2", role: "책임연구원 (ETRI 연구경력 35년)", skill: "하드웨어, 제품 설계" },
      { code: "i3", role: "책임연구원 (산업교수, 기능장)", skill: "회로설계, 디바이스 드라이버, 웹&앱" },
      { code: "i4", role: "부대표 (K-Water 연구경력 30년)", skill: "물관리 사업, 수자원 고도정수처리" },
    ],
  },
  {
    name: "경영기획팀",
    tag: "전략·운영 · 2명",
    planned: false,
    tasks: ["기업경영", "사업기획", "자금운용", "투자기획"],
    members: [
      { code: "mp1", role: "대표 (ETRI 연구경력 38년)", skill: "사업화 아이템 발굴, 경영전략, 중장기 기획" },
      { code: "mp2", role: "팀장", skill: "사업발굴 지원, 과제관리, 재무·인사관리" },
    ],
  },
  {
    name: "교류협력팀",
    tag: "마케팅·계약 · 2명",
    planned: false,
    tasks: ["인사 / 재무", "마케팅", "연구지원", "계약"],
    members: [
      { code: "ec1", role: "부대표 (등기이사, 전 엑스톤 대표 · 비상근)", skill: "상품화 아이템 발굴, 마케팅" },
      { code: "ec2", role: "부장 (각종 공사)", skill: "제품 시험분석, 마케팅, 계약" },
    ],
  },
  {
    name: "정보통신사업부",
    tag: "추진 영역",
    planned: true,
    tasks: ["정보통신사업", "기업보안관리", "정보통신공사", "정보통신설비"],
    members: [],
  },
] as const;

export const V2_PROJECTS = [
  {
    no: "01",
    category: "대덕특구–대전시 협력사업 / 대전TP",
    title: "IoT를 이용한 터널 스마트 화재 감지 및 경보 시스템",
    budget: "1억 1,000만 원",
    period: "2018.02 – 2018.10",
    agency: "ETRI(주관) / ㈜세드나(공동) 외 1",
  },
  {
    no: "02",
    category: "기술용역사업 / 광주과학기술원 (GIST)",
    title: "면허대역 고출력 LPWA 무선통신 시험망 개발 [80km]*",
    budget: "5,200만 원*",
    period: "2019.04 – 2019.08",
    agency: "㈜세드나 (단독)",
  },
  {
    no: "03",
    category: "연구개발과제 / 과학기술정보통신부",
    title: "초소형 센서 IoT 기반 산업현장 재난예방 및 안전 모니터링 기술 개발",
    budget: "4억 1,250만 원",
    period: "2020.04 – 2021.12",
    agency: "㈜아이넷테크(주관) / ㈜세드나(공동) 외 2",
  },
  {
    no: "04",
    category: "기술용역사업 / 한국전자통신연구원 (ETRI)",
    title: "이동형 EV 충전기 제작 및 전력수요관리 에뮬레이션 시스템 제작",
    budget: "6,300만 원",
    period: "2021.08 – 2021.12",
    agency: "㈜세드나 (단독)",
  },
  {
    no: "05",
    category: "연구개발과제 / 대전TP (스마트공장 공급기업 육성)",
    title: "IoT 기반 지능형 재난안전관리 플랫폼 개발",
    budget: "공급기업 육성 사업",
    period: "2022.07 – 2022.11",
    agency: "㈜세드나 (단독)",
  },
  {
    no: "06",
    category: "연구개발과제 / 소방청",
    title: "복합센서 기반 화재위험 예·경보 시스템 개발",
    budget: "공동연구 수행",
    period: "2021.07 – 2023.12 (2023년 참여)",
    agency: "태광물산㈜(주관) / ㈜세드나(공동)",
  },
] as const;

export const V2_IP = {
  patentsPending: [
    {
      title: "재해징후감지 및 모니터링 기술",
      number: "10-2020-0164691",
      date: "2020.11.30",
      applicant: "㈜세드나 안지환, 안재우",
      agency: "특허청",
    },
    {
      title: "화재 안전 모니터링 시스템",
      number: "10-2021-0167223",
      date: "2021.11.29",
      applicant: "㈜세드나 안지환, 안재우",
      agency: "특허청",
    },
    {
      title: "무선 비동기 통신링크의 무선접속 네트워크 구성방법",
      number: "10-2021-0173717",
      date: "2021.12.07",
      applicant: "㈜세드나 안지환, 안재우, 김경수",
      agency: "특허청",
    },
  ],
  copyrights: [
    {
      title: "무선감지기 프로그램",
      number: "제C-2022-006032호",
      date: "2022.01.19",
      agency: "한국저작권위원회",
    },
    {
      title: "무선중계기 프로그램",
      number: "제C-2022-006033호",
      date: "2022.01.19",
      agency: "한국저작권위원회",
    },
  ],
  patentsOwned: [
    {
      title: "선로전압 측정장치 및 선로전압 측정방법",
      number: "10-1696221",
      source: "2022 산업통상자원부–한국전력 기술나눔",
      agency: "특허청",
    },
    {
      title: "배전케이블 부분방전 검출 장치 및 그 방법",
      number: "10-1151991",
      source: "2022 산업통상자원부–한국전력 기술나눔",
      agency: "특허청",
    },
  ],
  equipment: [
    "연기 농도 계측 시험기 외",
    "실 화재 실험실 (5m × 6m × 3m)",
  ],
} as const;

export const V2_PARTNERS = [
  "과학기술정보통신부",
  "소방청",
  "대전광역시",
  "대전테크노파크",
  "ETRI (한국전자통신연구원)",
  "KAIST (한국과학기술원)",
  "GIST (광주과학기술원)",
  "K-Water (한국수자원공사)",
  "한국전력공사",
  "KT",
  "SK telecom",
  "삼성전자",
  "충남산학융합원",
  "태광물산㈜",
] as const;

export const V2_STRATEGIC_TRACKS = [
  {
    group: "2대 핵심기술",
    color: "#E61919",
    items: [
      {
        title: "재난·산업·생활안전 플랫폼",
        bullets: [
          "재난(화재/가스/산업/환경) 및 생활안전사고(실신/낙상) 이상 감지",
          "디지털 트윈 기반 모니터링·제어 및 요구조자 탐지·피난유도",
          "인공지능 기반 예측 기술 및 개인/공공/산업 IoT 서비스",
        ],
      },
      {
        title: "빅데이터·AI 전문연구사업",
        bullets: [
          "AIoT 센서 모듈·유무선 IoT 게이트웨이 개발",
          "웹 기반 클라우드 서버·서비스 시스템 구축 및 운영",
          "센서 신호 수집·빅데이터 구축 및 AI 기반 자율운영",
        ],
      },
    ],
  },
  {
    group: "3대 전략사업",
    color: "#1F4E79",
    items: [
      {
        title: "정보통신공사업",
        bullets: [
          "정보통신공사 설계·시공·감리",
          "정보통신 설비의 유지관리·기술관리",
          "기관 및 기업의 시스템 보안 서비스",
        ],
      },
      {
        title: "스마트 팩토리 · 팜 · 시티",
        bullets: [
          "기술 융복합 정보통신 인프라 구축",
          "스마트 방범·방재, 교통, 에너지·환경",
          "스마트 의료·복지 및 교육·사회자본 서비스 혁신",
        ],
      },
      {
        title: "스마트 에너지 그리드",
        bullets: [
          "스마트 AMI(전기·가스·수도) 및 마이크로·스마트 그리드",
          "전력 수요관리 서비스 (한전 기술나눔 특허 기반)",
          "태양광 발전 장애진단 및 ESS 안전 운전 통합관리",
        ],
      },
    ],
  },
] as const;

export const V2_TECH_CAPABILITIES = [
  {
    title: "ICT 시스템 설계 및 제작",
    accent: "#1F4E79",
    points: [
      "회로 설계 → PCB 제작, 저전력(00μA 이내) 및 에너지 하베스팅 설계",
      "디바이스 드라이버 포팅, Embedded OS, ARM/Arduino 펌웨어",
      "WiFi/BLE/LTE/LPWA(LoRa, 447MHz RF)/EIA-485 및 웹·앱 개발",
    ],
  },
  {
    title: "소프트웨어 엔지니어링",
    accent: "#548235",
    points: [
      "Linux/디바이스 드라이버, Web/APP 서버, MQTT Broker, Android 앱",
      "oneM2M 표준 기반 MQTT 프로토콜, 실시간 DBMS",
      "V-모델 개발 프로세스 및 단계별 검증(SRR/SFR/PDR/CDR/TRR/SVR/FCA/PCA)",
    ],
  },
  {
    title: "무선통신 전파신호 DMT",
    accent: "#E61919",
    points: [
      "무선 전파 시험 계측(RSSI Test & Measurement)",
      "무선 파라미터 데이터 파싱(계층 데이터 Token 분해 및 Parse Tree)",
      "각종 통신 프로토콜 개발 및 사용자 인터페이스 연동",
    ],
  },
  {
    title: "스마트 팩토리 · 팜 · 시티",
    accent: "#334155",
    points: [
      "IoT·CPS 및 MES/WMS/PLM/SCM/ERP 제조 인프라 연동",
      "스마트 팜(시설 농장·노지 농장·어장) 데이터 기반 영농",
      "스마트 시티 안전·교통·에너지·환경 통합 관제",
    ],
  },
] as const;

export const V2_ROADMAP = [
  {
    period: "2023.12",
    platform: "무선 재난(화재) 탐지 시스템 솔루션",
    dataAi: "재난·산업·생활·환경 안전 빅데이터 기반 구축",
  },
  {
    period: "2024.06",
    platform: "공장·홈 산업·생활 안전 솔루션",
    dataAi: "클라우드 IoT 빅데이터 통합 파이프라인",
  },
  {
    period: "2024.12",
    platform: "환경(수질: 오존) 안전 솔루션",
    dataAi: "멀티모달 AI 위험 예측 모델 고도화",
  },
  {
    period: "2025.12",
    platform: "통합 안전관리 디지털 트윈 솔루션",
    dataAi: "재난·산업·생활 안전 멀티모달 인공지능 상용화",
  },
] as const;
