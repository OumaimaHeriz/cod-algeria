var __defProp = Object.defineProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: !0 });
};

// node_modules/@remix-run/dev/dist/config/defaults/entry.server.node.tsx
var entry_server_node_exports = {};
__export(entry_server_node_exports, {
  default: () => handleRequest
});
import { PassThrough } from "node:stream";
import { createReadableStreamFromReadable } from "@remix-run/node";
import { RemixServer } from "@remix-run/react";
import * as isbotModule from "isbot";
import { renderToPipeableStream } from "react-dom/server";
import { jsxDEV } from "react/jsx-dev-runtime";
var ABORT_DELAY = 5e3;
function handleRequest(request, responseStatusCode, responseHeaders, remixContext, loadContext) {
  return isBotRequest(request.headers.get("user-agent")) || remixContext.isSpaMode ? handleBotRequest(
    request,
    responseStatusCode,
    responseHeaders,
    remixContext
  ) : handleBrowserRequest(
    request,
    responseStatusCode,
    responseHeaders,
    remixContext
  );
}
function isBotRequest(userAgent) {
  return userAgent ? "isbot" in isbotModule && typeof isbotModule.isbot == "function" ? isbotModule.isbot(userAgent) : "default" in isbotModule && typeof isbotModule.default == "function" ? isbotModule.default(userAgent) : !1 : !1;
}
function handleBotRequest(request, responseStatusCode, responseHeaders, remixContext) {
  return new Promise((resolve, reject) => {
    let shellRendered = !1, { pipe, abort } = renderToPipeableStream(
      /* @__PURE__ */ jsxDEV(
        RemixServer,
        {
          context: remixContext,
          url: request.url,
          abortDelay: ABORT_DELAY
        },
        void 0,
        !1,
        {
          fileName: "node_modules/@remix-run/dev/dist/config/defaults/entry.server.node.tsx",
          lineNumber: 66,
          columnNumber: 7
        },
        this
      ),
      {
        onAllReady() {
          shellRendered = !0;
          let body = new PassThrough(), stream = createReadableStreamFromReadable(body);
          responseHeaders.set("Content-Type", "text/html"), resolve(
            new Response(stream, {
              headers: responseHeaders,
              status: responseStatusCode
            })
          ), pipe(body);
        },
        onShellError(error) {
          reject(error);
        },
        onError(error) {
          responseStatusCode = 500, shellRendered && console.error(error);
        }
      }
    );
    setTimeout(abort, ABORT_DELAY);
  });
}
function handleBrowserRequest(request, responseStatusCode, responseHeaders, remixContext) {
  return new Promise((resolve, reject) => {
    let shellRendered = !1, { pipe, abort } = renderToPipeableStream(
      /* @__PURE__ */ jsxDEV(
        RemixServer,
        {
          context: remixContext,
          url: request.url,
          abortDelay: ABORT_DELAY
        },
        void 0,
        !1,
        {
          fileName: "node_modules/@remix-run/dev/dist/config/defaults/entry.server.node.tsx",
          lineNumber: 116,
          columnNumber: 7
        },
        this
      ),
      {
        onShellReady() {
          shellRendered = !0;
          let body = new PassThrough(), stream = createReadableStreamFromReadable(body);
          responseHeaders.set("Content-Type", "text/html"), resolve(
            new Response(stream, {
              headers: responseHeaders,
              status: responseStatusCode
            })
          ), pipe(body);
        },
        onShellError(error) {
          reject(error);
        },
        onError(error) {
          responseStatusCode = 500, shellRendered && console.error(error);
        }
      }
    );
    setTimeout(abort, ABORT_DELAY);
  });
}

