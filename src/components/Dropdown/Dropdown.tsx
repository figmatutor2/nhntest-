/*
 * Dropdown — NHN 디자인시스템 ControlResource/Dropdown.
 * 출처: Figma "NHN 실습 디자인시스템" node 130-4443 (state=default·hover·select·caution·disabled).
 *
 * 범위: Figma 심볼은 5종 모두 "닫힌 트리거"(h32)만 존재하고 열림 패널 디자인이 없다.
 *   따라서 트리거 시각은 Figma 를 그대로 따르고, **옵션 목록 패널은 Figma 원본이 없어
 *   기존 토큰·선례에서 유도해 설계했다**(/new-component 경로). 유도 근거는 하단 "패널 설계 근거" 참조.
 *
 * 하위호환: `options` 를 넘기지 않으면 패널 관련 DOM 을 아예 만들지 않고
 *   기존과 동일한 단일 <button> 트리거만 렌더한다(기존 사용처 무변경).
 *
 * 상태(state) → 구현:
 *  - hover    → 실제 `:hover` (border/default → border/strong)
 *  - disabled → 네이티브 `disabled` (레이블 opacity-40, 화살표는 유지)
 *  - caution  → `invalid` prop = 검증 오류. aria-invalid 연결 + border/caution
 *  - select   → "포커스·열림(활성)" 상태. `:focus-visible` 로 구동하며,
 *               `active` prop 또는 패널 열림 시 동일 시각(흰 배경 + border/strong)이 적용된다.
 *
 * 토큰 매핑 (Figma 변수 → 프로젝트 토큰):
 *  배경   bg/surface       → bg-bg-surface   (default·hover·caution·disabled)
 *         fill/white       → bg-fill-white   (select·active·열림)
 *  보더   border/default   → border-border-default
 *         border/strong    → border-border-strong  (hover·select·active)
 *         border/caution   → border-border-caution (caution)
 *  레이블 text/default     → text-text-default (disabled 시 opacity-40)
 *  아이콘 ic/arrowDown     → <Icon name="arrow-down">, text-icon-default
 *  라운드 radius/2         → rounded-2
 *  최소폭 min-width 117    → min-w-117 (--spacing-117)
 *  여백   pl 12 / pr 6 / py 6 → pl-12 pr-6 py-6
 *  간격   scale/4          → gap-4
 *  타이포 Body 13 R        → type-caption-base
 *
 * 패널 설계 근거 (Figma 원본 없음 — 지어내지 않고 기존 선례에서 유도):
 *  배경·보더  bg-bg-canvas + border-border-subtle → AccountMenu(이 시스템의 유일한 드롭다운 패널) 동일
 *  그림자     없음                                → DESIGN.md §5 (shadow-modal 외 임의 그림자 금지)
 *  위치       absolute top-full z-50              → TopbarMenu 가 AccountMenu 를 띄우는 방식과 동일
 *  라운드     rounded-2                           → 트리거와 동일
 *  최대높이   max-h-180 + overflow-y-auto         → 기존 --spacing-180
 *  항목 여백  px-12 py-6                          → 트리거(pl-12 py-6)와 좌측 정렬을 맞춤
 *  항목 타이포 type-caption-base                  → 트리거와 동일
 *  선택 항목  text-text-primary                   → DESIGN.md §2 "선택 상태"는 primary 허용
 *  활성/hover bg-bg-surface                       → DESIGN.md §2 primary 대면적 채색 금지 → 뉴트럴 배경
 *
 * 접근성: 트리거에 포커스를 유지한 채 aria-activedescendant 로 활성 항목을 가리키는
 *   listbox-button 패턴. 키보드는 전부 트리거에서 처리한다.
 *   ArrowUp/Down 이동 · Enter/Space 선택 · Escape 닫기(포커스 복귀) · Tab 닫기 · 바깥 클릭 닫기.
 *
 * raw hex/px/rgb/arbitrary 미사용 — 모든 시각 값은 src/tokens 토큰 유틸리티만 참조.
 */

import {
  useEffect,
  useId,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
} from "react";
import { Icon } from "../icons/Icon";

const BASE =
  "inline-flex items-center gap-4 min-w-117 pl-12 pr-6 py-6 rounded-2 border border-solid text-left text-icon-default cursor-pointer disabled:cursor-not-allowed";

/** 배경·보더는 상태별로 완전 지정(같은 속성 유틸리티 충돌 방지 — Button 패턴과 동일). */
function triggerState(invalid: boolean, disabled: boolean, active: boolean) {
  if (invalid) return "bg-bg-surface border-border-caution";
  if (disabled) return "bg-bg-surface border-border-default";
  if (active) return "bg-fill-white border-border-strong";
  return "bg-bg-surface border-border-default enabled:hover:border-border-strong focus-visible:bg-fill-white focus-visible:border-border-strong";
}

