import React from "react";
import { createRoot } from "react-dom/client";
import i18n from "i18next";
import { initReactI18next } from "react-i18next";
const theme = new URLSearchParams(location.search).get("theme") || "light";
document.documentElement.className = theme;
import "REPO_ROOT/src/renderer/assets/styles/index.css";
import "REPO_ROOT/src/renderer/assets/styles/tailwind.css";
import en from "REPO_ROOT/src/renderer/i18n/locales/en-us.json";
import zh from "REPO_ROOT/src/renderer/i18n/locales/zh-cn.json";
const lng = location.search.slice(1, 3);
await i18n
  .use(initReactI18next)
  .init({
    lng,
    resources: { en: { translation: en }, zh: { translation: zh } },
    keySeparator: false,
  });

import { AddSubscriptionDialog } from "editor";
function Page() {
  const [open, setOpen] = React.useState(false);
  const trigger = React.useRef<HTMLButtonElement>(null);
  return (
    <div style={{ padding: 36 }}>
      <button ref={trigger} onClick={() => setOpen(true)}>
        {i18n.t("marketplace.subscription.add")}
      </button>
      <AddSubscriptionDialog
        open={open}
        onClose={() => setOpen(false)}
        onAdded={() => setOpen(false)}
        onReturnFocus={() => trigger.current?.focus()}
      />
    </div>
  );
}
createRoot(document.getElementById("root")!).render(<Page />);
