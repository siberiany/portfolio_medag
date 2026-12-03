import React from "react";
import { Outlet } from "react-router-dom";

import "./stiliai.css";
import { useLang } from "./i18n";

import Headeris from "./komponentu_biblioteka/headeris";
import Meniu from "./komponentu_biblioteka/meniu";
import Footeris from "./komponentu_biblioteka/footeris";


function Layoutas() {
  let kontaktu_masyvas = [""];

  const { t, toggle } = useLang();
  let meniu_komandos = [
    { adresas: "/", pavadinimas: t.nav.main },
    { adresas: "/darbai", pavadinimas: t.nav.work },
    { adresas: "/apie", pavadinimas: t.nav.about },
    { adresas: "/kontaktai", pavadinimas: t.nav.contact },
  ];

  return (
    <>
      <Headeris
        stilius={{ padding: "20px" }}
        logo="logo.webp"
        logo_plotis="65px"
      />

      <Meniu
        komandos={meniu_komandos}
        klase="meniu"
          stilius={{ }}
        kalba={<button type="button" className="kalba" onClick={toggle} aria-label="Change language">{t.lang}</button>}
      />
      <div className="turinys">
        <Outlet />
      </div>

      <Footeris
        pavadinimas=""
        elementai={kontaktu_masyvas}
        stilius={{ color: "white", padding: "20px" }}
      />
    </>
  );
}

export default Layoutas;

