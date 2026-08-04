// App shell — 외부 의존성 없는 경량 라우팅으로 페이지를 URL 경로에 매핑한다.
//   /password-confirm → PasswordConfirmPage (비밀번호 재확인)
//   /template         → DescriptionTemplatePage (화면 설계서 빈 템플릿)
//   /modal            → ModalPage (Modal 다이얼로그 단독 표시)
//   /emptystate       → ConsolePage(empty) — 테이블 0건 빈 상태 베리에이션
//   /create           → CreateObjectPage (방화벽 객체 생성 폼)
//   그 외             → ConsolePage (fallback)
// 노출 조건(기획문서 node 289-2654): 콘솔 계정 드롭다운 > [회원 정보] 선택 시 재확인 페이지로 이동.
// 모든 시각 값은 NHN 디자인 토큰(src/tokens/)에서 온다 — 이 파일은 배선만 담당한다.
import { useEffect, useState } from "react";
import { ConsolePage } from "./pages/ConsolePage";
import { PasswordConfirmPage } from "./pages/PasswordConfirmPage";
import { DescriptionTemplatePage } from "./pages/DescriptionTemplatePage";
import { ModalPage } from "./pages/ModalPage";
import { CreateObjectPage } from "./pages/CreateObjectPage";

/** 라우트 경로 상수 — 경로 문자열 중복을 막는다. */
const ROUTES = {
  console: "/",
  passwordConfirm: "/password-confirm",
  template: "/template",
  modal: "/modal",
  emptyState: "/emptystate",
  create: "/create",
} as const;

/**
 * 현재 pathname 을 구독하는 초경량 라우팅 훅(라이브러리 미사용).
 * - navigate(to): history.pushState 로 URL 변경 + 리렌더
 * - popstate(브라우저 뒤로/앞으로) 구독으로 히스토리 이동에도 동기화
 * Vite dev/preview 는 SPA fallback 이 기본이라 URL 직접 진입·새로고침도 동작한다.
 */
function usePathname() {
  const [pathname, setPathname] = useState(window.location.pathname);

  useEffect(() => {
    const onPopState = () => setPathname(window.location.pathname);
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  function navigate(to: string) {
    if (to === window.location.pathname) return;
    window.history.pushState(null, "", to);
    setPathname(to);
  }

  return { pathname, navigate };
}

export default function App() {
  const { pathname, navigate } = usePathname();

  if (pathname === ROUTES.template) {
    return <DescriptionTemplatePage />;
  }

  if (pathname === ROUTES.modal) {
    // 닫기·취소 → 콘솔로 복귀(라우팅 소유는 App).
    return <ModalPage onClose={() => navigate(ROUTES.console)} />;
  }

  if (pathname === ROUTES.emptyState) {
    return <ConsolePage empty />;
  }

  if (pathname === ROUTES.create) {
    // 취소·생성 완료 → 목록(콘솔)으로 복귀. 생성 자체(서버 반영)는 이 데모 범위 밖.
    return (
      <CreateObjectPage
        onCancel={() => navigate(ROUTES.console)}
        onCreated={() => navigate(ROUTES.console)}
      />
    );
  }

  if (pathname === ROUTES.passwordConfirm) {
    return (
      <PasswordConfirmPage
        // 데모 판정 글루(검증 소유는 호출부). 실서비스에선 서버 검증으로 교체.
        verifyPassword={(pw) => pw === "nhncloud"}
        // 설계서 02: 성공 → 마이페이지. 마이페이지 라우트가 아직 없어 콘솔로 복귀한다.
        onConfirmSuccess={() => navigate(ROUTES.console)}
      />
    );
  }

  return (
    <ConsolePage
      onAccountMenuSelect={(label) => {
        if (label === "회원 정보") navigate(ROUTES.passwordConfirm);
      }}
      onAdd={() => navigate(ROUTES.create)}
    />
  );
}
