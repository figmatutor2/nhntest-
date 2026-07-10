# Design Tokens — 매핑 테이블

Figma "NHN 실습 디자인시스템" → 코드 토큰 매핑. 추출: `get_variable_defs` (node `146-10144`).

- 변환 규칙: Figma 변수명 `/` → CSS `-` (예: `text/primary` → `--color-text-primary`).
- 구조: **Primitive → Semantic 참조**. Primitive는 `:root` 팔레트(유틸리티 미생성), Semantic만 `@theme`에서 유틸리티 생성.
- raw hex는 `src/tokens/*.tokens.css`(SSOT)에만 존재. 컴포넌트는 semantic 유틸리티만 사용.

## 진행 상태

| 카테고리 | 상태 | 파일 |
|----------|------|------|
| **Color** | ✅ 완료 | `src/tokens/colors.tokens.css` |
| Spacing (`scale/*`) | ⏳ 다음 청크 | `src/tokens/spacing.tokens.css` (예정) |
| Radius (`radius/*`) | ⏳ 다음 청크 | (예정) |
| Typography (Text Styles) | ⏳ 다음 청크 (@utility) | (예정) |
| Shadow 등 | ⏳ 다음 청크 | (예정) |

---

## Color — Primitive 팔레트

`:root` 의 `--palette-*` 변수(`--color-` 접두사 미사용). 유틸리티 미생성(semantic을 통해서만 사용).

| Figma 변수 | CSS 토큰 | 값 |
|------------|----------|-----|
| `blue/100` | `--palette-blue-100` | `#e9f1ff` |
| `blue/200` | `--palette-blue-200` | `#c8dcff` |
| `blue/300` | `--palette-blue-300` | `#a6c6ff` |
| `blue/400` | `--palette-blue-400` | `#84b1ff` |
| `blue/500` | `--palette-blue-500` | `#609afe` |
| `blue/600` | `--palette-blue-600` | `#377cf4` |
| `blue/700` | `--palette-blue-700` | `#125de6` |
| `blue/800` | `--palette-blue-800` | `#1446c8` |
| `blue/900` | `--palette-blue-900` | `#162faa` |
| `neutral/100` | `--palette-neutral-100` | `#f9f9f9` |
| `neutral/200` | `--palette-neutral-200` | `#f4f4f4` |
| `neutral/300` | `--palette-neutral-300` | `#eeeeee` |
| `neutral/400` | `--palette-neutral-400` | `#e5e5e5` |
| `neutral/500` | `--palette-neutral-500` | `#dddddd` |
| `neutral/600` | `--palette-neutral-600` | `#cccccc` |
| `neutral/700` | `--palette-neutral-700` | `#aaaaaa` |
| `neutral/800` | `--palette-neutral-800` | `#777777` |
| `neutral/850` | `--palette-neutral-850` | `#444444` |
| `neutral/900` | `--palette-neutral-900` | `#555555` |
| `red/100` | `--palette-red-100` | `#fff0f0` |
| `red/200` | `--palette-red-200` | `#ffd6d6` |
| `red/300` | `--palette-red-300` | `#ffadad` |
| `red/500` | `--palette-red-500` | `#e14040` |
| `red/700` | `--palette-red-700` | `#b31111` |
| `green/100` | `--palette-green-100` | `#f2ffe8` |
| `green/200` | `--palette-green-200` | `#c4eed4` |
| `green/300` | `--palette-green-300` | `#6fd395` |
| `green/500` | `--palette-green-500` | `#1ca653` |
| `green/700` | `--palette-green-700` | `#1a7a33` |
| `purple/100` | `--palette-purple-100` | `#f6e9ff` |
| `purple/200` | `--palette-purple-200` | `#e2c4ff` |
| `purple/300` | `--palette-purple-300` | `#bf84f5` |
| `purple/500` | `--palette-purple-500` | `#9421db` |
| `purple/700` | `--palette-purple-700` | `#6b18a0` |

## Color — Semantic 토큰

`@theme` 변수. `bg-*`, `text-*`, `border-*` 유틸리티 생성. 값은 primitive 참조.

