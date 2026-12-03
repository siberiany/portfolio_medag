import React from "react";
import { Link } from "react-router-dom";
import { useLang } from "./i18n";
import As from "./images/as.webp";

function Apie() {
  const { t } = useLang();
  return (
    <>
      <h2 className="api">{t.about.title}</h2>
      <div className="apie">
        <div>
          {t.about.p.map((p, i) => (<p key={i}>{p}</p>))}
          <Link className="cta apie-cta" to="/kontaktai">{t.about.cta}</Link>
        </div>
        <img src={As} width="300" height="auto" alt="Meda" />
      </div>
    </>
  );
}

export default Apie;
