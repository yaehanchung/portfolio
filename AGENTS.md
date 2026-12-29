<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## 디자인 작업 규칙

디자인이나 화면 문구를 바꿀 때 `.claude/skills`의 스킬을 씁니다. 스킬의 제안이 아래와 충돌하면 위에 있는 것이 우선합니다.

1. John의 요청과 이미 확정한 결정
2. 지금 사이트의 디자인: Apple처럼 단순한 화면, Works는 프로젝트마다 전체 폭 색상 섹션 하나, `app/tokens.css`의 색과 글꼴
3. 스킬의 제안

| 할 일                               | 스킬                                            |
| ----------------------------------- | ----------------------------------------------- |
| 새 화면이나 큰 수정의 방향 잡기     | frontend-design, apple-design                   |
| 완성한 화면의 점검과 다듬기         | impeccable                                      |
| 접근성, 터치, 반응형 기준 찾기      | ui-ux-pro-max (`--domain ux`, `--stack nextjs`) |
| 페이지 전환 효과                    | vercel-react-view-transitions                   |
| 브라우저에서 동작 확인              | webapp-testing (기본 검사는 `npm test`)         |
| 발표 자료처럼 사이트 밖의 색상 테마 | theme-factory                                   |
| 문구에서 상투적인 표현 빼기         | humanizer-zh                                    |

- ui-ux-pro-max의 `--design-system`과 theme-factory로 사이트의 색, 글꼴, 스타일을 새로 정하지 않습니다. John이 요청할 때만 씁니다.
- humanizer-zh는 중국어용입니다. 한국어 문구에는 사실을 보태지 않기, 과장과 반복 빼기 같은 원칙만 적용하고 중국어 문장 규칙은 쓰지 않습니다.