// app/root.jsx
var root_exports = {};
__export(root_exports, {
  default: () => App
});
import { Outlet } from "@remix-run/react";
import { jsxDEV as jsxDEV2 } from "react/jsx-dev-runtime";
function App() {
  return /* @__PURE__ */ jsxDEV2("html", { lang: "ar", dir: "rtl", children: [
    /* @__PURE__ */ jsxDEV2("head", { children: [
      /* @__PURE__ */ jsxDEV2("meta", { charSet: "utf-8" }, void 0, !1, {
        fileName: "app/root.jsx",
        lineNumber: 7,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV2("meta", { name: "viewport", content: "width=device-width, initial-scale=1" }, void 0, !1, {
        fileName: "app/root.jsx",
        lineNumber: 8,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV2("title", { children: "COD Algeria" }, void 0, !1, {
        fileName: "app/root.jsx",
        lineNumber: 9,
        columnNumber: 9
      }, this)
    ] }, void 0, !0, {
      fileName: "app/root.jsx",
      lineNumber: 6,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV2("body", { children: /* @__PURE__ */ jsxDEV2(Outlet, {}, void 0, !1, {
      fileName: "app/root.jsx",
      lineNumber: 12,
      columnNumber: 9
    }, this) }, void 0, !1, {
      fileName: "app/root.jsx",
      lineNumber: 11,
      columnNumber: 7
    }, this)
  ] }, void 0, !0, {
    fileName: "app/root.jsx",
    lineNumber: 5,
    columnNumber: 5
  }, this);
}

// app/routes/_index.jsx
var index_exports = {};
__export(index_exports, {
  default: () => Index
});
import { useState } from "react";
import { jsxDEV as jsxDEV3 } from "react/jsx-dev-runtime";
var T = {
  ar: {
    badge: "\u{1F4B5} \u0627\u0644\u062F\u0641\u0639 \u0639\u0646\u062F \u0627\u0644\u0627\u0633\u062A\u0644\u0627\u0645",
    title: "\u0623\u0643\u0645\u0644 \u0637\u0644\u0628\u0643 \u2014 \u0627\u062F\u0641\u0639 \u0639\u0646\u062F \u0627\u0644\u0648\u0635\u0648\u0644",
    name: "\u0627\u0644\u0627\u0633\u0645 \u0627\u0644\u0643\u0627\u0645\u0644",
    namePh: "\u0623\u062F\u062E\u0644 \u0627\u0633\u0645\u0643 \u0627\u0644\u0643\u0627\u0645\u0644",
    phone: "\u0631\u0642\u0645 \u0627\u0644\u0647\u0627\u062A\u0641",
    phonePh: "06XXXXXXXX",
    wilaya: "\u0627\u0644\u0648\u0644\u0627\u064A\u0629",
    wilayaPh: "\u0627\u062E\u062A\u0631 \u0627\u0644\u0648\u0644\u0627\u064A\u0629",
    baladiya: "\u0627\u0644\u0628\u0644\u062F\u064A\u0629",
    baladiyaPh: "\u0623\u062F\u062E\u0644 \u0627\u0644\u0628\u0644\u062F\u064A\u0629",
    delivery: "\u0646\u0648\u0639 \u0627\u0644\u062A\u0648\u0635\u064A\u0644",
    home: "\u062A\u0648\u0635\u064A\u0644 \u0644\u0644\u0645\u0646\u0632\u0644",
    office: "\u0627\u0633\u062A\u0644\u0627\u0645 \u0645\u0646 \u0627\u0644\u0645\u0643\u062A\u0628",
    products: "\u0633\u0639\u0631 \u0627\u0644\u0645\u0646\u062A\u062C\u0627\u062A",
    shipping: "\u0631\u0633\u0648\u0645 \u0627\u0644\u062A\u0648\u0635\u064A\u0644",
    total: "\u0627\u0644\u0645\u062C\u0645\u0648\u0639 \u0627\u0644\u0643\u0644\u064A",
    submit: "\u2705 \u062A\u0623\u0643\u064A\u062F \u0627\u0644\u0637\u0644\u0628 \u2014 \u0627\u0644\u062F\u0641\u0639 \u0639\u0646\u062F \u0627\u0644\u0627\u0633\u062A\u0644\u0627\u0645",
    successTitle: "\u062A\u0645 \u0627\u0633\u062A\u0644\u0627\u0645 \u0637\u0644\u0628\u0643 \u0628\u0646\u062C\u0627\u062D!",
    successMsg: "\u0633\u064A\u062A\u0645 \u0627\u0644\u062A\u0648\u0627\u0635\u0644 \u0645\u0639\u0643 \u0642\u0631\u064A\u0628\u0627\u064B \u0639\u0644\u0649 \u0627\u0644\u0631\u0642\u0645:",
    totalMsg: "\u0627\u0644\u0645\u062C\u0645\u0648\u0639 \u0627\u0644\u0643\u0644\u064A:",
    err_name: "\u0627\u0644\u0631\u062C\u0627\u0621 \u0625\u062F\u062E\u0627\u0644 \u0627\u0644\u0627\u0633\u0645 \u0627\u0644\u0643\u0627\u0645\u0644",
    err_phone: "\u0627\u0644\u0631\u062C\u0627\u0621 \u0625\u062F\u062E\u0627\u0644 \u0631\u0642\u0645 \u0647\u0627\u062A\u0641 \u0635\u062D\u064A\u062D",
    err_wilaya: "\u0627\u0644\u0631\u062C\u0627\u0621 \u0627\u062E\u062A\u064A\u0627\u0631 \u0627\u0644\u0648\u0644\u0627\u064A\u0629",
    err_baladiya: "\u0627\u0644\u0631\u062C\u0627\u0621 \u0625\u062F\u062E\u0627\u0644 \u0627\u0644\u0628\u0644\u062F\u064A\u0629",
    err_delivery: "\u0627\u0644\u0631\u062C\u0627\u0621 \u0627\u062E\u062A\u064A\u0627\u0631 \u0646\u0648\u0639 \u0627\u0644\u062A\u0648\u0635\u064A\u0644",
    dir: "rtl"
  },
  fr: {
    badge: "\u{1F4B5} Paiement \xE0 la livraison",
    title: "Finalisez votre commande \u2014 Payez \xE0 la livraison",
    name: "Nom complet",
    namePh: "Entrez votre nom complet",
    phone: "Num\xE9ro de t\xE9l\xE9phone",
    phonePh: "06XXXXXXXX",
    wilaya: "Wilaya",
    wilayaPh: "Choisir la wilaya",
    baladiya: "Commune",
    baladiyaPh: "Entrez la commune",
    delivery: "Type de livraison",
    home: "Livraison \xE0 domicile",
    office: "Retrait au bureau",
    products: "Prix des produits",
    shipping: "Frais de livraison",
    total: "Total",
    submit: "\u2705 Confirmer la commande \u2014 Paiement \xE0 la livraison",
    successTitle: "Votre commande a \xE9t\xE9 re\xE7ue!",
    successMsg: "Nous vous contacterons bient\xF4t au:",
    totalMsg: "Total:",
    err_name: "Veuillez entrer votre nom complet",
    err_phone: "Veuillez entrer un num\xE9ro valide",
    err_wilaya: "Veuillez choisir la wilaya",
    err_baladiya: "Veuillez entrer la commune",
    err_delivery: "Veuillez choisir le type de livraison",
    dir: "ltr"
  },
  en: {
    badge: "\u{1F4B5} Cash on Delivery",
    title: "Complete your order \u2014 Pay on delivery",
    name: "Full Name",
    namePh: "Enter your full name",
    phone: "Phone Number",
    phonePh: "06XXXXXXXX",
    wilaya: "Wilaya",
    wilayaPh: "Choose wilaya",
    baladiya: "Municipality",
    baladiyaPh: "Enter municipality",
    delivery: "Delivery Type",
    home: "Home Delivery",
    office: "Office Pickup",
    products: "Products price",
    shipping: "Shipping fee",
    total: "Total",
    submit: "\u2705 Confirm Order \u2014 Cash on Delivery",
    successTitle: "Your order was received!",
    successMsg: "We will contact you soon at:",
    totalMsg: "Total:",
    err_name: "Please enter your full name",
    err_phone: "Please enter a valid phone number",
    err_wilaya: "Please choose a wilaya",
    err_baladiya: "Please enter municipality",
    err_delivery: "Please choose delivery type",
    dir: "ltr"
  }
}, WILAYAS = [
  { name: "\u0623\u062F\u0631\u0627\u0631", home: 800, office: 600 },
  { name: "\u0627\u0644\u0634\u0644\u0641", home: 400, office: 300 },
  { name: "\u0627\u0644\u0623\u063A\u0648\u0627\u0637", home: 500, office: 400 },
  { name: "\u0623\u0645 \u0627\u0644\u0628\u0648\u0627\u0642\u064A", home: 450, office: 350 },
  { name: "\u0628\u0627\u062A\u0646\u0629", home: 450, office: 350 },
  { name: "\u0628\u062C\u0627\u064A\u0629", home: 400, office: 300 },
  { name: "\u0628\u0633\u0643\u0631\u0629", home: 450, office: 350 },
  { name: "\u0628\u0634\u0627\u0631", home: 700, office: 550 },
  { name: "\u0627\u0644\u0628\u0644\u064A\u062F\u0629", home: 350, office: 250 },
  { name: "\u0627\u0644\u0628\u0648\u064A\u0631\u0629", home: 400, office: 300 },
  { name: "\u062A\u0645\u0646\u0631\u0627\u0633\u062A", home: 900, office: 700 },
  { name: "\u062A\u0628\u0633\u0629", home: 500, office: 400 },
  { name: "\u062A\u0644\u0645\u0633\u0627\u0646", home: 500, office: 400 },
  { name: "\u062A\u064A\u0627\u0631\u062A", home: 450, office: 350 },
  { name: "\u062A\u064A\u0632\u064A \u0648\u0632\u0648", home: 400, office: 300 },
  { name: "\u0627\u0644\u062C\u0632\u0627\u0626\u0631 \u0627\u0644\u0639\u0627\u0635\u0645\u0629", home: 350, office: 250 },
  { name: "\u0627\u0644\u062C\u0644\u0641\u0629", home: 450, office: 350 },
  { name: "\u062C\u064A\u062C\u0644", home: 450, office: 350 },
  { name: "\u0633\u0637\u064A\u0641", home: 400, office: 300 },
  { name: "\u0633\u0639\u064A\u062F\u0629", home: 500, office: 400 },
  { name: "\u0633\u0643\u064A\u0643\u062F\u0629", home: 450, office: 350 },
  { name: "\u0633\u064A\u062F\u064A \u0628\u0644\u0639\u0628\u0627\u0633", home: 500, office: 400 },
  { name: "\u0639\u0646\u0627\u0628\u0629", home: 450, office: 350 },
  { name: "\u0642\u0627\u0644\u0645\u0629", home: 450, office: 350 },
  { name: "\u0642\u0633\u0646\u0637\u064A\u0646\u0629", home: 400, office: 300 },
  { name: "\u0627\u0644\u0645\u062F\u064A\u0629", home: 400, office: 300 },
  { name: "\u0645\u0633\u062A\u063A\u0627\u0646\u0645", home: 450, office: 350 },
  { name: "\u0627\u0644\u0645\u0633\u064A\u0644\u0629", home: 450, office: 350 },
  { name: "\u0645\u0639\u0633\u0643\u0631", home: 500, office: 400 },
  { name: "\u0648\u0631\u0642\u0644\u0629", home: 600, office: 450 },
  { name: "\u0648\u0647\u0631\u0627\u0646", home: 450, office: 350 },
  { name: "\u0627\u0644\u0628\u064A\u0636", home: 600, office: 450 },
  { name: "\u0625\u0644\u064A\u0632\u064A", home: 900, office: 700 },
  { name: "\u0628\u0631\u062C \u0628\u0648\u0639\u0631\u064A\u0631\u064A\u062C", home: 400, office: 300 },
  { name: "\u0628\u0648\u0645\u0631\u062F\u0627\u0633", home: 350, office: 250 },
  { name: "\u0627\u0644\u0637\u0627\u0631\u0641", home: 450, office: 350 },
  { name: "\u062A\u0646\u062F\u0648\u0641", home: 900, office: 700 },
  { name: "\u062A\u064A\u0633\u0645\u0633\u064A\u0644\u062A", home: 450, office: 350 },
  { name: "\u0627\u0644\u0648\u0627\u062F\u064A", home: 550, office: 400 },
  { name: "\u062E\u0646\u0634\u0644\u0629", home: 500, office: 400 },
  { name: "\u0633\u0648\u0642 \u0623\u0647\u0631\u0627\u0633", home: 450, office: 350 },
  { name: "\u062A\u064A\u0628\u0627\u0632\u0629", home: 350, office: 250 },
  { name: "\u0645\u064A\u0644\u0629", home: 450, office: 350 },
  { name: "\u0639\u064A\u0646 \u0627\u0644\u062F\u0641\u0644\u0649", home: 400, office: 300 },
  { name: "\u0627\u0644\u0646\u0639\u0627\u0645\u0629", home: 600, office: 450 },
  { name: "\u0639\u064A\u0646 \u062A\u064A\u0645\u0648\u0634\u0646\u062A", home: 450, office: 350 },
  { name: "\u063A\u0631\u062F\u0627\u064A\u0629", home: 600, office: 450 },
  { name: "\u063A\u0644\u064A\u0632\u0627\u0646", home: 450, office: 350 },
  { name: "\u062A\u064A\u0645\u064A\u0645\u0648\u0646", home: 800, office: 600 },
  { name: "\u0628\u0631\u062C \u0628\u0627\u062C\u064A \u0645\u062E\u062A\u0627\u0631", home: 900, office: 700 },
  { name: "\u0623\u0648\u0644\u0627\u062F \u062C\u0644\u0627\u0644", home: 500, office: 400 },
  { name: "\u0628\u0646\u064A \u0639\u0628\u0627\u0633", home: 800, office: 600 },
  { name: "\u0639\u064A\u0646 \u0635\u0627\u0644\u062D", home: 900, office: 700 },
  { name: "\u0639\u064A\u0646 \u0642\u0632\u0627\u0645", home: 900, office: 700 },
  { name: "\u062A\u0642\u0631\u062A", home: 600, office: 450 },
  { name: "\u062C\u0627\u0646\u062A", home: 900, office: 700 },
  { name: "\u0627\u0644\u0645\u063A\u064A\u0631", home: 600, office: 450 },
  { name: "\u0627\u0644\u0645\u0646\u064A\u0639\u0629", home: 700, office: 550 }
];
function Index() {
  let [lang, setLang] = useState("ar"), [wilaya, setWilaya] = useState(""), [baladiya, setBaladiya] = useState(""), [delivery, setDelivery] = useState(""), [name, setName] = useState(""), [phone, setPhone] = useState(""), [success, setSuccess] = useState(!1), [error, setError] = useState(""), t = T[lang], selectedWilaya = WILAYAS.find((w) => w.name.trim() === wilaya.trim());
  console.log("wilaya:", wilaya, "found:", selectedWilaya);
  let shippingFee = selectedWilaya && delivery ? selectedWilaya[delivery] : 0, productPrice = 2500, total = productPrice + shippingFee, inputStyle = {
    width: "100%",
    padding: "12px",
    borderRadius: "10px",
    border: "1.5px solid #ddd",
    fontSize: "15px",
    boxSizing: "border-box",
    background: "#fafafa",
    direction: "rtl",
    outline: "none",
    fontFamily: "Arial"
  }, labelStyle = {
    display: "block",
    fontWeight: "600",
    marginBottom: "6px",
    fontSize: "14px",
    color: "#333"
  };
  function handleSubmit(e) {
    if (e.preventDefault(), !name.trim())
      return setError(t.err_name);
    if (!phone.trim() || phone.trim().length < 9)
      return setError(t.err_phone);
    if (!wilaya)
      return setError(t.err_wilaya);
    if (!baladiya.trim())
      return setError(t.err_baladiya);
    if (!delivery)
      return setError(t.err_delivery);
    setError(""), setSuccess(!0);
  }
  return success ? /* @__PURE__ */ jsxDEV3("div", { style: { textAlign: "center", padding: "60px", fontFamily: "Arial", direction: t.dir }, children: [
    /* @__PURE__ */ jsxDEV3("div", { style: { fontSize: "60px" }, children: "\u{1F389}" }, void 0, !1, {
      fileName: "app/routes/_index.jsx",
      lineNumber: 172,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV3("h2", { style: { color: "#2d6a4f" }, children: t.successTitle }, void 0, !1, {
      fileName: "app/routes/_index.jsx",
      lineNumber: 173,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV3("p", { children: [
      t.successMsg,
      " ",
      /* @__PURE__ */ jsxDEV3("strong", { children: phone }, void 0, !1, {
        fileName: "app/routes/_index.jsx",
        lineNumber: 174,
        columnNumber: 25
      }, this)
    ] }, void 0, !0, {
      fileName: "app/routes/_index.jsx",
      lineNumber: 174,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV3("p", { children: [
      t.totalMsg,
      " ",
      /* @__PURE__ */ jsxDEV3("strong", { children: [
        total,
        " \u062F\u062C"
      ] }, void 0, !0, {
        fileName: "app/routes/_index.jsx",
        lineNumber: 175,
        columnNumber: 23
      }, this)
    ] }, void 0, !0, {
      fileName: "app/routes/_index.jsx",
      lineNumber: 175,
      columnNumber: 7
    }, this)
  ] }, void 0, !0, {
    fileName: "app/routes/_index.jsx",
    lineNumber: 171,
    columnNumber: 5
  }, this) : /* @__PURE__ */ jsxDEV3("div", { style: { fontFamily: "Arial", direction: t.dir, padding: "30px", maxWidth: "500px", margin: "0 auto" }, children: [
    /* @__PURE__ */ jsxDEV3("div", { style: { display: "flex", gap: "8px", marginBottom: "20px", justifyContent: "center" }, children: ["ar", "fr", "en"].map((l) => /* @__PURE__ */ jsxDEV3("button", { onClick: () => {
      setLang(l), setWilaya(""), setBaladiya(""), setDelivery(""), setError("");
    }, style: {
      padding: "6px 14px",
      borderRadius: "20px",
      cursor: "pointer",
      fontSize: "13px",
      border: lang === l ? "2px solid #2d6a4f" : "1.5px solid #ddd",
      background: lang === l ? "#f0faf5" : "#fff",
      fontWeight: lang === l ? "700" : "400",
      color: lang === l ? "#2d6a4f" : "#555"
    }, children: l === "ar" ? "\u{1F1E9}\u{1F1FF} \u0627\u0644\u0639\u0631\u0628\u064A\u0629" : l === "fr" ? "\u{1F1EB}\u{1F1F7} Fran\xE7ais" : "\u{1F1EC}\u{1F1E7} English" }, l, !1, {
      fileName: "app/routes/_index.jsx",
      lineNumber: 185,
      columnNumber: 11
    }, this)) }, void 0, !1, {
      fileName: "app/routes/_index.jsx",
      lineNumber: 183,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ jsxDEV3("div", { style: { background: "#fff", border: "2px solid #e8e0d5", borderRadius: "16px", padding: "24px", boxShadow: "0 4px 24px rgba(0,0,0,0.07)" }, children: [
      /* @__PURE__ */ jsxDEV3("div", { style: { textAlign: "center", marginBottom: "20px" }, children: [
        /* @__PURE__ */ jsxDEV3("span", { style: { background: "#fff3cd", color: "#856404", border: "1px solid #ffc107", borderRadius: "20px", padding: "4px 16px", fontSize: "13px", fontWeight: "600" }, children: t.badge }, void 0, !1, {
          fileName: "app/routes/_index.jsx",
          lineNumber: 203,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV3("h3", { style: { fontSize: "17px", fontWeight: "700", color: "#1a1a1a", margin: "8px 0 0" }, children: t.title }, void 0, !1, {
          fileName: "app/routes/_index.jsx",
          lineNumber: 206,
          columnNumber: 11
        }, this)
      ] }, void 0, !0, {
        fileName: "app/routes/_index.jsx",
        lineNumber: 202,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ jsxDEV3("form", { onSubmit: handleSubmit, children: [
        /* @__PURE__ */ jsxDEV3("div", { style: { marginBottom: "14px" }, children: [
          /* @__PURE__ */ jsxDEV3("label", { style: labelStyle, children: [
            t.name,
            " ",
            /* @__PURE__ */ jsxDEV3("span", { style: { color: "red" }, children: "*" }, void 0, !1, {
              fileName: "app/routes/_index.jsx",
              lineNumber: 213,
              columnNumber: 48
            }, this)
          ] }, void 0, !0, {
            fileName: "app/routes/_index.jsx",
            lineNumber: 213,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV3(
            "input",
            {
              type: "text",
              placeholder: t.namePh,
              value: name,
              onChange: (e) => setName(e.target.value),
              style: inputStyle
            },
            void 0,
            !1,
            {
              fileName: "app/routes/_index.jsx",
              lineNumber: 214,
              columnNumber: 13
            },
            this
          )
        ] }, void 0, !0, {
          fileName: "app/routes/_index.jsx",
          lineNumber: 212,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV3("div", { style: { marginBottom: "14px" }, children: [
          /* @__PURE__ */ jsxDEV3("label", { style: labelStyle, children: [
            t.phone,
            " ",
            /* @__PURE__ */ jsxDEV3("span", { style: { color: "red" }, children: "*" }, void 0, !1, {
              fileName: "app/routes/_index.jsx",
              lineNumber: 220,
              columnNumber: 49
            }, this)
          ] }, void 0, !0, {
            fileName: "app/routes/_index.jsx",
            lineNumber: 220,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV3(
            "input",
            {
              type: "tel",
              placeholder: t.phonePh,
              value: phone,
              onChange: (e) => setPhone(e.target.value),
              style: { ...inputStyle, direction: "ltr" }
            },
            void 0,
            !1,
            {
              fileName: "app/routes/_index.jsx",
              lineNumber: 221,
              columnNumber: 13
            },
            this
          )
        ] }, void 0, !0, {
          fileName: "app/routes/_index.jsx",
          lineNumber: 219,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV3("div", { style: { marginBottom: "14px" }, children: [
          /* @__PURE__ */ jsxDEV3("label", { style: labelStyle, children: [
            t.wilaya,
            " ",
            /* @__PURE__ */ jsxDEV3("span", { style: { color: "red" }, children: "*" }, void 0, !1, {
              fileName: "app/routes/_index.jsx",
              lineNumber: 228,
              columnNumber: 50
            }, this)
          ] }, void 0, !0, {
            fileName: "app/routes/_index.jsx",
            lineNumber: 228,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV3("select", { value: wilaya, onChange: (e) => {
            setWilaya(e.target.value), setDelivery(""), setError("");
          }, style: inputStyle, children: [
            /* @__PURE__ */ jsxDEV3("option", { value: "", children: t.wilayaPh }, void 0, !1, {
              fileName: "app/routes/_index.jsx",
              lineNumber: 234,
              columnNumber: 15
            }, this),
            WILAYAS.map((w) => /* @__PURE__ */ jsxDEV3("option", { value: w.name, children: w.name }, w.name, !1, {
              fileName: "app/routes/_index.jsx",
              lineNumber: 236,
              columnNumber: 17
            }, this))
          ] }, void 0, !0, {
            fileName: "app/routes/_index.jsx",
            lineNumber: 229,
            columnNumber: 13
          }, this)
        ] }, void 0, !0, {
          fileName: "app/routes/_index.jsx",
          lineNumber: 227,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ jsxDEV3("div", { style: { marginBottom: "14px" }, children: [
          /* @__PURE__ */ jsxDEV3("label", { style: labelStyle, children: [
            t.baladiya,
            " ",
            /* @__PURE__ */ jsxDEV3("span", { style: { color: "red" }, children: "*" }, void 0, !1, {
              fileName: "app/routes/_index.jsx",
              lineNumber: 243,
              columnNumber: 52
            }, this)
          ] }, void 0, !0, {
            fileName: "app/routes/_index.jsx",
            lineNumber: 243,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ jsxDEV3(
            "input",
            {
              type: "text",
              placeholder: t.baladiyaPh,
              value: baladiya,
              onChange: (e) => setBaladiya(e.target.value),
              style: inputStyle
            },
            void 0,
            !1,
            {
              fileName: "app/routes/_index.jsx",
              lineNumber: 244,
              columnNumber: 13
            },
            this
          )
        ] }, void 0, !0, {
          fileName: "app/routes/_index.jsx",
          lineNumber: 242,
          columnNumber: 11
        }, this),
        selectedWilaya && /* @__PURE__ */ jsxDEV3("div", { style: { marginBottom: "14px" }, children: [
          /* @__PURE__ */ jsxDEV3("label", { style: labelStyle, children: [
            t.delivery,
            " ",
            /* @__PURE__ */ jsxDEV3("span", { style: { color: "red" }, children: "*" }, void 0, !1, {
              fileName: "app/routes/_index.jsx",
              lineNumber: 251,
              columnNumber: 54
            }, this)
          ] }, void 0, !0, {
            fileName: "app/routes/_index.jsx",
            lineNumber: 251,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV3("div", { style: { display: "flex", gap: "12px" }, children: ["home", "office"].map((type) => /* @__PURE__ */ jsxDEV3("label", { style: { flex: 1, cursor: "pointer" }, children: [
            /* @__PURE__ */ jsxDEV3(
              "input",
              {
                type: "radio",
                name: "delivery",
                value: type,
                checked: delivery === type,
                onChange: (e) => setDelivery(e.target.value),
                style: { display: "none" }
              },
              void 0,
              !1,
              {
                fileName: "app/routes/_index.jsx",
                lineNumber: 255,
                columnNumber: 21
              },
              this
            ),
            /* @__PURE__ */ jsxDEV3("div", { style: {
              padding: "12px",
              borderRadius: "12px",
              textAlign: "center",
              border: delivery === type ? "2px solid #2d6a4f" : "2px solid #ddd",
              background: delivery === type ? "#f0faf5" : "#fafafa",
              cursor: "pointer"
            }, children: [
              /* @__PURE__ */ jsxDEV3("div", { style: { fontSize: "22px" }, children: type === "home" ? "\u{1F3E0}" : "\u{1F3E2}" }, void 0, !1, {
                fileName: "app/routes/_index.jsx",
                lineNumber: 265,
                columnNumber: 23
              }, this),
              /* @__PURE__ */ jsxDEV3("div", { style: { fontSize: "12px", fontWeight: "600", color: "#333", marginTop: "4px" }, children: type === "home" ? t.home : t.office }, void 0, !1, {
                fileName: "app/routes/_index.jsx",
                lineNumber: 266,
                columnNumber: 23
              }, this),
              /* @__PURE__ */ jsxDEV3("div", { style: { fontSize: "14px", fontWeight: "700", color: "#2d6a4f", marginTop: "2px" }, children: [
                selectedWilaya[type],
                " \u062F\u062C"
              ] }, void 0, !0, {
                fileName: "app/routes/_index.jsx",
                lineNumber: 269,
                columnNumber: 23
              }, this)
            ] }, void 0, !0, {
              fileName: "app/routes/_index.jsx",
              lineNumber: 259,
              columnNumber: 21
            }, this)
          ] }, type, !0, {
            fileName: "app/routes/_index.jsx",
            lineNumber: 254,
            columnNumber: 19
          }, this)) }, void 0, !1, {
            fileName: "app/routes/_index.jsx",
            lineNumber: 252,
            columnNumber: 15
          }, this)
        ] }, void 0, !0, {
          fileName: "app/routes/_index.jsx",
          lineNumber: 250,
          columnNumber: 13
        }, this),
        delivery && selectedWilaya && /* @__PURE__ */ jsxDEV3("div", { style: { background: "#f8f8f8", borderRadius: "10px", padding: "12px 14px", marginBottom: "14px" }, children: [
          /* @__PURE__ */ jsxDEV3("div", { style: { display: "flex", justifyContent: "space-between", fontSize: "14px", color: "#555", padding: "3px 0" }, children: [
            /* @__PURE__ */ jsxDEV3("span", { children: t.products }, void 0, !1, {
              fileName: "app/routes/_index.jsx",
              lineNumber: 283,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV3("span", { children: [
              productPrice,
              " \u062F\u062C"
            ] }, void 0, !0, {
              fileName: "app/routes/_index.jsx",
              lineNumber: 283,
              columnNumber: 42
            }, this)
          ] }, void 0, !0, {
            fileName: "app/routes/_index.jsx",
            lineNumber: 282,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV3("div", { style: { display: "flex", justifyContent: "space-between", fontSize: "14px", color: "#555", padding: "3px 0" }, children: [
            /* @__PURE__ */ jsxDEV3("span", { children: t.shipping }, void 0, !1, {
              fileName: "app/routes/_index.jsx",
              lineNumber: 286,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV3("span", { children: [
              shippingFee,
              " \u062F\u062C"
            ] }, void 0, !0, {
              fileName: "app/routes/_index.jsx",
              lineNumber: 286,
              columnNumber: 42
            }, this)
          ] }, void 0, !0, {
            fileName: "app/routes/_index.jsx",
            lineNumber: 285,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ jsxDEV3("div", { style: { display: "flex", justifyContent: "space-between", fontSize: "16px", fontWeight: "700", color: "#1a1a1a", borderTop: "1.5px solid #ddd", marginTop: "8px", paddingTop: "8px" }, children: [
            /* @__PURE__ */ jsxDEV3("span", { children: t.total }, void 0, !1, {
              fileName: "app/routes/_index.jsx",
              lineNumber: 289,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ jsxDEV3("span", { children: [
              total,
              " \u062F\u062C"
            ] }, void 0, !0, {
              fileName: "app/routes/_index.jsx",
              lineNumber: 289,
              columnNumber: 39
            }, this)
          ] }, void 0, !0, {
            fileName: "app/routes/_index.jsx",
            lineNumber: 288,
            columnNumber: 15
          }, this)
        ] }, void 0, !0, {
          fileName: "app/routes/_index.jsx",
          lineNumber: 281,
          columnNumber: 13
        }, this),
        error && /* @__PURE__ */ jsxDEV3("div", { style: { background: "#fff5f5", border: "1px solid #fc8181", color: "#c53030", padding: "10px", borderRadius: "8px", marginBottom: "14px", textAlign: "center", fontSize: "14px" }, children: error }, void 0, !1, {
          fileName: "app/routes/_index.jsx",
          lineNumber: 296,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV3("button", { type: "submit", style: {
          width: "100%",
          background: "linear-gradient(135deg, #2d6a4f, #40916c)",
          color: "white",
          border: "none",
          borderRadius: "12px",
          padding: "15px",
          fontSize: "16px",
          fontWeight: "700",
          cursor: "pointer",
          marginTop: "4px",
          fontFamily: "Arial"
        }, children: t.submit }, void 0, !1, {
          fileName: "app/routes/_index.jsx",
          lineNumber: 302,
          columnNumber: 11
        }, this)
      ] }, void 0, !0, {
        fileName: "app/routes/_index.jsx",
        lineNumber: 209,
        columnNumber: 9
      }, this)
    ] }, void 0, !0, {
      fileName: "app/routes/_index.jsx",
      lineNumber: 200,
      columnNumber: 7
    }, this)
  ] }, void 0, !0, {
    fileName: "app/routes/_index.jsx",
    lineNumber: 180,
    columnNumber: 5
  }, this);
}

// server-assets-manifest:@remix-run/dev/assets-manifest
var assets_manifest_default = { entry: { module: "/build/entry.client-WTKDEXF5.js", imports: ["/build/_shared/chunk-O4BRYNJ4.js", "/build/_shared/chunk-35HFX6KB.js", "/build/_shared/chunk-XGOTYLZ5.js", "/build/_shared/chunk-U4FRFQSK.js", "/build/_shared/chunk-7M6SC7J5.js", "/build/_shared/chunk-WP4BSMIE.js", "/build/_shared/chunk-UWV35TSL.js", "/build/_shared/chunk-PNG5AS42.js"] }, routes: { root: { id: "root", parentId: void 0, path: "", index: void 0, caseSensitive: void 0, module: "/build/root-S6D5UW77.js", imports: void 0, hasAction: !1, hasLoader: !1, hasClientAction: !1, hasClientLoader: !1, hasErrorBoundary: !1 }, "routes/_index": { id: "routes/_index", parentId: "root", path: void 0, index: !0, caseSensitive: void 0, module: "/build/routes/_index-APYJZJJO.js", imports: void 0, hasAction: !1, hasLoader: !1, hasClientAction: !1, hasClientLoader: !1, hasErrorBoundary: !1 } }, version: "9c05141b", hmr: { runtime: "/build/_shared/chunk-WP4BSMIE.js", timestamp: 1775586658542 }, url: "/build/manifest-9C05141B.js" };

// server-entry-module:@remix-run/dev/server-build
var mode = "development", assetsBuildDirectory = "public/build", future = { v3_fetcherPersist: !1, v3_relativeSplatPath: !1, v3_throwAbortReason: !1, v3_routeConfig: !1, v3_singleFetch: !1, v3_lazyRouteDiscovery: !1, unstable_optimizeDeps: !1 }, publicPath = "/build/", entry = { module: entry_server_node_exports }, routes = {
  root: {
    id: "root",
    parentId: void 0,
    path: "",
    index: void 0,
    caseSensitive: void 0,
    module: root_exports
  },
  "routes/_index": {
    id: "routes/_index",
    parentId: "root",
    path: void 0,
    index: !0,
    caseSensitive: void 0,
    module: index_exports
  }
};
export {
  assets_manifest_default as assets,
  assetsBuildDirectory,
  entry,
  future,
  mode,
  publicPath,
  routes
};
//# sourceMappingURL=index.js.map
