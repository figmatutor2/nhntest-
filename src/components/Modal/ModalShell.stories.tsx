import type { Meta, StoryObj } from "@storybook/react";
import { ModalShell } from "./ModalShell";
import { Button } from "../Button/Button";

/**
 * 화면 MD_0716_P01(NF_010101_P01) — "Network Firewall 생성 정보" 확인 팝업.
 * 재사용 ModalShell(오버레이+카드+헤더+푸터 슬롯) 위에 본문(키-값 6행 + 안내 불릿)과
 * 푸터(취소=Button secondary / 생성=Button primary)를 조립한다. 모달 본체만 그리며
 * 뒤 배경은 오버레이 딤(bg-static-black/60)으로만 처리한다. 버튼은 콜백만 연결(동작 미구현).
 *
 * 모든 시각 값은 토큰 유틸리티(w-440, rounded-2, shadow-modal, type-heading-3/caption-base,
 * text-text-default/secondary, px-30·gap-12·w-90 등)로만 표현된다.
 */
const meta: Meta<typeof ModalShell> = {
  title: "Components/Modal/Network Firewall 생성 정보",
  component: ModalShell,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
  },
  argTypes: {
    title: { control: "text", description: "다이얼로그 타이틀" },
    onClose: { action: "close", description: "닫기(X) 클릭" },
    className: { control: "text", description: "카드 추가 토큰 클래스(폭 등)" },
  },
};
export default meta;

type Story = StoryObj<typeof ModalShell>;

/** 기획서 mock 값 그대로의 구성 정보 6행(좌 라벨 / 우 값). */
interface InfoRow {
  label: string;
  value: string;
  /** 값 하단 보조 텍스트(text-secondary) — 구성 방식 행 전용. */
  sub?: string;
}

const INFO_ROWS: InfoRow[] = [
  { label: "이미지명", value: "Network Firewall" },
  {
    label: "구성 방식",
    value: "단일",
    sub: "Active: KR-Pub-A / Standby: KR-Pub-B",
  },
  { label: "VPC", value: "10.10.100.0/24" },
  { label: "서브넷", value: "10.10.100.0/28" },
  { label: "NAT", value: "10.10.100.128/25" },
  { label: "외부 전송", value: "10.10.100.0/24" },
];

/** 키-값 정보 리스트(dl) — 라벨 컬럼(w-90) · 콜론 컬럼 · 값 컬럼. */
function InfoList() {
  return (
    <dl className="flex flex-col gap-12">
      {INFO_ROWS.map((row) => (
        <div key={row.label} className="flex">
          <dt className="type-caption-base w-90 shrink-0 text-text-default">
            {row.label}
          </dt>
          <span className="type-caption-base w-10 shrink-0 text-text-default">
            :
          </span>
          <dd className="type-caption-base text-text-default">
            {row.value}
            {row.sub && (
              <span className="type-caption-base block text-text-secondary">
                {row.sub}
              </span>
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** 기본 — 기획서 시안 그대로. */
export const Default: Story = {
  args: {
    title: "Network Firewall 생성 정보",
  },
  render: (args) => (
    <ModalShell
      {...args}
      className="w-440"
      footer={
        <>
          <Button variant="secondary" size="lg" onClick={() => {}}>
            취소
          </Button>
          <Button variant="primary" size="lg" onClick={() => {}}>
            Network Firewall 생성
          </Button>
        </>
      }
    >
      <div className="flex flex-col gap-24 pt-4">
        <InfoList />

        {/* 안내 불릿 1줄 */}
        <div className="flex gap-4">
          <span className="type-caption-base shrink-0 text-text-secondary">
            ·
          </span>
          <p className="type-caption-base text-text-secondary">
            Network Firewall 생성에는 몇 분 정도 걸릴 수 있습니다.
          </p>
        </div>
      </div>
    </ModalShell>
  ),
};
