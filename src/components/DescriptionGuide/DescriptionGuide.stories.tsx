import type { Meta, StoryObj } from "@storybook/react";
import { DescriptionGuide } from "./DescriptionGuide";
import screenImg from "./password-confirm-screen.png";

/**
 * 화면 설계서 최종 산출물 예시 — 비밀번호 재확인(MY_010101).
 * 양식: docs/description-template.md · 중간 산출물: docs/descriptions/password-confirm.md.
 * 화면 슬롯(비밀번호 재확인 화면 이미지, Figma node 305-1602) 위에 지시번호 마커(01·02)를
 * 얹고, 우측에 헤더 표 + Description 표를 렌더한다.
 */
const meta: Meta<typeof DescriptionGuide> = {
  title: "Descriptions/비밀번호 재확인",
  component: DescriptionGuide,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    design: {
      type: "figma",
      url: "https://www.figma.com/design/Ugj4ksEhbVHGAJNlaZkNUq/-NHN-%EC%8B%A4%EC%8A%B5-%EB%94%94%EC%9E%90%EC%9D%B8%EC%8B%9C%EC%8A%A4%ED%85%9C?node-id=305-1602",
    },
  },
};
export default meta;

type Story = StoryObj<typeof DescriptionGuide>;

/** 비밀번호 재확인 설계서 — 마커 01=재확인 폼 영역, 02=[확인] 버튼. */
export const 비밀번호재확인: Story = {
  args: {
    header: {
      screen: "비밀번호 재확인",
      screenId: "MY_010101",
      screenType: "React",
      location: "클라우드 콘솔 > 비밀번호 재확인",
      screenKind: "Page",
    },
    screen: (
      <img
        src={screenImg}
        alt="비밀번호 재확인 화면"
        className="block w-full"
      />
    ),
    markers: [
      { number: "01", top: "56%", left: "34%" },
      { number: "02", top: "63.5%", left: "34%" },
    ],
    rows: [
      {
        number: "01",
        title: "[Page] 비밀번호 재확인",
        sections: [
          {
            heading: "1. 노출 조건",
            items: [
              "콘솔 우측 상단 계정(메일 주소) 클릭 > [회원 정보] 선택 시 NHN 클라우드 페이지로 전환되며 노출",
            ],
          },
          {
            heading: "2. 검증",
            items: [
              "비밀번호 불일치 시 입력 필드 caution 상태 + 오류 문구 노출",
            ],
          },
        ],
      },
      {
        number: "02",
        title: "[확인] 버튼",
        sections: [
          {
            heading: "1. 클릭 시",
            items: [
              "성공: 재인증 유효시간 1시간 부여, 마이페이지로 이동",
              "실패: 페이지 유지, 입력 필드 caution 상태로 전환",
            ],
          },
        ],
      },
    ],
  },
};
