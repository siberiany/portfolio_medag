import React, { useState } from "react";
import { useLang } from "./i18n";
import { CONTACT } from "./portfolio_data";
import darbas4 from "./images/darbas3.webp";

function Kontaktai() {
  const { t } = useLang();
  const [copied, setCopied] = useState(false);
  const copy = () => {
    if (navigator.clipboard) navigator.clipboard.writeText(CONTACT.email).then(() => setCopied(true));
  };
  return (
          <div className="kontaktai">
            <div className="kontaktai-turinys">
              <div>
                <h2 className="api">{t.contact.title}</h2>
                <p>{t.contact.text}</p>
                <a className="el-pastas" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
                <button type="button" className="kopijuoti" onClick={copy}>{copied ? t.contact.copied : t.contact.copy}</button>
                <ul className="nuorodos">
                  {CONTACT.links.filter((l) => l.url).map((l) => (
                    <li key={l.name}><a href={l.url} target="_blank" rel="noreferrer">{l.name}</a></li>
                  ))}
                </ul>
              </div>
              <img src={darbas4} alt="" />
            </div>
          </div>
  );
}

export default Kontaktai;
