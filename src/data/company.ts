import type { LocalizedText, TimelineEvent } from "./types";

/**
 * ㈜세드나(SEDNA) 기업 마스터 데이터
 * ---------------------------------------------------------------------------
 * 2022~2026년 신규 연혁, 직원 수 변경, 인증/특허, 정보통신공사업 등록 등은
 * 이 파일만 수정하면 국문·영문 전 페이지와 SEO JSON-LD에 자동 반영됩니다.
 */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
  "https://sedna-lab.com";

export const COMPANY = {
  legalName: {
    ko: "주식회사 세드나",
    en: "SEDNA Co., Ltd.",
  } satisfies LocalizedText,
  shortName: {
    ko: "㈜세드나",
    en: "SEDNA",
  } satisfies LocalizedText,
  brandWordmark: "Sedna",
  motto: {
    ko: "Serve the Data, Network and AI",
    en: "Serve the Data, Network and AI",
  } satisfies LocalizedText,
  tagline: {
    ko: "IoT·무선통신·AI 기반 안전 및 지능형 인프라 전문 기업",
    en: "IoT, Wireless Network & AI Solutions for a Safer, Connected World",
  } satisfies LocalizedText,
  mission: {
    ko: "세상의 안전과 자유로운 삶을 돕는 기업: ㈜세드나",
    en: "Helping build a safer and freer world through ICT",
  } satisfies LocalizedText,
  vision: {
    ko: "ICT 기술로 누구나 자기 답게 살아가는 자유로운 세상을 만든다.",
    en: "We build a freer world where everyone can live authentically through ICT innovation.",
  } satisfies LocalizedText,
  philosophy: [
    {
      ko: "지금의 과정이 내일을 창조한다.",
      en: "Today's process creates tomorrow.",
    },
    {
      ko: "우리는 고난(苦難) 너머 희망(希望)에 도달할 때까지 의지(意志)를 지속한다.",
      en: "We sustain our resolve beyond hardship until we reach hope.",
    },
    {
      ko: "오늘 상상과 의지로, 나 다움을 만든다.",
      en: "Through today's imagination and determination, we shape who we are.",
    },
  ] satisfies LocalizedText[],
  coreValues: [
    {
      key: "creation",
      title: { ko: "창조", en: "Creation" },
      hanja: "創造",
      principle: {
        ko: "상상을 짓고, 의지로 빚으며",
        en: "Building with imagination, shaping with resolve",
      },
      essence: { ko: "지음과 빚음", en: "Self-driven Craft" },
      essenceHanja: "自意",
    },
    {
      key: "value",
      title: { ko: "가치", en: "Value" },
      hanja: "價值",
      principle: {
        ko: "경험을 나누어, 가치로 맺어",
        en: "Sharing experience, turning it into shared value",
      },
      essence: { ko: "나눔과 맺음", en: "Collaboration" },
      essenceHanja: "協同",
    },
    {
      key: "openness",
      title: { ko: "공유", en: "Openness" },
      hanja: "空宥",
      principle: {
        ko: "사유(思惟)도 비워, 흐름(다름)에 이른다.",
        en: "Emptying preconceptions to embrace new perspectives",
      },
      essence: { ko: "비움과 자유", en: "Freedom & Flow" },
      essenceHanja: "自由",
    },
  ],
  ceo: {
    name: { ko: "안지환", en: "Jihwan Ahn" },
    title: { ko: "대표이사 (CEO)", en: "Chief Executive Officer" },
    founders: {
      ko: "조남빈, 방기홍, 안지환",
      en: "Nambin Cho, Kihong Bang, Jihwan Ahn",
    },
  },
  founded: "2018-01-23",
  foundedDisplay: {
    ko: "2018년 1월 23일",
    en: "January 23, 2018",
  } satisfies LocalizedText,
  /** 최신 인원 수 변경 시 이 값만 업데이트하세요 (현행 공개 홈페이지 기준 5명) */
  employees: {
    ko: "5명",
    en: "5 members",
  } satisfies LocalizedText,
  businessRegNo: "562-86-00856",
  researchCenter: {
    ko: "기업부설 생활안전연구소 (2020.07.01 설립, 2020.11.16 인정)",
    en: "Affiliated Living Safety Research Institute (Est. Jul 1, 2020; Certified Nov 16, 2020)",
  } satisfies LocalizedText,
  contact: {
    postalCode: "34027",
    address: {
      ko: "(34027) 대전광역시 유성구 테크노9로 35, 무선통신융합지원센터 209호",
      en: "Room 209, Wireless Communication Convergence Support Center, 35 Techno 9-ro, Yuseong-gu, Daejeon 34027, Republic of Korea",
    } satisfies LocalizedText,
    addressShort: {
      ko: "대전시 유성구 테크노9로 35 무선통신융합지원센터 209호",
      en: "35 Techno 9-ro, Rm 209, Yuseong-gu, Daejeon",
    } satisfies LocalizedText,
    mapQuery: "대전광역시 유성구 테크노9로 35 무선통신융합지원센터",
    phone: "042-825-2855",
    phoneIntl: "+82-42-825-2855",
    mobile: "010-5180-2855",
    mobileIntl: "+82-10-5180-2855",
    email: "jahn@sedna-lab.com",
    /** 좌표(대덕테크노밸리 무선통신융합지원센터 인근) */
    naverMapUrl:
      "https://map.naver.com/p/search/" +
      encodeURIComponent("대전광역시 유성구 테크노9로 35 무선통신융합지원센터"),
    kakaoMapUrl:
      "https://map.kakao.com/link/search/" +
      encodeURIComponent("대전광역시 유성구 테크노9로 35 무선통신융합지원센터"),
    googleMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=" +
      encodeURIComponent(
        "대전광역시 유성구 테크노9로 35 무선통신융합지원센터 209호 주식회사 세드나"
      ),
    googleMapsEmbedUrl:
      "https://maps.google.com/maps?q=" +
      encodeURIComponent(
        "대전광역시 유성구 테크노9로 35 무선통신융합지원센터"
      ) +
      "&t=m&z=15&output=embed&iwloc=near",
  },
  triad: [
    {
      key: "data",
      title: "Data",
      subtitle: {
        ko: "Sensor & Edge Computing",
        en: "Sensor & Edge Computing",
      },
      description: {
        ko: "현장 복합 센서(온·습도, 연기, 가스, GPS, 가속도 등)와 경량 엣지 디바이스로 정밀한 실시간 데이터를 수집·전처리합니다.",
        en: "Captures and preprocesses real-time telemetry from multi-modal field sensors and lightweight edge devices.",
      },
    },
    {
      key: "network",
      title: "Network",
      subtitle: {
        ko: "Cloud Network Platform",
        en: "Cloud Network Platform",
      },
      description: {
        ko: "RF(447MHz), LoRa(900MHz), Wi-SUN, LPWA, IP/MQTT/OneM2M 기반의 고신뢰 유무선·클라우드 네트워크 플랫폼을 구축합니다.",
        en: "Delivers resilient wireless and cloud connectivity over 447MHz RF, LoRa, Wi-SUN, LPWA, MQTT, and OneM2M.",
      },
    },
    {
      key: "ai",
      title: "AI",
      subtitle: {
        ko: "Artificial Intelligence (DL/ML/AI)",
        en: "Artificial Intelligence (DL/ML/AI)",
      },
      description: {
        ko: "딥러닝·머신러닝 기반 위험 징후 예측과 클라우드·엣지 협업 분석으로 선제적 의사결정 및 자동 대응 체계를 구현합니다.",
        en: "Powers predictive hazard detection and automated decision-making across cloud and edge AI pipelines.",
      },
    },
  ],
  orgChart: {
    ceo: { ko: "대표이사 (CEO)", en: "CEO" },
    committee: { ko: "운영위원회", en: "Steering Committee" },
    divisions: [
      {
        name: { ko: "생활안전연구소", en: "Living Safety Research Institute" },
        tag: { ko: "기업부설연구소", en: "Affiliated R&D Center" },
        planned: false,
      },
      {
        name: { ko: "경영기획팀", en: "Management Planning Team" },
        tag: { ko: "전략·운영", en: "Strategy & Ops" },
        planned: false,
      },
      {
        name: { ko: "교류협력팀", en: "Partnership & Cooperation Team" },
        tag: { ko: "산학연·글로벌", en: "Partnerships" },
        planned: false,
      },
      {
        name: { ko: "정보통신사업부", en: "ICT Engineering Division" },
        tag: { ko: "추진·확대 영역", en: "Expansion Unit" },
        planned: true,
      },
    ],
  },
  privacyLastUpdated: "2026-12-30",
} as const;

