/*
 * CreateObjectPage — 방화벽 객체 생성 페이지 조립본.
 * 진입 경로: ConsolePage 의 TableControls > [추가] 버튼 → 라우트 /create.
 *
 * 기존 구현 컴포넌트를 "조합만" 한다 — 신규 컴포넌트/신규 토큰 없이 prop 과 토큰 유틸리티만 사용.
 * 구조:
 *   Topbar (w-full)
 *   mainArea: LnbNavigation (w-260 고정, 세로 신축) + contentArea (flex-1)
 *     contentArea(px-50 pt-16):
 *       Navigation(Breadcrumb: Network Firewall > 객체 > 객체 생성)
 *       form: [기본 정보] · Divider · [규칙 설정] · Divider · [옵션] · 액션 버튼
 *   Footer (w-full)
 *
 * 레이아웃 규칙(layout-components.md): 골격(Topbar·LNB·Footer)은 ConsolePage 와 동일하게 재사용한다.
 * 폼 행은 좌측 라벨(w-180 고정) + 우측 필드로 배치하고, 간격은 전부 spacing 토큰만 사용한다.
 *
 * 액션(DESIGN.md §2 "한 컨테이너 = 한 Primary 액션"):
 *   [생성] 만 primary, [취소] 는 뉴트럴 secondary.
 *
 * 검증: "객체 이름" 은 필수. 미입력 제출 시 Input 의 caution(invalid) 상태를 켜고
 *   오류 문구를 aria-describedby 로 연결한다. (Input 에는 message prop 이 없어
 *   문구 렌더는 이 페이지가 토큰 유틸리티로 담당한다.)
 *
 * 유형·프로토콜은 Dropdown 의 `options` 로 실제 선택 가능하며, 값은 이 페이지가 소유한다(제어 컴포넌트).
 *   선택지 어휘는 ConsolePage 테이블의 "타입"·"프로토콜" 열 값과 맞춘다.
 *
 * raw hex/px/rgb/arbitrary 미사용 — 모든 시각 값은 src/tokens 토큰 유틸리티만 참조.
 */

import { useId, useState, type ReactNode } from "react";
import { Topbar } from "../components/Topbar/Topbar";
import { LnbNavigation } from "../components/LnbNavigation/LnbNavigation";
import { Navigation } from "../components/Navigation/Navigation";
import { Input } from "../components/Input/Input";
import { Dropdown } from "../components/Dropdown/Dropdown";
import { Checkbox } from "../components/Checkbox/Checkbox";
import { Divider } from "../components/Divider/Divider";
import { Button } from "../components/Button/Button";
import { Footer } from "../components/Footer/Footer";
import { AccountMenu } from "../components/AccountMenu/AccountMenu";

/*
 * 폼 섹션 — 제목 + 행 묶음.
 * 페이지 전용 로컬 헬퍼(ConsolePage 의 EmptyTableState 선례) — components/ 에 신규 컴포넌트를 만들지 않는다.
 * 토큰: 제목 type-body-large(text-text-default), 제목↔행 gap-16, 행 사이 gap-16.
 */
function FormSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="flex flex-col gap-16">
      <h2 className="type-body-large text-text-default">{title}</h2>
      <div className="flex flex-col gap-16">{children}</div>
    </section>
  );
}

/*
 * 폼 행 — 좌측 라벨(w-180 고정) + 우측 필드.
 * 라벨 상단 정렬: 필드 높이 32, 라벨 line-height 20 → pt-6 으로 세로 중앙을 맞춘다.
 * 토큰: 라벨↔필드 gap-16, 필수 표시 text-status-critical, 오류 문구 type-caption-small.
 * 오류 문구는 `${id}-message` 로 렌더되며, 호출부가 같은 id 를 aria-describedby 로 연결한다.
 */
function FormRow({
  id,
  label,
  required = false,
  message,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  message?: string;
  children: ReactNode;
}) {
  return (
    <div className="flex items-start gap-16">
      <label
        htmlFor={id}
        className="flex w-180 shrink-0 items-center gap-2 pt-6 type-caption-base text-text-default"
      >
        {label}
        {required ? (
          <>
            <span aria-hidden className="text-status-critical">
              *
            </span>
            <span className="sr-only">필수</span>
          </>
        ) : null}
      </label>
      <div className="flex min-w-0 flex-col gap-5">
        {children}
        {message ? (
          <p
            id={`${id}-message`}
            className="type-caption-small text-status-critical"
          >
            {message}
          </p>
        ) : null}
      </div>
    </div>
  );
}

/* 규칙 설정 선택지 — ConsolePage 테이블의 "타입"·"프로토콜" 열 값과 동일 어휘. */
const TYPE_OPTIONS = ["포트", "범위", "IP"];
const PROTOCOL_OPTIONS = ["ALL", "TCP", "UDP", "ICMP"];

