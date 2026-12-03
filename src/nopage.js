import React from "react";
import { useLang } from "./i18n";

function NoPage() {
  const { t } = useLang();
  return <h2>{t.notFound}</h2>;
}

export default NoPage;
