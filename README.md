# Yaehan Chung Portfolio

Next.js App Router · TypeScript · 정적 사이트

## 로컬 실행

Node.js 24에서 처음에는 `npm ci`, 이후에는 `npm run dev`로 실행합니다. http://localhost:3000 에서 확인합니다.

- `npm run check`로 타입을 검사합니다.
- `npm run build`로 out 폴더에 배포본을 생성합니다. 다른 터미널에서 개발 서버가 실행 중이면 먼저 종료합니다.
- `python3 -m http.server 3000 --bind 127.0.0.1 --directory out`으로 배포본을 열고 별도 터미널에서 `npm test -- http://127.0.0.1:3000/`을 실행합니다. Chrome이 필요합니다.

## 수정 위치

- About의 Projects 목록은 content/resume-projects.json에서 고칩니다. 접힌 상태에는 title, period, role, line이, 펼치면 data, work, result가 보입니다. caseStudy에 상세 페이지 id를 넣으면 "자세히 보기" 링크가 생깁니다.
- Gallery와 상세 페이지는 content/projects.json의 배열 순서를 따릅니다. 항목 하나를 복제하고 고유한 영문 또는 숫자 id를 지정합니다. categories에는 UX, AI, Motion Design, Graphic Design, Fine Arts 중 해당 값을 넣습니다.
- 파일은 public 아래에 넣고 public을 제외한 경로를 기록합니다. thumbnail을 생략하면 cover가 쓰입니다. media 항목은 image(src, alt), video(src, poster), pdf(src, title)를 지원합니다.
- Works 페이지는 content/works.json의 순서를 따릅니다. feature가 있는 항목만 화면에 나오며, 배경색(background), 글자색(ink), 한 줄 소개(line), 이미지(image)를 여기서 고칩니다. 이미지는 public/works에 배경을 지운 WebP로 넣습니다. HOP IN과 DOTS는 이미지와 상세 페이지가 준비되면 feature를 추가합니다.
- About 본문은 app/about/page.tsx, 목차는 components/BioIndex.tsx에서 수정합니다.
- 공통 메뉴와 연락처는 components/Header.tsx와 components/Contact.tsx, 포인터 효과는 lib/bloom.ts에서 관리합니다.
- 공통 색상과 그리드는 app/tokens.css, 레이아웃과 반응형 규칙은 app/globals.css에 있습니다.
- 이전 Works의 카드 벽(components/WorkWall.tsx, content/wall.json, app/styles/wall.css, public/wall)은 지금 쓰지 않지만 보관합니다.
- 디자인용 AI 스킬은 .claude/skills에 있고 .agents/skills가 같은 폴더를 가리킵니다. 언제 쓰는지는 AGENTS.md, 출처와 버전은 .claude/skills/SOURCES.md에 있습니다.

## GitHub Pages

공개 가능한 자료만 public 폴더에 둡니다. 저장소 Settings → Pages → Source에서 GitHub Actions를 선택합니다. main 푸시 또는 Actions의 Portfolio Pages 수동 실행으로 배포합니다. 워크플로가 Pages의 경로를 가져와 빌드하고 out만 게시합니다. 별도 서버나 관리자 업로드 기능은 없습니다.

## 디자인 작업과 배포

- 평소에는 `codex/develop`에서 작업하고 검증한 변경을 로컬 커밋으로 저장합니다. 별도 요청이 있을 때만 원격에 올립니다.
- 공개 요청 시 main과의 차이를 검토하고 빌드와 테스트를 통과한 변경만 main으로 병합합니다. main을 원격에 올린 뒤 Pages 성공 여부와 공개 URL을 확인합니다.
- 배포 후 codex/develop으로 돌아와 main의 변경 사항을 반영합니다. 수동 배포도 main에서만 실행합니다.
- 디자인 기준은 [스타일 가이드](design/index.html)에서 확인합니다. 로컬에서 이 파일을 브라우저로 열면 앱의 CSS를 그대로 불러옵니다.
