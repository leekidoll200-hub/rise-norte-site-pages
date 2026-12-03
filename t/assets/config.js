/* 사이트 설정. 값만 바꾸면 된다. */
window.RN_CONFIG = {
  track: false,   // 시험용 사본: 방문 통계 끔
  // true: 게시 동의를 확인하기 전인 카드(publish_case: 확인 필요)를 '예시' 딱지를 붙여 보여 준다.
  // false: 게시 동의를 받은 사례만 보여 준다. 외부에 올리기 전에는 false 로 두거나 동의를 받는다.
  showExamples: false,

  // 상담료 · 관리 요금(2026-12-04 두 트랙 · 대표 결정 · 작업실 브랜드/브랜드_기준.md 7절). 값이 바뀌면 여기만 고친다.
  // 화면의 data-fee="이름" 자리에 이 글자가 들어간다(index.html에 적힌 글자는 스크립트가 못 돌 때 보이는 예비).
  fees: {
    first: "무료",            // 1차 상담(간이 돈 점검 + 기초 안내 · 사전 질문지 필수)
    lite: "11만 원",          // 라이트(두 번째 상담 한 번에 진단 + 돈 자리 설계 · ‘돈 자리 한 장’ · 실행은 고객이 직접)
    upgrade: "22만 원",       // 라이트 뒤 30일 안에 본 과정으로 갈 때 더 내는 돈(= 본 과정 − 라이트). 둘 중 하나를 바꾸면 이것도 바꾼다
    main: "33만 원",          // 본 과정(정밀 진단 → 설계 → 제안 → 실행 · 계약 → 정리 전체 · 회당 아님)
    care: "무료",             // 기본 관리(관리 페이지 + 가입 상품 · 상담 관련 연락)
    extra: "5만 원",          // 추가 상담 1건
    redesign: "15만 원",      // 재설계
    sub: "월 9,900원"         // 구독(리포트 · 이벤트 + 1년에 한 번 정밀 검진 · 추가 상담 반값)
  },

  // true: 메뉴에 ‘스토리’가 생기고, 누르면 ‘돈까비 스토리’(장면 13장 · 55초쯤)가 나온다. 자동으로 틀지 않는다.
  // 배포본에도 기본으로 나간다(빼려면 python scripts/build_deploy.py --no-intro).
  showIntro: true,

  // 상담 신청을 보낼 주소. 비어 있으면 미리보기(아무 데도 보내지 않음).
  // 전송 방식을 정한 뒤에 채운다 → README '상담 신청 전송 방식'.
  formEndpoint: "",

  // Supabase 프로젝트(로그인 · 고객 데이터). 여기 적는 것은 공개해도 되는 값뿐이다.
  // 관리자 키(service_role · secret)와 데이터베이스 비밀번호는 절대 이 파일 · 저장소에 넣지 않는다.
  // 누가 무엇을 볼 수 있는지는 데이터베이스 권한(RLS)이 막는다 → supabase/schema_draft.sql
  supabaseUrl: "https://cyghwusriftgqbaonywd.supabase.co",
  supabaseKey: "sb_publishable_QgeW8-4Vu_DVjm5orJzMFg_R8ExV-4Q",

  // 카카오톡 공유(‘친구에게 보내기’를 누르면 카카오톡 공유 창이 바로 뜬다)에 쓰는 ‘JavaScript 키’.
  // 카카오 개발자 사이트 > 내 애플리케이션 > 앱 키에서 본다. 공개해도 되는 키다(REST API 키 · Admin 키 · Client Secret 은 절대 넣지 않는다).
  // 같은 곳의 ‘JavaScript SDK 도메인’에 사이트 주소를 등록해야 동작한다. 비어 있으면 휴대폰 공유 창 · 주소 복사로 넘어간다.
  kakaoJsKey: "cf81cb5b5e6d23e0316d1d838f8568dd",

  // 월급날 앱 알림(웹 푸시)의 공개키(VAPID public key · 공개해도 되는 값). 짝이 되는 개인키는 Supabase Edge Function Secrets(VAPID_KEYS)에만 있다.
  // 2026-11-20 scripts/vapid_keys.html로 만듦. 열쇠를 바꾸면 이 값도 바꾸고, 이미 알림을 켠 고객은 다시 켜야 한다. 계획: docs/plan.md
  vapidPublicKey: "BLgSFZJn0vD1GEVEQ0SVQqRIeFaehKvThBAzHZrsEOL4ouM94Cw2Lnsha4NTteDrnEmY15sHN1CTL5EL44y6hU4"
};