/**
 * 연혁 및 주요 R&D 수행과제
 * - 기존 사이트 공개 연혁 이미지(`세드나연혁-1`) 기준 데이터
 * - 신규 수행과제·인증·수상 내역은 배열 상단에 추가하세요.
 */
export const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    date: "2021",
    year: "2021",
    category: "milestone",
    title: {
      ko: "정보통신공사업 추진 준비 및 Data·Network·AI 솔루션 고도화",
      en: "ICT Construction Business Preparation & Data·Network·AI Engine",
    },
    description: {
      ko: "4차 산업혁명 대응 통합 Data·Network·AI 솔루션 엔진 개발 및 정보통신공사업 사업 추진 준비.",
      en: "Advanced SEDNA's integrated Data, Network, and AI solution engine and initiated ICT construction licensing preparations.",
    },
  },
  {
    date: "2020.07",
    year: "2020",
    category: "company",
    title: {
      ko: "기업부설 '생활안전연구소' 설립 및 인정",
      en: "Affiliated 'Living Safety Research Institute' Established",
    },
    description: {
      ko: "2020년 7월 1일 기업부설 '생활안전연구소'를 설립하고, 2020년 11월 16일 공식 인정서를 취득했습니다.",
      en: "Founded the corporate R&D center on July 1, 2020, and received official recognition on November 16, 2020.",
    },
  },
  {
    date: "2020.04",
    year: "2020",
    category: "rnd",
    title: {
      ko: "초소형 센서 IoT 기반 산업현장 재난 예방 및 안전 모니터링 기술개발",
      en: "Micro-Sensor IoT Industrial Disaster Prevention & Safety Monitoring R&D",
    },
    description: {
      ko: "과학기술정보통신부 주관 국가 R&D 사업으로 화재·가스누출·이상전류 위험 징후를 사전에 감지·예방하는 복합 센서·RF/LoRa·AI 모니터링 기술을 개발했습니다.",
      en: "Developed multi-sensor, 447MHz RF/LoRa, and AI-based early warning systems for fire, gas leaks, and electrical anomalies.",
    },
    organization: {
      ko: "과학기술정보통신부",
      en: "Ministry of Science and ICT (MSIT)",
    },
    budget: {
      ko: "4억 1,250만 원 (412,500천 원)",
      en: "KRW 412.5M",
    },
    period: "2020.04 ~ 2021.12",
  },
  {
    date: "2020.04",
    year: "2020",
    category: "company",
    title: {
      ko: "대표이사 변경 (안지환 대표 취임)",
      en: "CEO Transition (Jihwan Ahn)",
    },
    description: {
      ko: "2020년 4월 23일 안지환 대표이사 취임.",
      en: "Jihwan Ahn assumed leadership as Chief Executive Officer on April 23, 2020.",
    },
  },
  {
    date: "2019.04",
    year: "2019",
    category: "rnd",
    title: {
      ko: "면허대역 고출력 LPWA 무선통신 시험망 개발 용역 (100km 통신)",
      en: "Licensed-Band High-Power LPWA Wireless Testbed (100km Range)",
    },
    description: {
      ko: "장거리(100km) 무선 통신이 가능한 면허대역 고출력 LPWA 시험망 설계 및 개발 용역을 수행했습니다.",
      en: "Engineered a long-range (100km) licensed-band high-power LPWA wireless communication testbed network.",
    },
    organization: {
      ko: "광주과학기술원 (GIST)",
      en: "Gwangju Institute of Science and Technology (GIST)",
    },
    budget: {
      ko: "4,730만 원 (47,300천 원)",
      en: "KRW 47.3M",
    },
    period: "2019.04 ~ 2019.08",
  },
  {
    date: "2018.05",
    year: "2018",
    category: "partnership",
    title: {
      ko: "K-Water 협력 스타트업 선정",
      en: "Selected as K-Water Partner Startup",
    },
    description: {
      ko: "2018년 5월 25일부터 2020년 5월 24일까지 2년간 한국수자원공사(K-Water) 협력 스타트업으로 활동했습니다.",
      en: "Served as an official Korea Water Resources Corporation (K-Water) partner startup for two years.",
    },
    organization: {
      ko: "한국수자원공사 (K-Water)",
      en: "K-Water",
    },
    period: "2018.05 ~ 2020.05",
  },
  {
    date: "2018.02",
    year: "2018",
    category: "rnd",
    title: {
      ko: "IoT를 이용한 터널 스마트 화재 감지 및 경보 시스템",
      en: "IoT-Based Smart Tunnel Fire Detection & Alert System",
    },
    description: {
      ko: "대덕특구-대전시 협력사업으로 터널 내 화재를 실시간 감지하고 신속히 경보하는 IoT 안전 시스템을 구축했습니다.",
      en: "Built a real-time IoT fire detection and emergency warning system for tunnels under the Innopolis–Daejeon cooperation program.",
    },
    organization: {
      ko: "대덕특구 · 대전광역시",
      en: "Daedeok Innopolis · Daejeon Metropolitan City",
    },
    budget: {
      ko: "1억 1,008만 원 (110,080천 원)",
      en: "KRW 110.08M",
    },
    period: "2018.02 ~ 2018.10",
  },
  {
    date: "2018.01",
    year: "2018",
    category: "company",
    title: {
      ko: "주식회사 세드나 설립",
      en: "SEDNA Co., Ltd. Founded",
    },
    description: {
      ko: "2018년 1월 23일 대전에서 창업(조남빈, 방기홍, 안지환). Data·Network·AI 기반 IoT 안전·통신 솔루션 연구개발 시작.",
      en: "Founded in Daejeon on January 23, 2018 (co-founders: Nambin Cho, Kihong Bang, Jihwan Ahn) focusing on IoT safety and communications R&D.",
    },
  },
];

export const KEY_STATS = [
  {
    value: "2018",
    label: { ko: "설립 연도", en: "Founded" },
    detail: { ko: "대전 대덕특구 기반", en: "Daejeon Innopolis" },
  },
  {
    value: "9",
    label: { ko: "핵심 기술·솔루션", en: "Core Solutions" },
    detail: { ko: "Data · Network · AI", en: "Data · Network · AI" },
  },
  {
    value: "100km",
    label: { ko: "LPWA 장거리 통신 시험", en: "LPWA Testbed Range" },
    detail: { ko: "GIST 수행과제 실적", en: "GIST R&D Project" },
  },
  {
    value: "5.7억+",
    label: { ko: "공개 R&D 수행 규모", en: "Public R&D Track Record" },
    detail: { ko: "2018–2021 공개 과제 기준", en: "2018–2021 disclosed grants" },
  },
] as const;
