import React from "react";
import { useLang } from "./i18n";
import { VERTICAL_ADS, VIDEO_PLAYLISTS, DESIGN } from "./portfolio_data";

const embed = (id) => `https://www.youtube-nocookie.com/embed/${id}`;
const list = (id) => `https://www.youtube-nocookie.com/embed/videoseries?list=${id}`;

function Section({ id, title, text, children }) {
  return (
    <section id={id} className="sekcija">
      <h2>{title}</h2>
      <p className="sekcija-tekstas">{text}</p>
      {children}
    </section>
  );
}

function Darbai() {
  const { t, lang } = useLang();
  const w = t.work;
  const soon = (n, cls) => Array.from({ length: n }, (_, i) => <div key={i} className={`frame soon ${cls}`}>{w.soon}</div>);

  return (
    <div className="darbai">
      <h2 className="api">{w.title}</h2>
      <nav className="sekcijos">
        <a href="#design">{w.design}</a>
        <a href="#video">{w.video}</a>
        <a href="#ads">{w.ads}</a>
      </nav>
          
          <Section id="design" title={w.design} text={w.designText}>
            <div className="design-grid">
              {DESIGN.map((d) => (
                <figure key={d.src}>
                  <img src={d.src} alt={d[lang]} loading="lazy" />
                  <figcaption>{d[lang]}</figcaption>
                </figure>
              ))}
            </div>
          </Section>

          <Section id="video" title={w.video} text={w.videoText}>
              <div className="video-grid">
                {VIDEO_PLAYLISTS.length
                  ? VIDEO_PLAYLISTS.map((v) => (
                      <figure key={v.id || v.playlist}>
                        <iframe className="frame wide" src={v.id ? embed(v.id) : list(v.playlist)} title={v[lang] || w.video} loading="lazy" allowFullScreen />
                        <figcaption>{v[lang]}</figcaption>
                      </figure>
                    ))
                  : soon(1, "wide")}
              </div>
          </Section>
          
      <Section id="ads" title={w.ads} text={w.adsText}>
          <div className="ads-grid">
            {VERTICAL_ADS.length
              ? VERTICAL_ADS.map((v) => (
                  <figure key={v.id}>
                    <iframe className="frame vert" src={embed(v.id)} title={v[lang] || w.ads} loading="lazy" allowFullScreen />
                    <figcaption>{v[lang]}</figcaption>
                  </figure>
                ))
              : soon(3, "vert")}
          </div>
      </Section>

    </div>
  );
}

export default Darbai;
