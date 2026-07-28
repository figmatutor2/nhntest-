/*
 * DescriptionTemplatePage — 화면 설계서(디스크립션) 빈 템플릿 페이지. 라우트: /template
 *
 * 양식: docs/description-template.md
 * 템플릿 값: ../components/DescriptionGuide/descriptionTemplate (스토리와 공용)
 *
 * 화면 슬롯 예시는 Figma "NHN_공유용 수업자료" node 8511-12035 스크린샷을 쓴다 —
 * 실제 설계서를 만들 때는 이 이미지를 대상 화면(이미지 또는 페이지 컴포넌트)으로 교체한다.
 *
 * 기존 DescriptionGuide 를 "조합만" 한다 — 신규 시각 값 없이 토큰 유틸리티만 사용.
 * raw hex/px/rgb/arbitrary 미사용.
 */

import { DescriptionGuide } from "../components/DescriptionGuide/DescriptionGuide";
import {
  TEMPLATE_HEADER,
  TEMPLATE_MARKERS,
  TEMPLATE_ROWS,
} from "../components/DescriptionGuide/descriptionTemplate";
import templateScreen from "../components/DescriptionGuide/template-screen.png";

export function DescriptionTemplatePage() {
  return (
    <div className="min-h-screen bg-bg-subtle">
      <DescriptionGuide
        header={TEMPLATE_HEADER}
        screen={
          <img
            src={templateScreen}
            alt="설계서 대상 화면 예시 — 실제 화면으로 교체하세요"
            className="block w-full"
          />
        }
        markers={TEMPLATE_MARKERS}
        rows={TEMPLATE_ROWS}
      />
    </div>
  );
}
