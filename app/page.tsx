import { asset } from "@/lib/site";

export default function Home() {
  return (
    <>
      <main className="home" aria-label="Yaehan Chung Portfolio" />
      <footer className="site-footer">
        <div className="footer-intro">
          <p>
            글로벌한 경험과 시각으로
            <br />
            성실하고 책임감 있게.
          </p>
          <div className="footer-roles" lang="en">
            <p>UX Product Designer</p>
            <p>Visual Communication Designer</p>
            <p>FDE AI Designer</p>
          </div>
        </div>
        <nav className="footer-social" aria-label="Social links">
          <a
            href="https://www.instagram.com/behart__/"
            target="_blank"
            rel="noopener"
          >
            Instagram
          </a>
          <a
            href="https://www.linkedin.com/in/%EC%98%88%ED%95%9C-%EC%A0%95-89217a34a/"
            target="_blank"
            rel="noopener"
          >
            LinkedIn
          </a>
          <a href="mailto:yaehan0308@gmail.com">Gmail</a>
        </nav>
        <div className="signature">
          <img src={asset("signature-light.png")} alt="Behart" />
        </div>
        {/* textLength keeps the Figma width when SF Pro is not available. */}
        <svg
          className="footer-name"
          viewBox="0 0 1789 298"
          role="img"
          aria-label="YAEHANCHUNG"
        >
          <text y="238" textLength="1789" lengthAdjust="spacingAndGlyphs">
            YAEHANCHUNG
          </text>
        </svg>
        <small>© 2026. yaehanchung Behart. All rights reserved.</small>
      </footer>
    </>
  );
}
