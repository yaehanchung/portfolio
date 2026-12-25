import { asset } from "@/lib/site";
import BioIndex from "@/components/BioIndex";
export const metadata = { title: "About" };
export default function About() {
  return (
    <main className="about">
      <img
        className="portrait"
        src={asset("profile-yaehan.jpg")}
        width="640"
        height="960"
        alt="정예한 프로필 사진"
      />
      <BioIndex />
      <header className="bio">
        <div className="intro">
          <h1 lang="en">Yaehan Chung</h1>
          <p className="statement">
            현장의 목소리를 직접 듣고,{" "}
            <br />
            반복되는 불편을 데이터로 확인해{" "}
            <br />
            화면을 설계하는 UX 프로덕트 디자이너 정예한입니다.
          </p>
        </div>
      </header>
      <div className="about-content">
        <section className="resume" id="experience">
          <h2 lang="en">Work Experiences</h2>
          <div className="entries">
            <article className="about-entry">
              <div>
                <h3>
                  <a href="https://www.epiclang.cc/">에픽어학원</a>
                </h3>
                <p className="about-meta">
                  <time dateTime="2025-08-02">2025.08.02</time>–
                  <time dateTime="2025-08-25">08.25</time>
                </p>
                <p className="about-role">UX/UI &amp; 콘텐츠 개발 인턴</p>
                <p>
                  중등 학습자용 영어 어휘 카드와 학습 콘텐츠를 디자인했습니다.
                  학생 참여형 이벤트를 기획하고 행사에 맞춰 내부 공간을
                  재구성했습니다.
                </p>
              </div>
            </article>
            <article className="about-entry">
              <div>
                <h3>
                  <a href="https://www.hddn.io/#hddn">
                    히든피겨스 디자인 컨설팅
                  </a>
                </h3>
                <p className="about-meta">
                  <time dateTime="2025-06-23">2025.06.23</time>–
                  <time dateTime="2025-08-22">08.22</time>
                </p>
                <p className="about-role">UX 디자인 인턴</p>
                <p>
                  한국투자부동산신탁 웹 리뉴얼에서 GUI·아이콘을 설계해 상용
                  서비스에 적용했습니다. LG U+ AICC 프로젝트에서는 기능과 화면
                  흐름을 분석하고, 재사용 가능한 와이어프레임 컴포넌트와 GUI
                  표현 기준을 가이드로 정리했습니다.
                </p>
              </div>
            </article>
            <article className="about-entry">
              <div>
                <h3>
                  <a href="https://pubgesports.com/en" lang="en">
                    PUBG Global Championship 2019
                  </a>
                </h3>
                <p className="about-meta">
                  <time dateTime="2019-11">2019.11</time>
                </p>
                <p className="about-role">팀 핸들러·통역 · 단기 계약</p>
                <p>
                  호주 참가팀 Vendetta의 통역과 현장 운영을 맡고, 팀과 운영진 간
                  의사소통을 지원했습니다.
                </p>
              </div>
            </article>
          </div>
        </section>
        <section className="resume" id="education">
          <h2 lang="en">Education</h2>
          <div className="entries">
            <article className="about-entry">
              <div>
                <h3>한동대학교 콘텐츠융합디자인학부</h3>
                <p className="about-meta">
                  <time dateTime="2020-03">2020.03</time>–
                  <time dateTime="2027-02">2027.02</time>
                  <br />
                  졸업 예정
                </p>
                <p>제품디자인·시각디자인 복수전공</p>
                <p className="about-role">
                  전체 학점 3.82 · 전공 학점 4.07 / 4.5
                </p>
              </div>
            </article>
            <article className="about-entry">
              <div>
                <h3>
                  EFAP ·{" "}
                  <span lang="fr">
                    École des nouveaux métiers de la communication
                  </span>
                </h3>
                <p className="about-meta">
                  <time dateTime="2024-09">2024.09</time>–
                  <time dateTime="2024-12">12</time>
                </p>
                <p>Digital Marketing &amp; Communication · 프랑스 파리 유학</p>
              </div>
            </article>
            <article className="about-entry">
              <div>
                <h3 lang="en">Grace International School</h3>
                <p className="about-meta">
                  <time dateTime="2016-08">2016.08</time>–
                  <time dateTime="2019-05">2019.05</time>
                </p>
                <p>태국 치앙마이</p>
              </div>
            </article>
          </div>
        </section>
        <section className="resume" id="awards">
          <h2 lang="en">Awards</h2>
          <div className="entries">
            <article className="about-entry">
              <div>
                <h3>ICAD 국제 디자인 공모전 · Bronze</h3>
                <p className="about-meta">
                  <time dateTime="2026">2026</time>
                </p>
                <p>한국과학예술융합학회 · 한국전시산업융합연구원</p>
              </div>
            </article>
            <article className="about-entry">
              <div>
                <h3>BISTA 국제 디자인 공모전 · Finalist</h3>
                <p className="about-meta">
                  <time dateTime="2025-11-20">2025.11.20</time>
                </p>
                <p>
                  음악의 주제인 시간의 흐름을 반복·중첩·왜곡으로 표현하고,
                  생성형 AI를 활용해 정적 포스터를 무빙 포스터로 확장했습니다.
                </p>
              </div>
            </article>
            <article className="about-entry">
              <div>
                <h3>육군 인권 UCC 공모전 · 법무실장상</h3>
                <p className="about-meta">
                  <time dateTime="2023-06-24">2023.06.24</time>
                </p>
                <p>출품 영상의 기획과 연출을 맡아 전국 8위에 선정됐습니다.</p>
              </div>
            </article>
          </div>
        </section>
        <section className="resume" id="activities">
          <h2 lang="en">Activities</h2>
          <div className="entries">
            <article className="about-entry">
              <div>
                <h3>글로벌 FDE Academy 1기</h3>
                <p className="about-meta">2026.11.15–11.19</p>
                <p>
                  AXMOS·팝업스튜디오 과정에서 실전 프로젝트 5개를 수행하며 문제
                  정의, PRD 작성, AI 에이전트 설계, API·MCP 연동을 실습했습니다.
                </p>
              </div>
            </article>
            <article className="about-entry">
              <div>
                <h3>졸업전시 BX 임원단 · Identity 팀</h3>
                <p className="about-meta">2026.03–11</p>
                <p>
                  전시 브랜드를 영상으로 확장하고, 전시장 대형 스크린에 상영할
                  모션그래픽을 제작했습니다.
                </p>
              </div>
            </article>
            <article className="about-entry">
              <div>
                <h3>한국HCI학회 2026 학술대회 · 운영 스태프</h3>
                <p className="about-meta">2026.01.25–01.28</p>
                <p>
                  논문 발표·포스터 전시 세션을 지원하고 현장 접수와 참가자
                  동선을 관리했습니다.
                </p>
              </div>
            </article>
            <article className="about-entry">
              <div>
                <h3>UX학회 The Answer · 임원 PM</h3>
                <p className="about-meta">2025.09–12</p>
                <p>
                  툴 스터디와 사례 분석 세션을 기획하고, 대학 메타버스
                  프로젝트의 GUI 설계와 개발팀 협업을 진행했습니다.
                </p>
              </div>
            </article>
            <article className="about-entry">
              <div>
                <h3>ICAD 국제 디자인 공모전 · 대표 TA</h3>
                <p className="about-meta">2025.10–11</p>
                <p>
                  교수진과 협업해 작품 정보와 제출 현황을 정리하고 출품 절차를
                  관리했습니다.
                </p>
              </div>
            </article>
            <article className="about-entry">
              <div>
                <h3>BISTA 국제 디자인 공모전 · 출품 TA</h3>
                <p className="about-meta">2025.06–08</p>
                <p>
                  참가자 33명의 포스터 작품과 출품 자료를 취합하고 제출을
                  지원했습니다.
                </p>
              </div>
            </article>
            <article className="about-entry">
              <div>
                <h3>UX학회 The Answer · UX 리서치</h3>
                <p className="about-meta">2025.03–06</p>
                <p>
                  사용자·트렌드 리서치를 수행하고 Gen Z AI 상담 서비스를
                  설계했습니다.
                </p>
              </div>
            </article>
            <article className="about-entry">
              <div>
                <h3>타코 팝업 부스 · 인터랙티브 BX</h3>
                <p className="about-meta">2025.05.07–05.17</p>
                <p>
                  축구 테마의 팝업 공간과 방문객이 참여하는 주문 인터랙션을
                  설계했습니다.
                </p>
              </div>
            </article>
            <article className="about-entry">
              <div>
                <h3>포항 여성소망센터 · 홍보 디자인 봉사</h3>
                <p className="about-meta">2025.03–06</p>
                <p>센터 홍보용 시각 자료와 콘텐츠를 제작했습니다.</p>
              </div>
            </article>
            <article className="about-entry">
              <div>
                <h3>HEC 한동영어캠프 · Fleet/Storage Manager</h3>
                <p className="about-meta">2024.07–08</p>
                <p>캠프 운영에 필요한 물품과 장비를 관리했습니다.</p>
              </div>
            </article>
            <article className="about-entry">
              <div>
                <h3>FMB 여름캠프 · BX 디자인</h3>
                <p className="about-meta">2024.06–07</p>
                <p>
                  포스터, 명찰, 배너, 현수막 및 SNS 홍보 영상을 제작했습니다.
                </p>
              </div>
            </article>
            <article className="about-entry">
              <div>
                <h3>Writer’s Block · 시집 편집 디자인</h3>
                <p className="about-meta">2023.09–10</p>
                <p>시집의 페이지 그리드와 타이포그래피를 설계했습니다.</p>
              </div>
            </article>
            <article className="about-entry">
              <div>
                <h3>Nameless Camp · 운영·홍보</h3>
                <p className="about-meta">
                  2021.12–2022.01
                  <br />
                  2021.06–08
                </p>
                <p>
                  운영팀장으로 일정과 역할을 조율했고, 홍보 디자인을 맡았을 때는
                  SNS 시각 자료와 카드뉴스, 영상을 제작했습니다.
                </p>
              </div>
            </article>
          </div>
        </section>
        <section className="resume" id="international">
          <h2 lang="en">International</h2>
          <div className="entries">
            <dl className="about-facts">
              <div className="about-entry">
                <dt>프랑스</dt>
                <dd>
                  파리 유학 (2024.08–2025.01) · 교육 목적 체류 (2013.01–06)
                </dd>
              </div>
              <div className="about-entry">
                <dt>태국</dt>
                <dd>교육 목적 거주 (2016.08–2019.05)</dd>
              </div>
              <div className="about-entry">
                <dt>라오스</dt>
                <dd>이민·거주 (2001.03–2016.07)</dd>
              </div>
              <div className="about-entry">
                <dt>미국</dt>
                <dd>임시 거주 (2007.08–2008.06)</dd>
              </div>
            </dl>
          </div>
        </section>
        <section className="resume" id="languages">
          <h2 lang="en">Linguistic Skills</h2>
          <div className="entries">
            <dl className="about-facts">
              <div className="about-entry">
                <dt>영어</dt>
                <dd>
                  상급·원어민 수준{" "}
                  <span className="about-fact-detail">OPIc IM3 (2025.08)</span>
                </dd>
              </div>
              <div className="about-entry">
                <dt>프랑스어</dt>
                <dd>
                  중상급{" "}
                  <span className="about-fact-detail">
                    DELF B1 (2014.03) ·{" "}
                    <span lang="fr">
                      Diplôme national du brevet, Mention Assez Bien
                    </span>{" "}
                    (2016.06)
                  </span>
                </dd>
              </div>
              <div className="about-entry">
                <dt>라오스어</dt>
                <dd>기초</dd>
              </div>
            </dl>
          </div>
        </section>
        <section className="resume" id="tools">
          <h2 lang="en">Tools</h2>
          <div className="entries">
            <dl className="about-facts">
              <div className="about-entry">
                <dt>UX/UI</dt>
                <dd>Figma, ProtoPie</dd>
              </div>
              <div className="about-entry">
                <dt>모션·영상</dt>
                <dd>After Effects, Premiere Pro</dd>
              </div>
              <div className="about-entry">
                <dt>그래픽</dt>
                <dd>Illustrator, Photoshop, Procreate</dd>
              </div>
              <div className="about-entry">
                <dt>3D</dt>
                <dd>Blender (MCP), Rhino (MCP)</dd>
              </div>
              <div className="about-entry">
                <dt>LLM·에이전트</dt>
                <dd>ChatGPT, Codex, Claude, Claude Code, Gemini, NotebookLM</dd>
              </div>
              <div className="about-entry">
                <dt>생성형 디자인</dt>
                <dd>Higgsfield (Seedance 2.5), Midjourney, Magnific, Vizcom</dd>
              </div>
              <div className="about-entry">
                <dt>문서·정리</dt>
                <dd>Notion</dd>
              </div>
            </dl>
          </div>
        </section>
      </div>
    </main>
  );
}