export interface DropdownProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "children" | "value" | "defaultValue" | "onSelect"
> {
  /** 트리거에 표시할 레이블. `options` 사용 시엔 선택값이 없을 때의 대체 표시로 쓰인다. */
  label?: ReactNode;
  /** 검증 오류(caution) 상태 — aria-invalid 연결 + border/caution. */
  invalid?: boolean;
  /** 열림·활성(select) 상태 강제 — 포커스 시각(흰 배경 + border/strong)과 동일. */
  active?: boolean;
  /** 선택 옵션 목록. 미지정이면 패널 없이 트리거만 렌더한다(기존 동작). */
  options?: string[];
  /** 선택값(제어 컴포넌트). 지정하면 내부 상태 대신 이 값이 표시된다. */
  value?: string;
  /** 초기 선택값(비제어 컴포넌트). */
  defaultValue?: string;
  /** 옵션 선택 콜백. */
  onSelect?: (value: string) => void;
}

export function Dropdown({
  label = "label",
  invalid = false,
  active = false,
  disabled = false,
  type = "button",
  className,
  options,
  value,
  defaultValue,
  onSelect,
  onClick,
  onKeyDown,
  ...rest
}: DropdownProps) {
  const listId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const [open, setOpen] = useState(false);
  // 비제어 선택값. `value` 가 오면 그쪽이 우선한다.
  const [internalValue, setInternalValue] = useState(defaultValue);
  // 키보드 하이라이트 위치(선택값과 별개). -1 = 없음.
  const [activeIndex, setActiveIndex] = useState(-1);

  const hasPanel = options != null && options.length > 0;
  const selected = value ?? internalValue;
  const opened = hasPanel && open && !disabled;

  // 바깥 클릭으로 닫기 — 열려 있을 때만 구독한다.
  useEffect(() => {
    if (!opened) return;
    function handlePointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [opened]);

  function openPanel() {
    if (!hasPanel) return;
    const index = options.findIndex((option) => option === selected);
    setActiveIndex(index >= 0 ? index : 0);
    setOpen(true);
  }

  function selectAt(option: string) {
    if (value === undefined) setInternalValue(option);
    onSelect?.(option);
    setOpen(false);
    triggerRef.current?.focus();
  }

  function handleClick(event: MouseEvent<HTMLButtonElement>) {
    onClick?.(event);
    if (!hasPanel || disabled) return;
    if (opened) setOpen(false);
    else openPanel();
  }

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    onKeyDown?.(event);
    if (!hasPanel || disabled) return;

    if (event.key === "Escape") {
      if (!opened) return;
      event.preventDefault();
      setOpen(false);
      triggerRef.current?.focus();
      return;
    }

    if (event.key === "Tab") {
      if (opened) setOpen(false);
      return;
    }

    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (!opened) {
        openPanel();
        return;
      }
      const step = event.key === "ArrowDown" ? 1 : -1;
      setActiveIndex(
        (index) => (index + step + options.length) % options.length,
      );
      return;
    }

    if (event.key === "Enter" || event.key === " ") {
      // 네이티브 버튼 활성화(click)를 막아 토글이 중복 실행되지 않게 한다.
      event.preventDefault();
      if (!opened) {
        openPanel();
        return;
      }
      if (activeIndex >= 0) selectAt(options[activeIndex]);
      else setOpen(false);
    }
  }

  const trigger = (
    <button
      ref={triggerRef}
      type={type}
      disabled={disabled}
      aria-haspopup="listbox"
      aria-expanded={hasPanel ? opened : active}
      aria-controls={opened ? listId : undefined}
      aria-activedescendant={
        opened && activeIndex >= 0
          ? `${listId}-option-${activeIndex}`
          : undefined
      }
      aria-invalid={invalid || undefined}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      className={[
        BASE,
        triggerState(invalid, disabled, active || opened),
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      data-node-id="130:4443"
      {...rest}
    >
      <span
        className={[
          "flex-1 min-w-0 type-caption-base text-text-default",
          disabled ? "opacity-40" : "",
        ]
          .filter(Boolean)
          .join(" ")}
      >
        {hasPanel ? (selected ?? label) : label}
      </span>
      <Icon name="arrow-down" />
    </button>
  );

  // 패널이 없으면 기존과 동일하게 트리거만 반환한다(래퍼 DOM 도 만들지 않는다).
  if (!hasPanel) return trigger;

  return (
    <div ref={rootRef} className="relative inline-flex">
      {trigger}
      {opened && (
        <ul
          id={listId}
          role="listbox"
          className="absolute left-0 top-full z-50 max-h-180 w-full overflow-y-auto rounded-2 border border-solid border-border-subtle bg-bg-canvas"
        >
          {options.map((option, index) => (
            <li
              key={option}
              id={`${listId}-option-${index}`}
              role="option"
              aria-selected={option === selected}
              onClick={() => selectAt(option)}
              onMouseEnter={() => setActiveIndex(index)}
              className={[
                "cursor-pointer px-12 py-6 type-caption-base",
                option === selected ? "text-text-primary" : "text-text-default",
                index === activeIndex ? "bg-bg-surface" : "bg-bg-canvas",
              ].join(" ")}
            >
              {option}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
