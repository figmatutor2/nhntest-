/*
 * ModalPage — Modal(Server Security Check) 다이얼로그 단독 표시 페이지. 라우트: /modal
 *
 * Modal(../components/Modal/Modal)은 카드만 렌더하고 오버레이를 갖지 않는다.
 * 딤 배경 래퍼는 Modal.stories.tsx 의 OnOverlay 스토리와 동일한 유틸리티를 그대로 재사용한다
 * (ModalShell 로 감싸지 않는다 — 셸도 자체 헤더를 갖고 있어 헤더가 2중이 된다).
 *
 * 라우팅 소유는 호출부(App) — 이 페이지는 onClose 를 콜백으로 위임만 한다.
 *
 * 토큰 매핑:
 *  딤 배경 → bg-static-black/60 (static-black 토큰 + 불투명도 모디파이어)
 *  여백    → p-40
 *  높이    → min-h-screen (중앙 정렬 기준 영역)
 *
 * raw hex/px/rgb/arbitrary 미사용.
 */

import { Modal } from "../components/Modal/Modal";

export interface ModalPageProps {
  /** 닫기(X)·취소 클릭 콜백 — 라우팅 전환은 호출부가 소유한다. */
  onClose?: () => void;
}

export function ModalPage({ onClose }: ModalPageProps) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-static-black/60 p-40">
      <Modal onClose={onClose} onCancel={onClose} />
    </div>
  );
}
