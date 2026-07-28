import type { Meta, StoryObj } from "@storybook/react";
import { DescriptionGuide } from "./DescriptionGuide";
import {
  TEMPLATE_HEADER,
  TEMPLATE_MARKERS,
  TEMPLATE_ROWS,
} from "./descriptionTemplate";
import templateScreen from "./template-screen.png";

/**
 * 화면 설계서(디스크립션) **빈 템플릿** — 새 설계서를 만들 때 복사해서 쓴다.
 *
 * 양식: `docs/description-template.md`
 * 값은 `descriptionTemplate.ts` 에서 가져오며, 라우트 `/template` 페이지와 동일한 내용이다.
 *
 * 사용법
 * 1. 이 스토리를 복사해 `{{...}}` 플레이스홀더를 실제 값으로 바꾼다.
 * 2. 화면 슬롯 이미지를 대상 화면(이미지 또는 페이지 컴포넌트)으로 교체하고
 *    마커 top/left 백분율을 화면에 맞게 조정한다.
 */
const meta = {
  title: "Descriptions/_템플릿",
  component: DescriptionGuide,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    design: {
      type: "figma",
      url: "https://www.figma.com/design/kcgjHPQaSHDGkXwMnFrGKi/-NHN_%EA%B3%B5%EC%9C%A0%EC%9A%A9-%EC%88%98%EC%97%85%EC%9E%90%EB%A3%8C?node-id=8511-12035",
    },
  },
} satisfies Meta<typeof DescriptionGuide>;
export default meta;

type Story = StoryObj<typeof meta>;

/** 빈 양식 — `{{...}}` 자리를 실제 값으로 채워 사용한다. */
export const 빈양식: Story = {
  args: {
    header: TEMPLATE_HEADER,
    screen: (
      <img
        src={templateScreen}
        alt="설계서 대상 화면 예시 — 실제 화면으로 교체하세요"
        className="block w-full"
      />
    ),
    markers: TEMPLATE_MARKERS,
    rows: TEMPLATE_ROWS,
  },
};
