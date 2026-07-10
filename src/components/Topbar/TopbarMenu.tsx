import { Divider } from "../Divider/Divider";

/*
 * TopbarMenu — Topbar 우측 유틸 메뉴 (리전 · 언어 · 계정).
 * 출처: Figma "NHN 실습 디자인시스템" node 135-5843 (ResourceTopbar/menu).
 *
 * 항목 사이 구분선은 범용 `Divider`(orientation=vertical)를 재사용한다.
 * 컨테이너 `py-24` 때문에 Divider의 `h-full`이 콘텐츠 높이(≈12px)로 짧게 렌더된다(Figma와 동일).
 *
 * 토큰 매핑:
 *  - 배경 bg/subtle → `bg-bg-subtle`
 *  - 텍스트 text/default(#222, 13px) → `text-text-default` + `type-caption-base`
 *  - 높이 60 → `h-60`, 상하 여백 scale/24 → `py-24`, 항목 간격 scale/10 → `gap-10`
 */
type TopbarMenuProps = {
  /** 리전 표시. */
  region?: string;
  /** 언어 표시. */
  language?: string;
  /** 계정(마스킹된 이메일 등). */
  account?: string;
  /** 기본 유틸리티에 덧붙이는 추가 Tailwind 토큰 클래스. */
  className?: string;
};

export function TopbarMenu({
  region = "한국 리전",
  language = "한국어",
  account = "nhncl***@nhncloud.com",
  className,
}: TopbarMenuProps) {
  return (
    <div
      className={[
        "flex h-60 items-center justify-end gap-10 bg-bg-subtle py-24 text-text-default",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      data-node-id="135:5843"
    >
      <span className="type-caption-base whitespace-nowrap">{region}</span>
      <Divider orientation="vertical" />
      <span className="type-caption-base whitespace-nowrap">{language}</span>
      <Divider orientation="vertical" />
      <span className="type-caption-base whitespace-nowrap">{account}</span>
    </div>
  );
}
