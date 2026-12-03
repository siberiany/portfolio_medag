import React, { createContext, useContext, useEffect, useState } from "react";

export const T = {
  en: {
    nav: { main: "Main.", work: "Portfolio.", about: "About me.", contact: "Contact." },
      hero: { greeting: "Welcome", title: "to my Garden of Art", tags: ["Performance creative", "Marketing"], cta: "See my work" },
    about: {
      title: "About Me",
        p: [
          "I'm Meda, a multimedia creator who has been making digital content for over ten years. I started out drawing illustrations and creating designs, and I've graduated from art and film schools. Later I became interested in marketing and ad creation: I shoot TikTok ads, make carousel posts and plan campaigns backed by market research.",
          "I hold a Multimedia BA from Vilnius Tech and studied filmmaking at Skalvija Movie Academy. I'm an artist at heart, and I love discovering new ideas and combining different technologies to create work that catches the eye and leaves its ideas stuck in the viewer's mind.",
        ],
      cta: "Let's work together",
    },
    work: {
      title: "Portfolio",
      ads: "Vertical ads", adsText: "Short-form video ads made for TikTok and Reels.",
      video: "Video", videoText: "Horizontal video, edits.",
      design: "Design", designText: "Logos, packaging, posters and illustration.",
      soon: "Coming soon",
    },
    contact: {
      title: "Lets connect.",
      text: "Have a project, an ad to make or a brand to refresh? Write to me and I'll reply within a couple of days.",
      copy: "Copy email", copied: "Copied",
    },
    lang: "LT",
    notFound: "Error 404. Page not found",
  },
  lt: {
    nav: { main: "Pradžia.", work: "Darbai.", about: "Apie mane.", contact: "Kontaktai." },
      hero: { greeting: "Sveiki", title: "į mano meno soda", tags: ["Performance kūrėja", "Marketingas"], cta: "Mano darbai" },
    about: {
      title: "Apie mane",
      p: [
        "Esu Meda, multimedijos kūrėja, skaitmeninį turinį kuriu jau daugiau nei dešimt metų. Pradėjau nuo iliustracijų piešimo, dizaino kūrimo. Baigiau dailės ir kino mokyklas. Vėliau pradėjau domėtis marketingu ir reklamų kūrimu: filmuoju TikTok reklamas, kuriu karuselinius įrašus ir planuoju kampanijas, paremtas rinkos tyrimais.",
        "Baigiau multimedijos bakalauro studijas Vilnius Tech, mokiausi kino kūrybos Skalvijos kino akademijoje. Esu menininkė širdyje ir mėgstu atrasti naujas idėjas bei kombinuoti įvairias technologijas, kad sukurčiau tinkamą kūrinį, kuris kristų į akį, o idėjos išliktų žiūrovų galvoje.",
      ],
      cta: "Dirbkime kartu",
    },
    work: {
      title: "Darbai",
      ads: "Vertikalios reklamos", adsText: "Trumpos vaizdo reklamos TikTok ir Reels platformoms.",
      video: "Video", videoText: "Horizontalūs vaizdo įrašai, montažas.",
      design: "Dizainas", designText: "Logotipai, pakuotės, plakatai ir iliustracijos.",
      soon: "Netrukus",
    },
    contact: {
      title: "Susisiekime.",
      text: "Turite projektą, reklamą ar prekės ženklą, kurį norite atnaujinti? Parašykite man ir atsakysiu per kelias dienas.",
      copy: "Kopijuoti el. paštą", copied: "Nukopijuota",
    },
    lang: "EN",
    notFound: "Klaida 404. Puslapis nerastas",
  },
};

const Ctx = createContext({ lang: "en", t: T.en, toggle: () => {} });
export const useLang = () => useContext(Ctx);

export function LangProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try { return localStorage.getItem("lang") === "lt" ? "lt" : "en"; } catch (e) { return "en"; }
  });
  useEffect(() => {
    document.documentElement.lang = lang;
    try { localStorage.setItem("lang", lang); } catch (e) {}
  }, [lang]);
  const toggle = () => setLang((l) => (l === "en" ? "lt" : "en"));
  return <Ctx.Provider value={{ lang, t: T[lang], toggle }}>{children}</Ctx.Provider>;
}
