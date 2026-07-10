// App shell — token-based only. 모든 시각 값은 NHN 디자인 토큰(src/tokens/)에서 온다.
// 색: semantic 컬러 유틸 / 간격·라디우스: Figma scale 유틸 / 타이포: type-* @utility.
export default function App() {
  return (
    <main className="min-h-screen bg-bg-canvas text-text-default">
      <div className="mx-auto max-w-2xl px-16 py-50">
        <p className="type-caption-base text-text-primary">Design System Harness</p>
        <h1 className="mt-8 type-display text-text-default">토큰 기반 스캐폴드</h1>
        <p className="mt-12 type-body-small text-text-secondary">
          모든 시각 값은{" "}
          <code className="rounded-2 bg-bg-muted px-4 py-2 type-caption-base">src/tokens</code>{" "}
          토큰만 참조합니다. 하드코딩은 도구 레벨에서 자동 차단됩니다.
        </p>

        <div className="mt-24 flex gap-12">
          <button
            type="button"
            className="rounded-18 bg-interactive-primary px-16 py-8 type-body-base text-static-white hover:bg-interactive-hover"
          >
            Primary
          </button>
          <button
            type="button"
            className="rounded-18 border border-border-default bg-bg-canvas px-16 py-8 type-body-base text-text-default hover:bg-bg-subtle"
          >
            Secondary
          </button>
        </div>
      </div>
    </main>
  );
}
