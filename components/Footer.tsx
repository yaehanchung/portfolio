import { asset } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div>
        <img
          src={asset("signature.png")}
          alt="Behart"
          width={1144}
          height={281}
        />
        <p>
          글로벌한 경험과 시각으로
          <br />
          성실하고 책임감 있게.
        </p>
      </div>
      <div>
        <nav aria-label="Social links">
          <a href="mailto:yaehan0308@gmail.com">Gmail</a>
          <a
            href="https://www.linkedin.com/in/%EC%98%88%ED%95%9C-%EC%A0%95-89217a34a/"
            target="_blank"
            rel="noopener"
          >
            LinkedIn
          </a>
          <a
            href="https://www.instagram.com/behart__/"
            target="_blank"
            rel="noopener"
          >
            Instagram
          </a>
        </nav>
        <small>© 2026 Yaehan Chung</small>
      </div>
    </footer>
  );
}
