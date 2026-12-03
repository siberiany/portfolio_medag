import React from "react";
import { Link } from "react-router-dom";
import { useLang } from "./i18n";

function Pradinis() {
  const { t } = useLang();
  return (
    <div className="pradinis">
      <h1>{t.hero.greeting}</h1>
      <h2>{t.hero.title}</h2>
      <p className="ivadas">
        {t.hero.tags.map((tag) => (<React.Fragment key={tag}>{tag}<br /></React.Fragment>))}
      </p>
      <Link className="cta" to="/darbai">{t.hero.cta}</Link>
    </div>
  );
}

export default Pradinis;
