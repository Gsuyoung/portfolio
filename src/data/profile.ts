// 사이트 전체에서 쓰는 기본 정보. 노션 내용이 정리되면 여기를 채우세요.
export const profile = {
  name: "구수영",
  // 표지·브라우저 탭·링크 미리보기에 쓰는 사이트 이름
  siteTitle: "Suyoung's Portfolio",
  nameEn: "GU SUYOUNG",
  // 서명 칸에 고정폭 이탤릭으로 표시됩니다.
  nameSign: "Suyoung Gu",
  role: "IT System Developer",
  // 이력 기록부와 기술 명세서에 찍히는 문서 번호
  docNo: "GSY-2026-001",
  // 이력 기록부 §01 소개. 문단마다 한 줄씩.
  about: [
    "약 7개월간 Java 백엔드 개발자로 근무하며 시스템 설계부터 개발, 배포 및 유지보수까지 경험했습니다.",
    "Spring Boot · JPA 기반 REST API 개발을 중심으로 데이터베이스 설계 및 관리, 인증 · 권한 처리, 외부 시스템 연동, 서버 환경 설정 및 장애 대응 업무를 수행했습니다.",
  ],
  // 첫 화면 서신에 쓰는 문단. 비워 두면 about 을 그대로 씁니다.
  letter: [
    "산업경영공학을 전공하며 데이터와 업무 프로세스에 관심을 갖게 되었고, 이후 개발을 배우며 이를 실제 시스템으로 구현하는 경험을 쌓았습니다.",
    "실무에서는 새로운 기능을 개발하는 것뿐만 아니라 기존 코드를 분석하고, 운영 환경에서 발생하는 다양한 문제를 해결하는 과정도 경험했습니다. 단순히 오류를 해결하는 데 그치지 않고 왜 문제가 발생했는지, 같은 문제가 반복되지 않으려면 어떻게 해야 하는지를 고민하는 과정에 흥미를 느꼈습니다.",
    "처음 접하는 기술이나 업무는 관련 문서를 찾아보고 직접 테스트하며 이해하려고 노력합니다. 혼자 해결하기 어려운 부분은 동료와 소통하며 해결 방법을 찾아왔습니다.",
    "아직 배워야 할 부분이 많지만, 맡은 업무에 책임감을 가지고 꾸준히 역량을 쌓아가며 안정적인 시스템을 만드는 데 기여할 수 있는 개발자로 성장하고 싶습니다.",
  ] as string[],
  github: "https://github.com/Gsuyoung",
  email: "suyoung606123@gmail.com",
  // 이력서 버튼. public/resume.pdf 파일이 있거나, 노션·구글 드라이브 공유 링크(https://...)를 넣으면 보입니다.
  // 파일이 없으면 버튼은 자동으로 숨겨집니다. 레포가 공개라 PDF에는 개인정보를 빼고 넣으세요.
  resume: "/resume.pdf",
};

export const skills: { group: string; items: string[] }[] = [
  { group: "Language", items: ["Java", "SQL"] },
  { group: "Framework", items: ["Spring Boot", "Spring Data JPA", "Spring Security", "MyBatis"] },
  { group: "Data", items: ["MariaDB", "MySQL", "Redis"] },
  { group: "API", items: ["REST API", "Swagger UI", "Postman"] },
  { group: "Collaboration", items: ["Git · GitHub", "Bitbucket", "Jira"] },
  { group: "Infra", items: ["Docker", "Rocky Linux", "Nginx", "NCP Object Storage", "NCP Global Edge"] },
  { group: "Tool", items: ["IntelliJ IDEA", "DBeaver", "Termius"] },
];

// 경력. 최신순.
// 항목에 상세 기록이 있으면 { text, href }로 적으면 링크가 붙습니다.
export type Duty = string | { text: string; href: string };
export const experience: { period: string; title: string; items: Duty[] }[] = [
  {
    period: "2026.05 – 2026.11",
    title: "코코에이치 · 백엔드 개발",
    items: [
      {
        text: "입사 교육 과제로 패션 쇼핑몰 백엔드 단독 개발",
        href: "https://wistful-dawn-f4f.notion.site/eccbc7efc27483ec8da9817afa30608d",
      },
      "Spring Boot · JPA 기반 REST API 개발",
      "관리자 · 외부 이용자 인증 · 권한 처리 (Spring Security, Redis 세션)",
      "AI 도구를 활용해 외부 실행 파일과 연동하는 결제 모듈 개발",
      "프론트엔드와 API 명세 · 요청 · 응답 구조 조율",
      "Naver Cloud Object Storage 파일 관리, 비용 문제로 Global Edge CDN 적용",
      "Nginx 설정을 포함한 서버 배포 · 로그 확인",
    ],
  },
];

// 자격증. 최신순.
export const certificates: { date: string; name: string; issuer: string }[] = [
  { date: "2026.09", name: "정보처리기사", issuer: "한국산업인력공단" },
  { date: "2025.12", name: "SQL 개발자 (SQLD)", issuer: "한국데이터베이스진흥센터" },
];
