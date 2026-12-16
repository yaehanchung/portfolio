# Yaehan Chung Portfolio

Next.js App Router · TypeScript · 정적 사이트

## 로컬 실행

Node.js 24에서 처음에는 `npm ci`, 이후에는 `npm run dev`로 실행합니다. http://localhost:3000 에서 확인합니다.

- `npm run check`로 타입을 검사합니다.
- `npm run build`로 out 폴더에 배포본을 생성합니다. 다른 터미널에서 개발 서버가 실행 중이면 먼저 종료합니다.
- `python3 -m http.server 3000 --bind 127.0.0.1 --directory out`으로 배포본을 열고 별도 터미널에서 `npm test -- http://127.0.0.1:3000/`을 실행합니다. Chrome이 필요합니다.

## 수정 위치

- 프로젝트 목록과 상세는 content/projects.json의 배열 순서를 따릅니다. 항목 하나를 복제하고 고유한 영문 또는 숫자 id를 지정합니다. categories에는 UX, AI, Motion Design, Graphic Design, Fine Arts 중 해당 값을 넣습니다.
- 파일은 public 아래에 넣고 public을 제외한 경로를 기록합니다. thumbnail을 생략하면 cover가 쓰입니다. media 항목은 image(src, alt), video(src, poster), pdf(src, title)를 지원합니다.
- About 본문은 app/about/page.tsx, 목차는 components/BioIndex.tsx에서 수정합니다.
- 공통 메뉴와 연락처는 components/Header.tsx와 components/Contact.tsx, 포인터 효과는 lib/bloom.ts에서 관리합니다.
- 공통 색상과 그리드는 app/tokens.css, 레이아웃과 반응형 규칙은 app/globals.css에 있습니다.

## GitHub Pages

공개 가능한 자료만 public 폴더에 둡니다. 저장소 Settings → Pages → Source에서 GitHub Actions를 선택합니다. main 푸시 또는 Actions의 Portfolio Pages 수동 실행으로 배포합니다. 워크플로가 Pages의 경로를 가져와 빌드하고 out만 게시합니다. 별도 서버나 관리자 업로드 기능은 없습니다.