export interface CreateObjectPageProps {
  /** [취소] 클릭 — 라우팅 소유는 호출부(App). */
  onCancel?: () => void;
  /** [생성] 성공(검증 통과) — 생성된 객체 이름을 전달한다. 실서비스에선 서버 생성으로 교체. */
  onCreated?: (name: string) => void;
}

export function CreateObjectPage({
  onCancel,
  onCreated,
}: CreateObjectPageProps = {}) {
  // 폼 필드 id — 라벨(htmlFor)·오류 문구(aria-describedby) 연결용.
  const nameId = useId();
  const descriptionId = useId();
  const typeId = useId();
  const protocolId = useId();
  const portId = useId();

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [objectType, setObjectType] = useState(TYPE_OPTIONS[0]);
  const [protocol, setProtocol] = useState(PROTOCOL_OPTIONS[1]);
  const [port, setPort] = useState("");
  const [applyNow, setApplyNow] = useState(true);
  const [writeLog, setWriteLog] = useState(false);
  // 제출 시도 후에만 검증 시각을 켠다(입력 전부터 빨갛게 보이지 않도록).
  const [submitted, setSubmitted] = useState(false);

  const nameInvalid = submitted && name.trim() === "";

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
    if (name.trim() === "") return;
    onCreated?.(name.trim());
  }

  return (
    <div className="flex min-h-screen flex-col bg-bg-canvas">
      <Topbar
        tabs={[
          { type: "lg", label: "NHN", icon: "company" },
          { type: "lg", label: "핑크다이어리", icon: "service" },
          { type: "md", label: "서비스 선택", icon: "setting" },
          { type: "sm", label: "파트너 센터" },
        ]}
        region="한국 리전"
        language="한국어"
        account="nhncl***@nhncloud.com"
        accountMenu={<AccountMenu />}
      />

      <div className="flex flex-1">
        <LnbNavigation
          projectItems={[
            {
              label: "Compute",
              defaultExpanded: true,
              items: [
                { label: "Instance", active: true },
                { label: "Image" },
                { label: "Auto Scale" },
              ],
            },
            { label: "Network" },
            { label: "Storage" },
          ]}
        />

        <div className="flex min-w-0 flex-1 flex-col gap-16 px-50 pt-16">
          <Navigation
            breadcrumb={["Network Firewall", "객체", "객체 생성"]}
            actions={
              <>
                <Button variant="tertiary" size="md">
                  사용자 가이드
                </Button>
                <Button variant="tertiary" size="md">
                  퀵 가이드
                </Button>
              </>
            }
          />

          <form
            className="flex flex-col gap-24 pb-40"
            onSubmit={handleSubmit}
            noValidate
          >
            <FormSection title="기본 정보">
              <FormRow
                id={nameId}
                label="객체 이름"
                required
                message={nameInvalid ? "객체 이름을 입력해 주세요." : undefined}
              >
                <Input
                  id={nameId}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  invalid={nameInvalid}
                  aria-describedby={
                    nameInvalid ? `${nameId}-message` : undefined
                  }
                  placeholder="예: web-server-http"
                />
              </FormRow>

              <FormRow id={descriptionId} label="설명">
                <Input
                  id={descriptionId}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="객체 용도를 입력해 주세요."
                />
              </FormRow>
            </FormSection>

            <Divider orientation="horizontal" />

            <FormSection title="규칙 설정">
              <FormRow id={typeId} label="유형">
                <Dropdown
                  id={typeId}
                  options={TYPE_OPTIONS}
                  value={objectType}
                  onSelect={setObjectType}
                />
              </FormRow>

              <FormRow id={protocolId} label="프로토콜">
                <Dropdown
                  id={protocolId}
                  options={PROTOCOL_OPTIONS}
                  value={protocol}
                  onSelect={setProtocol}
                />
              </FormRow>

              <FormRow id={portId} label="포트 번호">
                <Input
                  id={portId}
                  value={port}
                  onChange={(e) => setPort(e.target.value)}
                  placeholder="예: 80 또는 5000 - 6000"
                  inputMode="numeric"
                />
              </FormRow>
            </FormSection>

            <Divider orientation="horizontal" />

            <FormSection title="옵션">
              <div className="flex flex-col gap-12">
                <Checkbox
                  label="생성 후 즉시 적용"
                  checked={applyNow}
                  onChange={(e) => setApplyNow(e.target.checked)}
                />
                <Checkbox
                  label="이 객체의 트래픽 로그 기록"
                  checked={writeLog}
                  onChange={(e) => setWriteLog(e.target.checked)}
                />
              </div>
            </FormSection>

            {/* 액션 — Primary 는 [생성] 하나만(DESIGN.md §2). */}
            <div className="flex justify-end gap-8">
              <Button
                type="button"
                variant="secondary"
                size="lg"
                onClick={onCancel}
              >
                취소
              </Button>
              <Button type="submit" variant="primary" size="lg">
                생성
              </Button>
            </div>
          </form>
        </div>
      </div>

      <Footer />
    </div>
  );
}