| Figma 변수 | CSS 토큰 | 참조 primitive | 값 | 유틸리티 예 |
|------------|----------|----------------|-----|-------------|
| `static/white` | `--color-static-white` | (고정) | `#ffffff` | `text-static-white` |
| `static/black` | `--color-static-black` | (고정) | `#222222` | `bg-static-black` |
| `text/default` | `--color-text-default` | `static/black` | `#222222` | `text-text-default` |
| `text/primary` | `--color-text-primary` | `blue/700` | `#125de6` | `text-text-primary` |
| `text/secondary` | `--color-text-secondary` | `neutral/900` | `#555555` | `text-text-secondary` |
| `text/disabled` | `--color-text-disabled` | `neutral/700` | `#aaaaaa` | `text-text-disabled` |
| `bg/canvas` | `--color-bg-canvas` | `static/white` | `#ffffff` | `bg-bg-canvas` |
| `bg/surface` | `--color-bg-surface` | `neutral/100` | `#f9f9f9` | `bg-bg-surface` |
| `bg/subtle` | `--color-bg-subtle` | `neutral/200` | `#f4f4f4` | `bg-bg-subtle` |
| `bg/muted` | `--color-bg-muted` | `neutral/400` | `#e5e5e5` | `bg-bg-muted` |
| `bg/inverse` | `--color-bg-inverse` | `neutral/850` | `#444444` | `bg-bg-inverse` |
| `border/subtle` | `--color-border-subtle` | `neutral/300` | `#eeeeee` | `border-border-subtle` |
| `border/default` | `--color-border-default` | `neutral/500` | `#dddddd` | `border-border-default` |
| `border/medium` | `--color-border-medium` | `neutral/600` | `#cccccc` | `border-border-medium` |
| `border/strong` | `--color-border-strong` | `neutral/700` | `#aaaaaa` | `border-border-strong` |
| `border/primary` | `--color-border-primary` | `blue/700` | `#125de6` | `border-border-primary` |
| `border/caution` | `--color-border-caution` | `red/700` | `#b31111` | `border-border-caution` |
| `border/inverse` | `--color-border-inverse` | `static/white` | `#ffffff` | `border-border-inverse` |
| `icon/default` | `--color-icon-default` | `static/black` | `#222222` | `text-icon-default` |
| `icon/subtle` | `--color-icon-subtle` | `neutral/700` | `#aaaaaa` | `text-icon-subtle` |
| `icon/accent` | `--color-icon-accent` | `blue/700` | `#125de6` | `text-icon-accent` |
| `icon/on-white` | `--color-icon-on-white` | `neutral/100` | `#f9f9f9` | `text-icon-on-white` |
| `icon/tertiary` | `--color-icon-tertiary` | `neutral/500` | `#dddddd` | `text-icon-tertiary` |
| `interactive/primary` | `--color-interactive-primary` | `blue/700` | `#125de6` | `bg-interactive-primary` |
| `interactive/hover` | `--color-interactive-hover` | `blue/800` | `#1446c8` | `hover:bg-interactive-hover` |
| `interactive/light` | `--color-interactive-light` | `blue/100` | `#e9f1ff` | `bg-interactive-light` |
| `status/critical` | `--color-status-critical` | `red/500` | `#e14040` | `text-status-critical` |
| `status/critical-surface` | `--color-status-critical-surface` | `red/100` | `#fff0f0` | `bg-status-critical-surface` |
| `status/success` | `--color-status-success` | `green/500` | `#1ca653` | `text-status-success` |
| `status/success-surface` | `--color-status-success-surface` | `green/100` | `#f2ffe8` | `bg-status-success-surface` |
| `status/urgent` | `--color-status-urgent` | `purple/500` | `#9421db` | `text-status-urgent` |
| `status/urgent-surface` | `--color-status-urgent-surface` | `purple/100` | `#f6e9ff` | `bg-status-urgent-surface` |
| `status/info` | `--color-status-info` | `blue/400` | `#84b1ff` | `text-status-info` |
| `status/info-surface` | `--color-status-info-surface` | `blue/100` | `#e9f1ff` | `bg-status-info-surface` |
| `fill/default` | `--color-fill-default` | `static/black` | `#222222` | `bg-fill-default` |
| `fill/primary-01` | `--color-fill-primary-01` | `blue/700` | `#125de6` | `bg-fill-primary-01` |
| `fill/primary-02` | `--color-fill-primary-02` | `blue/800` | `#1446c8` | `bg-fill-primary-02` |
| `fill/secondary-01` | `--color-fill-secondary-01` | `neutral/800` | `#777777` | `bg-fill-secondary-01` |
| `fill/secondary-02` | `--color-fill-secondary-02` | `neutral/900` | `#555555` | `bg-fill-secondary-02` |
| `fill/tertiary-01` | `--color-fill-tertiary-01` | `neutral/100` | `#f9f9f9` | `bg-fill-tertiary-01` |
| `fill/subtle` | `--color-fill-subtle` | `neutral/100` | `#f9f9f9` | `bg-fill-subtle` |
| `fill/muted` | `--color-fill-muted` | `neutral/400` | `#e5e5e5` | `bg-fill-muted` |
| `fill/white` | `--color-fill-white` | `static/white` | `#ffffff` | `bg-fill-white` |

> 참고: Figma에서 `neutral/850`(#444444)이 `neutral/900`(#555555)보다 어둡다 — 원본 데이터 그대로 유지함.
