"use client";

import { useState, type ReactNode } from "react";
import { EMAIL, LINKS, RESUME } from "@/lib/data";
import { FileIcon, MailIcon, PinIcon, WhatsAppIcon } from "./icons";

/** Copy button in the contact list. */
function CopyButton({ text }: { text: string }) {
  const [label, setLabel] = useState("Copy");
  const onClick = () => {
    const done = () => {
      setLabel("Copied");
      setTimeout(() => setLabel("Copy"), 1500);
    };
    try {
      navigator.clipboard.writeText(text).then(done, () => setLabel("Select text"));
    } catch {
      setLabel("Select text");
    }
  };
  return (
    <button type="button" className="copy" data-copy={text} onClick={onClick}>
      {label}
    </button>
  );
}

const ext = { target: "_blank", rel: "noopener" } as const;

function LinkRow({
  href,
  label,
  sub,
  icon,
  external,
  download,
  copy,
}: {
  href: string;
  label: string;
  sub: string;
  icon: ReactNode;
  external?: boolean;
  download?: boolean;
  copy?: string;
}) {
  const extra = { ...(external ? ext : {}), ...(download ? { download: true } : {}) };
  return (
    <li>
      <a className="bubble" href={href} aria-label={label} {...extra}>
        {icon}
      </a>
      <div>
        <a className="clabel" href={href} {...extra}>
          {label}
        </a>
        <span className="csub">{sub}</span>
      </div>
      {copy && <CopyButton text={copy} />}
    </li>
  );
}

export default function Contact() {
  return (
    <section id="contact" className="section">
      <div className="wrap">
        <div className="section-head">
          <h2>Contact: your move</h2>
          <p>Hiring a data analyst? Get my resume or message me to arrange an interview.</p>
        </div>
        <div className="contact2">
          <div className="cform">
            <h3>Let&apos;s talk about your open role</h3>
            <p>I would be glad to walk you through any project on this page.</p>
            <a className="btn primary" href={RESUME} download>Download resume</a>
            <a className="btn primary" href={`mailto:${EMAIL}?subject=Interview%20request`}>Request an interview</a>
          </div>
          <ul className="cinfo">
            <LinkRow href={LINKS.linkedin} label="LinkedIn" sub="Connect with me" icon={<FileIcon />} external />
            <LinkRow
              href={LINKS.whatsapp}
              label="WhatsApp"
              sub="Chat with me on WhatsApp"
              icon={<WhatsAppIcon />}
              external
              copy="+923216878133"
            />
            <LinkRow href={`mailto:${EMAIL}`} label="Email" sub="Send me an email" icon={<MailIcon />} copy={EMAIL} />
            <li>
              <a className="bubble" href={LINKS.maps} aria-label="Open in maps" {...ext}>
                <PinIcon />
              </a>
              <div>
                <strong>Location</strong>
                <span>Islamabad, Pakistan</span>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
