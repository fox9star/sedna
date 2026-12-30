import type { LocalizedText, SolutionCategory, SolutionItem } from "./types";

export const SOLUTION_CATEGORIES: {
  id: "all" | SolutionCategory;
  label: LocalizedText;
}[] = [
  { id: "all", label: { ko: "전체", en: "All" } },
  { id: "safety", label: { ko: "스마트 안전", en: "Smart Safety" } },
  { id: "smart-x", label: { ko: "스마트 융합", en: "Smart X" } },
  { id: "security", label: { ko: "보안·블록체인", en: "Security & Blockchain" } },
  { id: "data-ai", label: { ko: "데이터·AI", en: "Data & AI" } },
  { id: "network", label: { ko: "네트워크·시험환경", en: "Network & Testbed" } },
];

export const SOLUTIONS: SolutionItem[] = [
  {
    slug: "smart-maritime-safety",
    order: "01",
    category: "safety",
    icon: "anchor",
    title: { ko: "스마트 해양안전", en: "Smart Maritime Safety" },
    shortTitle: { ko: "스마트 해양안전", en: "Maritime Safety" },
    tagline: {
      ko: "해상·수중 조난 실시간 탐지와 해양 환경 모니터링",
      en: "Real-time maritime & underwater distress tracking and marine environment monitoring",
    },
    summary: {
      ko: "어선·낚시배·연안여객선 인명 조난 실시간 추적, 양식장 환경 데이터 수집, 취약계층 안전 및 해외 방목 목축 모니터링까지 확장 가능한 IoT 안전 솔루션입니다.",
      en: "End-to-end IoT tracking for crew distress at sea, aquaculture water monitoring, vulnerable-group emergency alerts, and even remote livestock monitoring.",
    },
    description: {
      ko: "구명조끼 부착형 소형 IoT 단말(GPS·가속도·온도·LED·긴급 버튼·MCU)과 LoRa·이동통신·음파통신(Sonar) 중계 부이를 결합해 해상 및 수중 조난 위치를 정밀 탐지하고 MQTT 기반 플랫폼과 스마트폰 앱으로 즉시 전파합니다.",
      en: "Combines life-jacket wearable nodes (GPS, accelerometer, temperature, LED, SOS button) with LoRa, cellular, and acoustic sonar relay buoys to locate distress events and dispatch real-time alerts via MQTT and mobile apps.",
    },
    highlights: [
      {
        title: { ko: "해상 인명 조난 탐지", en: "Surface Distress Detection" },
        detail: {
          ko: "이동통신·LoRa 기반 전송 및 GPS 위치 탐지(오차 10m 이내)로 신속한 구조 지원.",
          en: "Cellular and LoRa telemetry paired with sub-10m GPS positioning for rapid rescue.",
        },
      },
      {
        title: { ko: "수중 조난 음파(Sonar) 탐지", en: "Underwater Acoustic Tracking" },
        detail: {
          ko: "해저 수중 통신(Sonar) 및 TOA/TDOA 위치 추정 방식 연계 구조.",
          en: "Uses underwater sonar links with TOA/TDOA positioning concepts via relay buoys.",
        },
      },
      {
        title: { ko: "양식장·해양 부이 환경 수집", en: "Aquaculture & Buoy Telemetry" },
        detail: {
          ko: "수온·염도·파고·해류 등 해양·양식장 환경 정보 수집·저장 및 실시간 관제.",
          en: "Collects and stores water temperature, salinity, wave, and current data in real time.",
        },
      },
      {
        title: { ko: "생활안전·글로벌 확장 적용", en: "Assistive & Remote Field Use" },
        detail: {
          ko: "취약계층·장애인 응급 긴급 알림 및 몽골 방목 목축(양·염소·소·말·낙타) 계절 이동 모니터링.",
          en: "Extends to vulnerable-citizen SOS alerts and nomadic livestock tracking in Mongolia.",
        },
      },
    ],
    applications: [
      { ko: "어선·낚시배·요트·연안여객선", en: "Fishing vessels, yachts & ferries" },
      { ko: "양식장 및 어촌 체험장(어촌계)", en: "Aquaculture farms & fishing villages" },
      { ko: "친환경 해양 관측 부표", en: "Eco-friendly marine observation buoys" },
      { ko: "취약계층·장애인 긴급 알림", en: "Vulnerable citizen SOS alerting" },
      { ko: "해외 방목 목축 모니터링(몽골)", en: "Nomadic livestock monitoring (Mongolia)" },
    ],
    protocolsOrStack: ["GPS", "LoRa", "Sonar (TOA/TDOA)", "MQTT", "MCU / Mobile App"],
    architecture: {
      caption: {
        ko: "해상·수중 조난 탐지 및 실시간 알림 데이터 흐름",
        en: "Maritime & underwater distress detection and alert data flow",
      },
      flow: [
        {
          title: { ko: "센서·단말 (Device)", en: "Wearable & Sensor Device" },
          nodes: [
            { label: { ko: "GPS / 가속도 / 온도", en: "GPS / Accel / Temp" }, tone: "blue" },
            { label: { ko: "MCU 제어 · SOS 버튼 · LED", en: "MCU · SOS Button · LED" }, tone: "slate" },
          ],
        },
        {
          title: { ko: "무선·중계 구간", en: "Wireless & Relay" },
          nodes: [
            { label: { ko: "LoRa / 이동통신 (해상)", en: "LoRa / Cellular (Surface)" }, tone: "cyan" },
            { label: { ko: "Sonar 중계 부이 (수중)", en: "Sonar Relay Buoy" }, tone: "cyan" },
          ],
        },
        {
          title: { ko: "브로커·플랫폼", en: "Broker & Platform" },
          nodes: [
            { label: { ko: "MQTT Broker", en: "MQTT Broker" }, tone: "blue" },
            { label: { ko: "해양안전관리 플랫폼", en: "Safety Platform" }, tone: "slate" },
          ],
        },
        {
          title: { ko: "관제·구조 대응", en: "Response & App" },
          nodes: [
            { label: { ko: "스마트폰 앱 알림", en: "Mobile Alert App" }, tone: "emerald" },
            { label: { ko: "해양구조대 상황 전파", en: "Coast Rescue Dispatch" }, tone: "red" },
          ],
        },
      ],
    },
    relatedSlugs: ["industrial-safety", "iot-platform", "communication-protocol"],
  },
  {
    slug: "industrial-safety",
    order: "02",
    category: "safety",
    icon: "shield-alert",
    title: { ko: "산업현장 안전 모니터링", en: "Industrial Safety Monitoring" },
    shortTitle: { ko: "산업현장 안전", en: "Industrial Safety" },
    tagline: {
      ko: "화재·가스누출·이상전류 위험 징후를 사전에 감지하는 4단계 AI 예방 대응",
      en: "4-stage AI early warning for fire, gas leaks, and electrical anomalies",
    },
    summary: {
      ko: "소방 무선통신 규격(447MHz RF)과 IoT 표준(LoRa, OneM2M, MQTT)을 융합하여 산업단지·다중이용시설·전통시장·도시 취약지역의 재난 징후를 조기에 포착합니다.",
      en: "Unifies 447MHz fire-safety RF with LoRa, OneM2M, and MQTT standards to detect disaster precursors across industrial parks, public venues, and traditional markets.",
    },
    description: {
      ko: "2종 이상의 지능형 융복합 센서(온·습도, 연기, CO, 메탄, TVOC, 냄새, 이상전류)로 위험 징후를 다각도로 수집하고, 중계기·게이트웨이·수신기를 거쳐 AI 분석 기반 상황판과 모바일 앱 알림으로 4단계 예방 대응 체계를 운영합니다.",
      en: "Combines multi-parameter sensors (temperature, humidity, smoke, CO, methane, TVOC, odor, leakage/overcurrent) with repeaters, gateways, receivers, and AI analytics for proactive 4-stage hazard response.",
    },
    highlights: [
      {
        title: { ko: "지능형 융복합 센서 모듈", en: "Multi-Modal Sensor Nodes" },
        detail: {
          ko: "화재(연기·CO), 가스누출 I(CO·TVOC), 가스누출 II(메탄·TVOC), 이상전류(누설·과전류) 통합 감지.",
          en: "Simultaneous monitoring for smoke/CO, gas leaks (CO, methane, TVOC), and leakage/overcurrent.",
        },
      },
      {
        title: { ko: "소방 무선 규격 준수", en: "Fire-Safety RF Compliance" },
        detail: {
          ko: "447MHz RF 소방 무선 통신 규격 및 감지기·중계기·수신기·경보기·발신기 표준 동작 절차 준수.",
          en: "Follows 447MHz RF fire communication standards and certified alarm operating procedures.",
        },
      },
      {
        title: { ko: "IoT 표준 프로토콜 연동", en: "Standard IoT Interoperability" },
        detail: {
          ko: "LoRa(900MHz 대역), OneM2M, MQTT, HTTP 등 표준 규격으로 확장성 있는 네트워크 구성.",
          en: "Built on LoRa (900MHz), OneM2M, MQTT, and HTTP for seamless integration.",
        },
      },
      {
        title: { ko: "4단계 AI 예방 대응 체계", en: "4-Stage AI Prevention" },
        detail: {
          ko: "단순 경보를 넘어 화재·가스 징후 분석 단계를 추가한 머신러닝 기반 예측·경보 파이프라인.",
          en: "Adds AI precursor analysis layers to warn before incidents escalate.",
        },
      },
    ],
    applications: [
      { ko: "산업단지 및 제조 공장", en: "Industrial complexes & plants" },
      { ko: "다중이용시설", en: "Public multi-use facilities" },
      { ko: "전통·재래시장", en: "Traditional markets" },
      { ko: "도시 재난 취약지역", en: "Urban disaster-vulnerable zones" },
      { ko: "터널 스마트 화재 감지·경보", en: "Tunnel smart fire detection & alert" },
    ],
    protocolsOrStack: ["RF 447MHz", "LoRa 900MHz", "OneM2M", "MQTT / HTTP", "AI Analysis"],
    architecture: {
      caption: {
        ko: "감지기 → 중계기 → 게이트웨이 → 수신기 → AI 분석/관제 계층 구조",
        en: "Detector → Repeater → Gateway → Receiver → AI Analytics & Dispatch",
      },
      flow: [
        {
          title: { ko: "감지기 (Detector)", en: "Detector Node" },
          nodes: [
            { label: { ko: "복합 센서 모듈", en: "Multi-Sensor Module" }, sublabel: { ko: "연기 · CO · 메탄 · TVOC · 전류", en: "Smoke · CO · CH4 · TVOC" }, tone: "red" },
            { label: { ko: "제어·통신 모듈", en: "Control & RF Module" }, tone: "slate" },
          ],
        },
        {
          title: { ko: "중계·전송", en: "Relay & Gateway" },
          nodes: [
            { label: { ko: "중계기 (447MHz RF)", en: "Repeater (447MHz)" }, tone: "blue" },
            { label: { ko: "Gateway (LoRa 900MHz)", en: "Gateway (LoRa 900MHz)" }, tone: "cyan" },
          ],
        },
        {
          title: { ko: "IP 표준 연동", en: "IP / IoT Standard" },
          nodes: [
            { label: { ko: "수신기", en: "Receiver" }, sublabel: { ko: "OneM2M · MQTT · HTTP", en: "OneM2M · MQTT · HTTP" }, tone: "blue" },
          ],
        },
        {
          title: { ko: "분석·예방 대응", en: "AI & Dispatch" },
          nodes: [
            { label: { ko: "AI 징후 분석", en: "AI Precursor Analysis" }, tone: "emerald" },
            { label: { ko: "상황판 · 앱 알림", en: "Dashboard · Mobile App" }, tone: "slate" },
          ],
        },
      ],
    },
    relatedSlugs: ["smart-maritime-safety", "machine-learning", "iot-platform"],
  },
  {
    slug: "smart-factory",
    order: "03",
    category: "smart-x",
    icon: "factory",
    title: { ko: "스마트 팩토리 · 팜 · 시티", en: "Smart Factory, Farm & City" },
    shortTitle: { ko: "스마트 팩토리·X", en: "Smart Factory / X" },
    tagline: {
      ko: "IoT·IoS·CPS 기반으로 연결된 지능형 제조·농업·도시 인프라",
      en: "Connected manufacturing, agriculture, and urban infrastructure powered by IoT, IoS, and CPS",
    },
    summary: {
      ko: "현장 설비 제어(PLC)부터 SCADA, MES, ERP/SCM 전략 계층까지 수직 통합하고 스마트 팜·스마트 시티 영역으로 기술을 확장합니다.",
      en: "Vertically integrates PLC, SCADA, MES, and ERP/SCM layers while extending IoT telemetry into smart farms and smart cities.",
    },
    description: {
      ko: "센서·액추에이터·컨트롤러 및 무선 인프라(IoT)와 MES·WMS·PLM·SCM·ERP 서비스(IoS), 그리고 통신·제어·컴퓨팅(CPS)을 유기적으로 결합해 품질 확보, 생산성 향상, 낭비 제거 및 안전한 환경 운영을 실현합니다.",
      en: "Unites field sensors and wireless networks (IoT), enterprise services like MES/WMS/PLM/SCM/ERP (IoS), and cyber-physical systems (CPS) to elevate quality, productivity, and sustainability.",
    },
    highlights: [
      {
        title: { ko: "스마트 팩토리 수직 통합", en: "Smart Factory Vertical Stack" },
        detail: {
          ko: "PLC(설비제어) → SCADA(생산제어) → MES(제조실행) → ERP/SCM/PLM → 경영 전략 계층 연계.",
          en: "Connects PLC control through SCADA, MES, ERP/SCM/PLM, up to executive strategy analytics.",
        },
      },
      {
        title: { ko: "스마트 팜", en: "Smart Farm" },
        detail: {
          ko: "시설 농장, 노지 농장, 어장의 환경·토양·수분·온습도 센서 연동 및 원격 통합 제어.",
          en: "Remote monitoring and automated control for greenhouses, open fields, and fish farms.",
        },
      },
      {
        title: { ko: "스마트 시티", en: "Smart City" },
        detail: {
          ko: "안전, 교통, 에너지, 환경 분야를 아우르는 도시 데이터 수집·관제 및 에너지 효율화.",
          en: "Integrated urban sensing for public safety, mobility, energy management, and environment.",
        },
      },
      {
        title: { ko: "ICBM & CPS 융합", en: "ICBM & CPS Convergence" },
        detail: {
          ko: "IoT·Cloud·Big Data·Mobile 네트워크 기반 실시간 공정 분석 및 자동화 지원.",
          en: "Real-time process optimization enabled by IoT, Cloud, Big Data, and Mobile (ICBM).",
        },
      },
    ],
    applications: [
      { ko: "제조 공정 자동화·품질 관제", en: "Factory automation & QA monitoring" },
      { ko: "시설·노지 농장 및 스마트 어장", en: "Greenhouse, open-field & aquaculture farms" },
      { ko: "도시 안전·교통·에너지·환경", en: "Urban safety, traffic, energy & environment" },
      { ko: "설비 예지보전 및 원격 제어", en: "Predictive maintenance & remote control" },
    ],
    protocolsOrStack: ["PLC", "SCADA", "MES", "ERP / SCM / PLM", "CPS / IoT / IoS"],
    architecture: {
      caption: {
        ko: "표준화 실행 계층(PLC·SCADA)에서 데이터 기반 전략 계층까지의 스마트 팩토리 구조",
        en: "Smart Factory pyramid from field execution (PLC/SCADA) to strategic analytics",
      },
      flow: [
        {
          title: { ko: "현장 실행 계층", en: "Execution Layer" },
          nodes: [
            { label: { ko: "PLC (설비제어장치)", en: "PLC (Equipment Control)" }, sublabel: { ko: "센서 · 액추에이터 · 로봇", en: "Sensors · Actuators · Robots" }, tone: "slate" },
            { label: { ko: "SCADA (생산제어)", en: "SCADA (Control & Acquisition)" }, tone: "blue" },
          ],
        },
        {
          title: { ko: "제조·데이터 계층", en: "Operations Layer" },
          nodes: [
            { label: { ko: "MES (제조실행시스템)", en: "MES (Execution)" }, sublabel: { ko: "실시간 실적 · 현황 · 품질", en: "Real-time yield & QA" }, tone: "cyan" },
          ],
        },
        {
          title: { ko: "전사·전략 계층", en: "Enterprise & Strategy" },
          nodes: [
            { label: { ko: "ERP · SCM · PLM", en: "ERP · SCM · PLM" }, tone: "blue" },
            { label: { ko: "경영 전략 · 의사결정", en: "Executive Strategy" }, tone: "emerald" },
          ],
        },
      ],
    },
    relatedSlugs: ["big-data", "iot-platform", "industrial-safety"],
  },
  {
    slug: "security",
    order: "04",
    category: "security",
    icon: "lock",
    title: { ko: "보안 솔루션", en: "Security Solutions" },
    shortTitle: { ko: "보안 솔루션", en: "Security" },
    tagline: {
      ko: "네트워크·시스템 보안부터 경량 IoT 기기 암호·무결성 보호까지",
      en: "From enterprise network defense to lightweight IoT encryption and integrity verification",
    },
    summary: {
      ko: "웹 방화벽(WAF), NAC, WIPS, UTM 등 통합 보안 아키텍처와 저사양 IoT 단말을 위한 경량 TLS·LEA 암호화 및 메시지 무결성 검증 기술을 제공합니다.",
      en: "Covers WAF, NAC, WIPS, and UTM alongside lightweight TLS, LEA encryption, and packet integrity verification tailored for constrained IoT devices.",
    },
    description: {
      ko: "정보·웹·시스템·네트워크 및 블록체인 보안을 포괄하며, 상호 TLS 터널링, 다중인증(OTP·디바이스 핑거프린트·위치 기반 인증), 논리적 망분리(Logical Zoning) 및 오버레이 보안으로 엔드투엔드(End-to-End) 통신을 보호합니다.",
      en: "Secures information, web, system, network, and blockchain layers using mutual TLS tunneling, multi-factor authentication (OTP, device fingerprint, location), logical zoning, and overlay security.",
    },
    highlights: [
      {
        title: { ko: "통합 네트워크 보안", en: "Integrated Network Defense" },
        detail: {
          ko: "웹 방화벽(WAF), 네트워크 접근 제어(NAC), 무선 침입 방지(WIPS), 통합 보안(UTM).",
          en: "WAF, Network Access Control (NAC), Wireless IPS (WIPS), and Unified Threat Management (UTM).",
        },
      },
      {
        title: { ko: "경량 IoT 보안 (TLS · LEA)", en: "Lightweight IoT Security" },
        detail: {
          ko: "저전력·저사양 단말에 최적화된 경량 TLS 접속 제어와 국내 표준 경량 암호 알고리즘(LEA) 적용.",
          en: "Optimized lightweight TLS access control and Korea's Lightweight Encryption Algorithm (LEA).",
        },
      },
      {
        title: { ko: "메시지 무결성 검증", en: "Message Integrity Verification" },
        detail: {
          ko: "송수신 패킷의 위·변조 및 스니핑 탐지를 위한 암호학적 해시 검증(현대 표준 SHA-256 / SHA-3 적용 권장).",
          en: "Cryptographic digest verification against sniffing and tampering (SHA-256 / SHA-3 recommended over legacy hashes).",
        },
      },
      {
        title: { ko: "다중인증 · 논리 망분리", en: "MFA & Logical Zoning" },
        detail: {
          ko: "기기·사용자 전자 인증서, OTP·디바이스 핑거프린트, 서버 하이딩(SPA), 오버레이 보안 계층.",
          en: "Device/user certificates, OTP & fingerprinting, SPA server hiding, and multi-layer overlay zoning.",
        },
      },
    ],
    applications: [
      { ko: "스마트 팩토리·IoT 필드 네트워크", en: "Smart factory & IoT field networks" },
      { ko: "공공·기업 웹 및 시스템 보안", en: "Public & enterprise web/system security" },
      { ko: "블록체인·에너지 거래 인프라", en: "Blockchain & energy trading networks" },
      { ko: "무선 침입 탐지 및 단말 접근 통제", en: "Wireless intrusion & endpoint access control" },
    ],
    protocolsOrStack: ["WAF / NAC / WIPS / UTM", "Mutual TLS", "LEA", "SHA-256 / SHA-3", "OTP / MFA"],
    architecture: {
      caption: {
        ko: "엔드투엔드 인증 및 메시지 무결성 검증 흐름 (현대 암호 표준 기준)",
        en: "End-to-end authentication and message integrity verification flow",
      },
      flow: [
        {
          title: { ko: "송신 단말 (Sender)", en: "Sender Device" },
          nodes: [
            { label: { ko: "기기·사용자 인증 (MFA)", en: "Device & User Auth" }, tone: "blue" },
            { label: { ko: "해시 생성 (SHA-256)", en: "Digest (SHA-256)" }, tone: "slate" },
          ],
        },
        {
          title: { ko: "보호 채널 (Overlay)", en: "Protected Channel" },
          nodes: [
            { label: { ko: "상호 TLS · LEA 암호화", en: "Mutual TLS · LEA" }, tone: "cyan" },
            { label: { ko: "스니핑·위변조 차단", en: "Anti-Tampering" }, tone: "red" },
          ],
        },
        {
          title: { ko: "수신 서버 (Receiver)", en: "Receiver Server" },
          nodes: [
            { label: { ko: "해시 재계산 및 비교", en: "Digest Verification" }, tone: "blue" },
            { label: { ko: "무결성 통과 · 접근 허용", en: "Verified Access" }, tone: "emerald" },
          ],
        },
      ],
      sideNote: {
        ko: "※ 기존 자료의 레거시 예시(MD5·SHA-1) 대신 현재 보안 표준인 SHA-256 이상 적용을 안내합니다.",
        en: "Note: Updated from legacy MD5/SHA-1 diagram examples to modern SHA-256+ standards.",
      },
    },
    relatedSlugs: ["blockchain", "iot-platform", "communication-protocol"],
  },
  {
    slug: "blockchain",
    order: "05",
    category: "security",
    icon: "blocks",
    title: { ko: "블록체인 기술", en: "Blockchain Technology" },
    shortTitle: { ko: "블록체인 기술", en: "Blockchain" },
    tagline: {
      ko: "Hyperledger·Ethereum 기반 분산 에너지 관리 및 전력 거래 모델",
      en: "Decentralized energy management and peer-to-peer power trading on Hyperledger & Ethereum",
    },
    summary: {
      ko: "분산원장 검증 구조와 스마트 계약을 활용해 에너지 프로슈머 간 투명한 전력 수요 관리·거래 플랫폼 모델을 설계합니다.",
      en: "Leverages distributed ledger consensus and smart contracts for transparent peer-to-peer energy trading and demand response.",
    },
    description: {
      ko: "리눅스 재단 기반의 모듈형 비즈니스 프레임워크 Hyperledger와 스마트 계약 플랫폼 Ethereum을 기반으로, 수용가(HAN)–인근망(NAN)–광역망(WAN)–전력회사(Utility)를 연결하는 신뢰 기반 데이터·정산 체계를 구현합니다.",
      en: "Builds trusted settlement architectures linking Home Area Networks (HAN), Neighborhood Area Networks (NAN), WAN, and utilities via Hyperledger and Ethereum smart contracts.",
    },
    highlights: [
      {
        title: { ko: "Hyperledger 비즈니스 원장", en: "Hyperledger Enterprise Ledger" },
        detail: {
          ko: "모듈형 아키텍처 기반 허가형(Permissioned) 분산원장으로 기업·기관 간 신뢰 거래 지원.",
          en: "Modular permissioned blockchain enabling trusted inter-organizational transactions.",
        },
      },
      {
        title: { ko: "Ethereum 스마트 계약", en: "Ethereum Smart Contracts" },
        detail: {
          ko: "분산 컴퓨팅 환경에서 전력 거래 조건·정산 규칙을 코드로 자동 검증·실행.",
          en: "Automates energy trade agreements and settlement logic transparently on-chain.",
        },
      },
      {
        title: { ko: "P2P 전력 수요 관리·거래", en: "P2P Energy Trading Model" },
        detail: {
          ko: "태양광·ESS·EV 등 분산전원 생산자와 소비자, 마이크로그리드 거래중개자 간 직접 정산 모델.",
          en: "Connects PV/ESS/EV prosumers, consumers, and microgrid brokers directly.",
        },
      },
    ],
    applications: [
      { ko: "마이크로그리드 P2P 전력 거래", en: "Microgrid P2P power trading" },
      { ko: "태양광·ESS 분산 에너지 정산", en: "Solar & ESS distributed settlement" },
      { ko: "전력 수요 관리(DR) 데이터 검증", en: "Demand response data verification" },
      { ko: "변경 불가 이력·감사 로그 관리", en: "Tamper-evident audit ledgers" },
    ],
    protocolsOrStack: ["Hyperledger", "Ethereum", "Smart Contract", "HAN / NAN / WAN", "AMI / ESS"],
    architecture: {
      caption: {
        ko: "블록체인 기반 P2P 에너지 거래 검증 및 전력망 연계 구조",
        en: "Blockchain-based P2P energy verification and utility grid integration",
      },
      flow: [
        {
          title: { ko: "수용가 (HAN)", en: "Prosumer (HAN)" },
          nodes: [
            { label: { ko: "태양광 · ESS · EV · 스마트미터", en: "PV · ESS · EV · Smart Meter" }, tone: "emerald" },
          ],
        },
        {
          title: { ko: "전송망 (NAN / WAN)", en: "Grid Network (NAN/WAN)" },
          nodes: [
            { label: { ko: "DCU 데이터 수집", en: "DCU Aggregation" }, tone: "cyan" },
            { label: { ko: "P2P 노드 합의·검증", en: "P2P Verification" }, tone: "blue" },
          ],
        },
        {
          title: { ko: "스마트 계약 · 원장", en: "Smart Contract & Ledger" },
          nodes: [
            { label: { ko: "Hyperledger / Ethereum", en: "Hyperledger / Ethereum" }, sublabel: { ko: "불변 블록 기록 · 자동 정산", en: "Immutable ledger & settlement" }, tone: "slate" },
          ],
        },
        {
          title: { ko: "전력회사 (Utility)", en: "Utility Systems" },
          nodes: [
            { label: { ko: "MDMS · 과금 · 수요관리", en: "MDMS · Billing · DR" }, tone: "blue" },
          ],
        },
      ],
    },
    relatedSlugs: ["security", "iot-platform", "big-data"],
  },
  {
    slug: "big-data",
    order: "06",
    category: "data-ai",
    icon: "database",
    title: { ko: "빅데이터 솔루션", en: "Big Data Solutions" },
    shortTitle: { ko: "빅데이터 솔루션", en: "Big Data" },
    tagline: {
      ko: "수집·저장·분석·시각화를 통합한 클라우드 기반 대용량 데이터 플랫폼",
      en: "Cloud-native big data platform unifying ingestion, storage, analytics, and visualization",
    },
    summary: {
      ko: "Volume·Variety·Velocity 및 4V(정확성·가변성·가치·시각화) 특성에 대응하는 Hadoop·Spark·NoSQL·SQL 기반 통합 데이터 파이프라인을 구축합니다.",
      en: "Handles Volume, Variety, Velocity, and 4V requirements with integrated Hadoop, Spark, NoSQL, SQL, and visualization pipelines.",
    },
    description: {
      ko: "정형·비정형 데이터를 원활히 수집·통합하고, 데이터 가상화·쿼리 엔진·워크플로우 엔진으로 유연하게 가공·분석하여 B2B·B2C 서비스 및 웹 기반 모니터링 대시보드로 연결합니다.",
      en: "Unifies structured and unstructured sources using data virtualization, SQL query engines, and flexible workflow orchestration to power operational dashboards and enterprise services.",
    },
    highlights: [
      {
        title: { ko: "Hadoop · 분산 저장 연동", en: "Hadoop & Distributed Storage" },
        detail: {
          ko: "HDFS, HBase, MongoDB 및 RDBMS(MySQL 등) 통합 스토리지 환경 설계.",
          en: "Integrated storage spanning HDFS, HBase, MongoDB, and relational databases.",
        },
      },
      {
        title: { ko: "데이터 가상화 & 쿼리 엔진", en: "Virtualization & Query Engine" },
        detail: {
          ko: "다중 데이터 소스 통합 조회, SQL 인터페이스 제공 및 분석 워크플로우 유연성 확보.",
          en: "Unified SQL access across diverse sources with flexible analytics workflows.",
        },
      },
      {
        title: { ko: "배치 · 실시간 통합 처리", en: "Batch & Real-Time Processing" },
        detail: {
          ko: "Spark·Hive·Pig·Impala·Tajo·Flume·Sqoop 기반 배치/실시간 하이브리드 파이프라인.",
          en: "Hybrid batch and streaming analytics leveraging Spark, Hive, Impala, and ingestion connectors.",
        },
      },
      {
        title: { ko: "클라우드 인프라 확장성", en: "Elastic Cloud Scalability" },
        detail: {
          ko: "유연한 자원 관리와 대시보드·API 기반 시각화 서비스로 운영 편의성 극대화.",
          en: "Elastic scaling paired with interactive dashboards and exportable APIs.",
        },
      },
    ],
    applications: [
      { ko: "IoT 대규모 센서 시계열 분석", en: "Large-scale IoT sensor telemetry" },
      { ko: "스마트 팩토리·안전 예지 분석", en: "Manufacturing & safety forecasting" },
      { ko: "경영 혁신 및 B2B/B2C 서비스", en: "Enterprise BI & B2B/B2C services" },
      { ko: "웹 기반 통합 모니터링 대시보드", en: "Web monitoring dashboards" },
    ],
    protocolsOrStack: ["Hadoop / HDFS", "Spark / Hive", "NoSQL / RDBMS", "SQL Query Engine", "Cloud"],
    architecture: {
      caption: {
        ko: "Any Data Source → 수집 → 저장 → 분석 → 시각화 End-to-End 파이프라인",
        en: "End-to-end Big Data pipeline from ingestion to cloud visualization",
      },
      flow: [
        {
          title: { ko: "수집 (Collecting)", en: "Collecting" },
          nodes: [
            { label: { ko: "정형 · 비정형 데이터", en: "Structured & Unstructured" }, sublabel: { ko: "OpenAPI · IoT · Log · Crawling", en: "OpenAPI · IoT · Logs" }, tone: "slate" },
          ],
        },
        {
          title: { ko: "저장 (Store)", en: "Store" },
          nodes: [
            { label: { ko: "HDFS · NoSQL · RDBMS", en: "HDFS · NoSQL · RDBMS" }, tone: "blue" },
          ],
        },
        {
          title: { ko: "분석 (Analysis)", en: "Analysis" },
          nodes: [
            { label: { ko: "Spark · Hive · SQL 엔진", en: "Spark · Hive · SQL" }, sublabel: { ko: "클러스터링 · 분류 · 예측", en: "Clustering · Classification" }, tone: "cyan" },
          ],
        },
        {
          title: { ko: "시각화 (Visualization)", en: "Visualization" },
          nodes: [
            { label: { ko: "웹 대시보드 · API", en: "Dashboards · APIs" }, tone: "emerald" },
          ],
        },
      ],
    },
    relatedSlugs: ["machine-learning", "smart-factory", "blockchain"],
  },
  {
    slug: "machine-learning",
    order: "07",
    category: "data-ai",
    icon: "brain",
    title: { ko: "머신러닝 & 인공지능", en: "Machine Learning & AI" },
    shortTitle: { ko: "머신러닝·AI", en: "ML & AI" },
    tagline: {
      ko: "클라우드와 엣지(Cloudlet) 협업 기반 실시간 추론·의사결정 AI",
      en: "Collaborative Cloud + Edge (Cloudlet) AI for real-time inference and decisions",
    },
    summary: {
      ko: "데이터 기반 머신러닝·딥러닝 모델링과 현장 엣지 컴퓨팅을 결합해 지연 없는 실시간 대응과 실천 가능한 인사이트를 제공합니다.",
      en: "Pairs machine learning and deep learning models with edge cloudlets for low-latency on-site response and actionable intelligence.",
    },
    description: {
      ko: "인공지능(AI) ⊃ 머신러닝(ML) ⊃ 딥러닝(DL) 계층 전반을 다루며, 단말에서 1차 필터링된 데이터를 클라우드렛(엣지)에서 즉시 분석·대응하고 중앙 클라우드와 모델 학습·스크리닝을 분업화하는 순환형 인텔리전스 레이어를 구축합니다.",
      en: "Spans AI, ML, and Deep Learning with a closed-loop intelligence architecture: local devices pre-filter signals, edge cloudlets deliver real-time response, and the cloud handles training and screening models.",
    },
    highlights: [
      {
        title: { ko: "AI · ML · DL 통합 역량", en: "AI, ML & Deep Learning" },
        detail: {
          ko: "정형 데이터 패턴 학습(ML)과 비정형 신호·영상 특징 자동 추출(DL) 기반 의사결정 고도화.",
          en: "Structured pattern learning (ML) and neural feature extraction for unstructured data (DL).",
        },
      },
      {
        title: { ko: "엣지 컴퓨팅 (Cloudlet)", en: "Edge Computing (Cloudlet)" },
        detail: {
          ko: "현장 인근 엣지에서 데이터 수집·전처리·추론을 수행해 지연 시간을 최소화하고 신속 대응.",
          en: "Processes and infers data near the source to eliminate round-trip latency.",
        },
      },
      {
        title: { ko: "클라우드–엣지 협업 분업", en: "Cloud–Edge Orchestration" },
        detail: {
          ko: "엣지는 실시간 대응, 클라우드는 대규모 학습과 모델 배포를 맡아 효율적인 지능 계층 완성.",
          en: "Balances low-latency edge inference with scalable cloud training and model updates.",
        },
      },
    ],
    applications: [
      { ko: "산업현장 화재·가스 징후 예측", en: "Industrial hazard precursor prediction" },
      { ko: "이상 신호·진동·패턴 탐지", en: "Anomaly, vibration & pattern detection" },
      { ko: "지능형 엣지 카메라·센서 추론", en: "Edge camera & sensor inference" },
      { ko: "예측 분석 및 자동 제어 의사결정", en: "Predictive analytics & automated control" },
    ],
    protocolsOrStack: ["Python", "Java", "Deep Learning", "Machine Learning", "Edge Cloudlet"],
    architecture: {
      caption: {
        ko: "데이터 소스 → 엣지(Cloudlet) → 중앙 클라우드 → 실천 가능한 인사이트 순환 구조",
        en: "Closed-loop intelligence layer across Data Source, Edge Cloudlet, and Cloud",
      },
      flow: [
        {
          title: { ko: "데이터 소스", en: "Data Sources" },
          nodes: [
            { label: { ko: "IoT · 센서 · 모바일 · CCTV", en: "IoT · Sensors · Mobile · CCTV" }, tone: "slate" },
          ],
        },
        {
          title: { ko: "엣지 레이어 (Cloudlet)", en: "Edge Layer (Cloudlet)" },
          nodes: [
            { label: { ko: "1차 데이터 필터링", en: "Data Filtering" }, tone: "cyan" },
            { label: { ko: "실시간 추론 · 즉시 대응", en: "Real-Time Response" }, tone: "emerald" },
          ],
        },
        {
          title: { ko: "클라우드 인텔리전스", en: "Cloud Intelligence" },
          nodes: [
            { label: { ko: "모델 학습 · 업데이트", en: "Model Training" }, tone: "blue" },
            { label: { ko: "스크리닝 모델 배포", en: "Model Distribution" }, tone: "blue" },
          ],
        },
      ],
    },
    relatedSlugs: ["big-data", "industrial-safety", "communication-protocol"],
  },
  {
    slug: "iot-platform",
    order: "08",
    category: "network",
    icon: "network",
    title: { ko: "IoT 네트워크 플랫폼", en: "IoT Network Platform" },
    shortTitle: { ko: "IoT 네트워크", en: "IoT Platform" },
    tagline: {
      ko: "근거리·장거리 무선망과 Open API를 통합한 개방형 IoT 코어 플랫폼",
      en: "Open IoT core platform bridging short/long-range wireless networks and developer APIs",
    },
    summary: {
      ko: "Wi-SUN·LoRa·4G/5G·D2D 네트워크 인프라와 사물 디바이스 등록·인증·데이터 관리·과금을 제공하는 Smart Grid·AMI 및 범용 IoT 플랫폼입니다.",
      en: "Provides device onboarding, authentication, telemetry storage, and billing across Wi-SUN, LoRa, cellular, and Smart Grid/AMI deployments.",
    },
    description: {
      ko: "개인(자동차·헬스케어·홈), 공공(재난안전·환경·에너지), 산업(스마트팜·제품 서비스화·스마트팩토리) 전 영역을 지원하는 소프트웨어 기반 트래픽 처리 코어와 개방형 Open API로 개발 비용과 시간을 단축합니다.",
      en: "Features software-defined traffic handling and Open APIs across personal, public safety, energy, and industrial IoT verticals to accelerate service delivery.",
    },
    highlights: [
      {
        title: { ko: "이기종 무선 네트워크 통합", en: "Heterogeneous Wireless Support" },
        detail: {
          ko: "근거리(Wi-SUN, NFC, Bluetooth, WiFi), 장거리 저전력(LoRa, TVWS, Weightless), 이동통신(4G/5G), D2D 분산.",
          en: "Supports Wi-SUN, BLE/WiFi, LoRa/TVWS, 4G/5G cellular, and D2D traffic offloading.",
        },
      },
      {
        title: { ko: "Open IoT 플랫폼 코어", en: "Open IoT Core Functions" },
        detail: {
          ko: "네트워크 관리, 데이터 관리/저장, 접근 인증, 과금, 디바이스 등록/그룹 관리, 응용 서비스 관리 및 검색.",
          en: "Device lifecycle, authentication, billing, group management, data storage, and discovery.",
        },
      },
      {
        title: { ko: "Smart Grid & AMI", en: "Smart Grid & AMI" },
        detail: {
          ko: "지능형 원격검침 인프라(AMI)와 분산 에너지 설비 연계를 통한 전력·자원 효율 극대화.",
          en: "Advanced Metering Infrastructure (AMI) and distributed grid monitoring integration.",
        },
      },
    ],
    applications: [
      { ko: "개인: 커넥티드카 · 헬스케어 · 스마트홈", en: "Personal: Mobility, healthcare, smart home" },
      { ko: "공공: 재난안전 · 환경오염 · 에너지 관리", en: "Public: Safety, environment, energy" },
      { ko: "산업: 스마트팜 · 스마트팩토리 · 서비스화", en: "Industrial: Smart farm, factory & PaaS" },
      { ko: "Smart Grid & AMI 원격검침", en: "Smart Grid & AMI metering" },
    ],
    protocolsOrStack: ["Wi-SUN", "LoRa", "4G / 5G", "D2D / TVWS", "Open API / AMI"],
    architecture: {
      caption: {
        ko: "IoT 디바이스 ↔ Open IoT Platform 코어 ↔ 응용 서비스/Open API 아키텍처",
        en: "IoT Devices ↔ Open IoT Platform Core ↔ Applications & Open APIs",
      },
      flow: [
        {
          title: { ko: "IoT 디바이스 · 망", en: "Devices & Wireless" },
          nodes: [
            { label: { ko: "센서 · 액추에이터 · 제어기", en: "Sensors · Actuators" }, tone: "slate" },
            { label: { ko: "Wi-SUN · LoRa · 4G/5G", en: "Wi-SUN · LoRa · 4G/5G" }, tone: "cyan" },
          ],
        },
        {
          title: { ko: "Open IoT Core", en: "Open IoT Core" },
          nodes: [
            { label: { ko: "디바이스 등록 · 그룹 · 검색", en: "Registry · Groups" }, tone: "blue" },
            { label: { ko: "인증 · 과금 · 데이터 저장", en: "Auth · Billing · Storage" }, tone: "blue" },
          ],
        },
        {
          title: { ko: "응용 · 개발자", en: "Apps & Developers" },
          nodes: [
            { label: { ko: "Open API · SDK", en: "Open API · SDK" }, tone: "emerald" },
            { label: { ko: "개인·공공·산업 서비스", en: "Domain Services" }, tone: "slate" },
          ],
        },
      ],
    },
    relatedSlugs: ["communication-protocol", "smart-maritime-safety", "industrial-safety"],
  },
  {
    slug: "communication-protocol",
    order: "09",
    category: "network",
    icon: "cpu",
    title: {
      ko: "통신프로토콜 개발 및 시험환경",
      en: "Communication Protocol & Testbed",
    },
    shortTitle: { ko: "통신프로토콜·시험", en: "Protocol & Testbed" },
    tagline: {
      ko: "Linux 포팅, 자동 Test-case 부하 시험, AI 트레이닝 하드웨어 환경 구축",
      en: "Linux protocol porting, automated stress testing, and AI hardware testbed engineering",
    },
    summary: {
      ko: "TCP/IP·UDP/IP 백홀 연동부터 오픈소스 프로토콜 포팅, 자동 시험 케이스 생성·부하 시험, 지능형 엣지·딥러닝 트레이닝 서버 환경까지 턴키로 구축합니다.",
      en: "Delivers turnkey TCP/IP & UDP/IP backhaul integration, open-source Linux protocol stacks, automated test-case generation, and GPU/edge AI servers.",
    },
    description: {
      ko: "연구개발 현장에서 검증된 무선통신 역량을 바탕으로, 통신 프로토콜 스택 개발·시각화 API·자동 부하 시험 도구와 Python/Java 기반 머신러닝 프레임워크·GPU 트레이닝 서버·엣지 장치를 통합 제공합니다.",
      en: "Backed by deep wireless R&D expertise, provides custom protocol engineering, visual monitoring APIs, automated load testing, and dedicated ML/DL server and edge clusters.",
    },
    highlights: [
      {
        title: { ko: "프로토콜 개발 · Linux 포팅", en: "Protocol Engineering & Linux Porting" },
        detail: {
          ko: "TCP/IP·UDP/IP 백홀 접속 및 Linux 기반 오픈소스 통신 프로토콜 임베디드 포팅.",
          en: "TCP/IP & UDP/IP backhaul links and Linux open-source protocol stack porting.",
        },
      },
      {
        title: { ko: "자동 Test-case · 부하 시험", en: "Automated Test & Load Verification" },
        detail: {
          ko: "자동 시험 케이스 생성 프로그램과 통신 부하·안정성 검증 및 시각화 인터페이스 제공.",
          en: "Automated test-case generators, stress/load verification, and live visual UIs.",
        },
      },
      {
        title: { ko: "AI 하드웨어 · 엣지 시험환경", en: "AI Server & Edge Testbed" },
        detail: {
          ko: "딥러닝 트레이닝 서버, 멀티 GPU 플랫폼, 지능형 엣지 컴퓨팅 장치 및 Python/Java ML 프레임워크 구축.",
          en: "Multi-GPU deep learning servers, edge inference appliances, and Python/Java ML APIs.",
        },
      },
    ],
    applications: [
      { ko: "무선통신·LPWA 프로토콜 검증망", en: "Wireless & LPWA protocol testbeds" },
      { ko: "통신 장비 부하·신뢰성 자동 시험", en: "Automated network stress testing" },
      { ko: "연구기관·대학 AI 트레이닝 인프라", en: "R&D & university AI server clusters" },
      { ko: "지능형 엣지 컴퓨팅 PoC 환경", en: "Edge computing PoC environments" },
    ],
    protocolsOrStack: ["TCP/IP · UDP/IP", "Linux Embedded", "Auto Test-case", "Python / Java ML", "GPU Server"],
    architecture: {
      caption: {
        ko: "통신 프로토콜 검증과 고성능 AI 컴퓨팅·자동화 통합 시험환경",
        en: "Integrated protocol verification and high-power AI automation testbed",
      },
      flow: [
        {
          title: { ko: "컴퓨팅 인프라", en: "Compute Infra" },
          nodes: [
            { label: { ko: "GPU 트레이닝 서버", en: "GPU Training Servers" }, tone: "slate" },
            { label: { ko: "병렬 컴퓨팅 · 가상화 · 엣지", en: "MPP · Virtualization · Edge" }, tone: "blue" },
          ],
        },
        {
          title: { ko: "통신·시험 스택", en: "Protocol & Testing" },
          nodes: [
            { label: { ko: "Linux 오픈소스 프로토콜", en: "Linux Protocol Stack" }, tone: "cyan" },
            { label: { ko: "자동 Test-case · 부하 시험", en: "Auto Test-case · Load" }, tone: "red" },
          ],
        },
        {
          title: { ko: "데이터 · AI 활용", en: "Data & AI Layer" },
          nodes: [
            { label: { ko: "Big Data · ETL · MQ", en: "Big Data · ETL · MQ" }, tone: "blue" },
            { label: { ko: "AI · ML · DL / 표준 API", en: "AI · ML · DL / API" }, tone: "emerald" },
          ],
        },
      ],
    },
    relatedSlugs: ["iot-platform", "machine-learning", "big-data"],
  },
];

export function getSolutionBySlug(slug: string): SolutionItem | undefined {
  return SOLUTIONS.find((item) => item.slug === slug);
}

export function getLocalizedSolutionPath(locale: "ko" | "en", slug?: string) {
  const prefix = locale === "en" ? "/en" : "";
  return slug ? `${prefix}/solutions/${slug}` : `${prefix}/solutions`;
}
