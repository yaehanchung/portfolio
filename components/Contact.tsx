"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useEffect, useState } from "react";
import { asset } from "@/lib/site";
import { followBloom, bindColorBloom } from "@/lib/bloom";
export default function Contact({
  direct,
  ko,
}: {
  direct: boolean;
  ko: boolean;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const router = useRouter();
  const [label, setLabel] = useState("Copy email");
  const timer = useRef<number>(0);
  useEffect(() => {
    const el = dialog.current!;
    const control = new AbortController();
    for (const card of el.querySelectorAll<HTMLElement>(".card")) {
      for (const type of ["pointerenter", "pointermove"] as const)
        card.addEventListener(type, followBloom, { signal: control.signal });
    }
    bindColorBloom(
      el.querySelector<HTMLButtonElement>(".bloom-trigger")!,
      control.signal,
    );
    return () => {
      control.abort();
      window.clearTimeout(timer.current);
    };
  }, []);
  useEffect(() => {
    if (direct) dialog.current?.showModal();
    else dialog.current?.close();
  }, [direct]);
  async function copy() {
    const email = dialog.current!.querySelector("#email")!;
    try {
      await navigator.clipboard.writeText(email.textContent!);
      setLabel("Copied");
    } catch {
      window.getSelection()?.selectAllChildren(email);
      setLabel("Select & copy");
    }
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setLabel("Copy email"), 2000);
  }
  return (
    <>
      <button
        className="text-button contact"
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
      >
        {ko ? "연락처" : "Contact"} <img src={asset("contact.svg")} alt="" />
      </button>
      <dialog
        ref={dialog}
        className="contact-dialog"
        aria-labelledby="contact-title"
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
        onClose={() => {
          if (direct && location.pathname.endsWith("/contact/"))
            router.replace("/");
        }}
      >
        <div className="contact-panel">
          <header className="contact-heading">
            <h2 id="contact-title">Contact</h2>
            <form method="dialog">
              <button className="text-button contact-close">Close</button>
            </form>
          </header>
          <div className="contact-grid">
            <section className="card identity">
              <button
                className="bloom-trigger"
                type="button"
                aria-label="Play color bloom"
              >
                <span aria-hidden="true">✦</span>
              </button>
              <Link
                className="identity-link"
                href="/about/"
                onClick={() => (direct ? undefined : dialog.current?.close())}
              >
                <img
                  src={asset("profile-yaehan.jpg")}
                  width="640"
                  height="960"
                  alt=""
                />
                <div>
                  <h3>Yaehan Chung</h3>
                  <p>
                    Product UX Design
                    <br />
                    Visual Design
                  </p>
                </div>
              </Link>
            </section>
            <section className="card email">
              <div className="card-top">
                <h3>Email</h3>
                <button
                  className="text-button"
                  id="copy"
                  type="button"
                  aria-live="polite"
                  onClick={copy}
                >
                  {label}
                </button>
              </div>
              <a id="email" href="mailto:yaehan0308@gmail.com">
                yaehan0308@gmail.com
              </a>
            </section>
            <a
              className="card linkedin"
              href="https://www.linkedin.com/in/%EC%98%88%ED%95%9C-%EC%A0%95-89217a34a/"
              target="_blank"
              rel="noopener"
            >
              <div className="card-top">
                LinkedIn <span aria-hidden="true">↗</span>
              </div>
              <span>Yaehan Chung</span>
            </a>
            <a
              className="card instagram"
              href="https://www.instagram.com/behart__/"
              target="_blank"
              rel="noopener"
            >
              <div className="card-top">
                Instagram <span aria-hidden="true">↗</span>
              </div>
              <span>@behart__</span>
            </a>
          </div>
        </div>
      </dialog>
    </>
  );
}
