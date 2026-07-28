/*
 * descriptionTemplate — 화면 설계서(디스크립션) 빈 템플릿 값.
 * 양식: docs/description-template.md
 *
 * 새 화면 설계서를 만들 때 이 상수를 복사해 플레이스홀더({{...}})만 실제 값으로 바꾼다.
 * 페이지(/template)와 Storybook 스토리가 같은 값을 공유하도록 별도 모듈로 분리했다 —
 * 템플릿 내용이 두 곳에서 어긋나지 않게 하기 위함이다.
 *
 * 시각 값 없음(데이터만) — 렌더는 DescriptionGuide 가 토큰으로 처리한다.
 */

import type {
  DescriptionGuideHeader,
  DescriptionMarker,
  DescriptionRow,
} from "./DescriptionGuide";

/** 헤더 표 5개 항목 — 값을 알 수 없는 항목은 비우되 임의 값으로 채우지 않는다(양식 규칙 4). */
export const TEMPLATE_HEADER: DescriptionGuideHeader = {
  screen: "{{화면명}}",
  screenId: "{{화면 ID}}",
  screenType: "{{화면타입}}",
  location: "{{상위 > 하위 경로}}",
  screenKind: "{{화면구분}}",
};

/**
 * 지시번호 마커 — top/left 는 화면 슬롯 대비 백분율.
 * 대상 화면 위에서 설명할 지점을 짚어 Description 행과 1:1로 연결한다.
 */
export const TEMPLATE_MARKERS: DescriptionMarker[] = [
  { number: "01", top: "56%", left: "50%" },
  { number: "02", top: "63.5%", left: "50%" },
];

/**
 * Description 행 — 보통 화면(Page) 하나 + 조작 요소(버튼·필드 등)마다 하나로 나눈다.
 * 동작은 "조건 → 결과"로 적고, 분기가 있으면 성공/실패를 각각 명시한다(양식 규칙 3).
 */
export const TEMPLATE_ROWS: DescriptionRow[] = [
  {
    number: "01",
    title: "[Page] {{화면명}}",
    sections: [
      {
        heading: "1. 노출 조건",
        items: ["{{어떤 경로·조작으로 이 화면에 도달하는지}}"],
      },
      {
        heading: "2. 검증",
        items: ["{{입력값 검증 규칙과 실패 시 화면 반응}}"],
      },
    ],
  },
  {
    number: "02",
    title: "[{{요소명}}] {{요소 유형}}",
    sections: [
      {
        heading: "1. 클릭 시",
        items: ["성공: {{결과}}", "실패: {{결과}}"],
      },
    ],
  },
];
