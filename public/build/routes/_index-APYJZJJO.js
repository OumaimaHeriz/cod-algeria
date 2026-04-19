import {
  require_jsx_dev_runtime
} from "/build/_shared/chunk-XGOTYLZ5.js";
import {
  require_react
} from "/build/_shared/chunk-7M6SC7J5.js";
import {
  createHotContext
} from "/build/_shared/chunk-WP4BSMIE.js";
import "/build/_shared/chunk-UWV35TSL.js";
import {
  __toESM
} from "/build/_shared/chunk-PNG5AS42.js";

// app/routes/_index.jsx
var import_react = __toESM(require_react());
var import_jsx_dev_runtime = __toESM(require_jsx_dev_runtime());
if (!window.$RefreshReg$ || !window.$RefreshSig$ || !window.$RefreshRuntime$) {
  console.warn("remix:hmr: React Fast Refresh only works when the Remix compiler is running in development mode.");
} else {
  prevRefreshReg = window.$RefreshReg$;
  prevRefreshSig = window.$RefreshSig$;
  window.$RefreshReg$ = (type, id) => {
    window.$RefreshRuntime$.register(type, '"app/routes/_index.jsx"' + id);
  };
  window.$RefreshSig$ = window.$RefreshRuntime$.createSignatureFunctionForTransform;
}
var prevRefreshReg;
var prevRefreshSig;
var _s = $RefreshSig$();
if (import.meta) {
  import.meta.hot = createHotContext(
    //@ts-expect-error
    "app/routes/_index.jsx"
  );
  import.meta.hot.lastModified = "1775495974366.4553";
}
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
};
var WILAYAS = [{
  name: "\u0623\u062F\u0631\u0627\u0631",
  home: 800,
  office: 600
}, {
  name: "\u0627\u0644\u0634\u0644\u0641",
  home: 400,
  office: 300
}, {
  name: "\u0627\u0644\u0623\u063A\u0648\u0627\u0637",
  home: 500,
  office: 400
}, {
  name: "\u0623\u0645 \u0627\u0644\u0628\u0648\u0627\u0642\u064A",
  home: 450,
  office: 350
}, {
  name: "\u0628\u0627\u062A\u0646\u0629",
  home: 450,
  office: 350
}, {
  name: "\u0628\u062C\u0627\u064A\u0629",
  home: 400,
  office: 300
}, {
  name: "\u0628\u0633\u0643\u0631\u0629",
  home: 450,
  office: 350
}, {
  name: "\u0628\u0634\u0627\u0631",
  home: 700,
  office: 550
}, {
  name: "\u0627\u0644\u0628\u0644\u064A\u062F\u0629",
  home: 350,
  office: 250
}, {
  name: "\u0627\u0644\u0628\u0648\u064A\u0631\u0629",
  home: 400,
  office: 300
}, {
  name: "\u062A\u0645\u0646\u0631\u0627\u0633\u062A",
  home: 900,
  office: 700
}, {
  name: "\u062A\u0628\u0633\u0629",
  home: 500,
  office: 400
}, {
  name: "\u062A\u0644\u0645\u0633\u0627\u0646",
  home: 500,
  office: 400
}, {
  name: "\u062A\u064A\u0627\u0631\u062A",
  home: 450,
  office: 350
}, {
  name: "\u062A\u064A\u0632\u064A \u0648\u0632\u0648",
  home: 400,
  office: 300
}, {
  name: "\u0627\u0644\u062C\u0632\u0627\u0626\u0631 \u0627\u0644\u0639\u0627\u0635\u0645\u0629",
  home: 350,
  office: 250
}, {
  name: "\u0627\u0644\u062C\u0644\u0641\u0629",
  home: 450,
  office: 350
}, {
  name: "\u062C\u064A\u062C\u0644",
  home: 450,
  office: 350
}, {
  name: "\u0633\u0637\u064A\u0641",
  home: 400,
  office: 300
}, {
  name: "\u0633\u0639\u064A\u062F\u0629",
  home: 500,
  office: 400
}, {
  name: "\u0633\u0643\u064A\u0643\u062F\u0629",
  home: 450,
  office: 350
}, {
  name: "\u0633\u064A\u062F\u064A \u0628\u0644\u0639\u0628\u0627\u0633",
  home: 500,
  office: 400
}, {
  name: "\u0639\u0646\u0627\u0628\u0629",
  home: 450,
  office: 350
}, {
  name: "\u0642\u0627\u0644\u0645\u0629",
  home: 450,
  office: 350
}, {
  name: "\u0642\u0633\u0646\u0637\u064A\u0646\u0629",
  home: 400,
  office: 300
}, {
  name: "\u0627\u0644\u0645\u062F\u064A\u0629",
  home: 400,
  office: 300
}, {
  name: "\u0645\u0633\u062A\u063A\u0627\u0646\u0645",
  home: 450,
  office: 350
}, {
  name: "\u0627\u0644\u0645\u0633\u064A\u0644\u0629",
  home: 450,
  office: 350
}, {
  name: "\u0645\u0639\u0633\u0643\u0631",
  home: 500,
  office: 400
}, {
  name: "\u0648\u0631\u0642\u0644\u0629",
  home: 600,
  office: 450
}, {
  name: "\u0648\u0647\u0631\u0627\u0646",
  home: 450,
  office: 350
}, {
  name: "\u0627\u0644\u0628\u064A\u0636",
  home: 600,
  office: 450
}, {
  name: "\u0625\u0644\u064A\u0632\u064A",
  home: 900,
  office: 700
}, {
  name: "\u0628\u0631\u062C \u0628\u0648\u0639\u0631\u064A\u0631\u064A\u062C",
  home: 400,
  office: 300
}, {
  name: "\u0628\u0648\u0645\u0631\u062F\u0627\u0633",
  home: 350,
  office: 250
}, {
  name: "\u0627\u0644\u0637\u0627\u0631\u0641",
  home: 450,
  office: 350
}, {
  name: "\u062A\u0646\u062F\u0648\u0641",
  home: 900,
  office: 700
}, {
  name: "\u062A\u064A\u0633\u0645\u0633\u064A\u0644\u062A",
  home: 450,
  office: 350
}, {
  name: "\u0627\u0644\u0648\u0627\u062F\u064A",
  home: 550,
  office: 400
}, {
  name: "\u062E\u0646\u0634\u0644\u0629",
  home: 500,
  office: 400
}, {
  name: "\u0633\u0648\u0642 \u0623\u0647\u0631\u0627\u0633",
  home: 450,
  office: 350
}, {
  name: "\u062A\u064A\u0628\u0627\u0632\u0629",
  home: 350,
  office: 250
}, {
  name: "\u0645\u064A\u0644\u0629",
  home: 450,
  office: 350
}, {
  name: "\u0639\u064A\u0646 \u0627\u0644\u062F\u0641\u0644\u0649",
  home: 400,
  office: 300
}, {
  name: "\u0627\u0644\u0646\u0639\u0627\u0645\u0629",
  home: 600,
  office: 450
}, {
  name: "\u0639\u064A\u0646 \u062A\u064A\u0645\u0648\u0634\u0646\u062A",
  home: 450,
  office: 350
}, {
  name: "\u063A\u0631\u062F\u0627\u064A\u0629",
  home: 600,
  office: 450
}, {
  name: "\u063A\u0644\u064A\u0632\u0627\u0646",
  home: 450,
  office: 350
}, {
  name: "\u062A\u064A\u0645\u064A\u0645\u0648\u0646",
  home: 800,
  office: 600
}, {
  name: "\u0628\u0631\u062C \u0628\u0627\u062C\u064A \u0645\u062E\u062A\u0627\u0631",
  home: 900,
  office: 700
}, {
  name: "\u0623\u0648\u0644\u0627\u062F \u062C\u0644\u0627\u0644",
  home: 500,
  office: 400
}, {
  name: "\u0628\u0646\u064A \u0639\u0628\u0627\u0633",
  home: 800,
  office: 600
}, {
  name: "\u0639\u064A\u0646 \u0635\u0627\u0644\u062D",
  home: 900,
  office: 700
}, {
  name: "\u0639\u064A\u0646 \u0642\u0632\u0627\u0645",
  home: 900,
  office: 700
}, {
  name: "\u062A\u0642\u0631\u062A",
  home: 600,
  office: 450
}, {
  name: "\u062C\u0627\u0646\u062A",
  home: 900,
  office: 700
}, {
  name: "\u0627\u0644\u0645\u063A\u064A\u0631",
  home: 600,
  office: 450
}, {
  name: "\u0627\u0644\u0645\u0646\u064A\u0639\u0629",
  home: 700,
  office: 550
}];
function Index() {
  _s();
  const [lang, setLang] = (0, import_react.useState)("ar");
  const [wilaya, setWilaya] = (0, import_react.useState)("");
  const [baladiya, setBaladiya] = (0, import_react.useState)("");
  const [delivery, setDelivery] = (0, import_react.useState)("");
  const [name, setName] = (0, import_react.useState)("");
  const [phone, setPhone] = (0, import_react.useState)("");
  const [success, setSuccess] = (0, import_react.useState)(false);
  const [error, setError] = (0, import_react.useState)("");
  const t = T[lang];
  const selectedWilaya = WILAYAS.find((w) => w.name.trim() === wilaya.trim());
  console.log("wilaya:", wilaya, "found:", selectedWilaya);
  const shippingFee = selectedWilaya && delivery ? selectedWilaya[delivery] : 0;
  const productPrice = 2500;
  const total = productPrice + shippingFee;
  const inputStyle = {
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
  };
  const labelStyle = {
    display: "block",
    fontWeight: "600",
    marginBottom: "6px",
    fontSize: "14px",
    color: "#333"
  };
  function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim())
      return setError(t.err_name);
    if (!phone.trim() || phone.trim().length < 9)
      return setError(t.err_phone);
    if (!wilaya)
      return setError(t.err_wilaya);
    if (!baladiya.trim())
      return setError(t.err_baladiya);
    if (!delivery)
      return setError(t.err_delivery);
    setError("");
    setSuccess(true);
  }
  if (success)
    return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { style: {
      textAlign: "center",
      padding: "60px",
      fontFamily: "Arial",
      direction: t.dir
    }, children: [
      /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { style: {
        fontSize: "60px"
      }, children: "\u{1F389}" }, void 0, false, {
        fileName: "app/routes/_index.jsx",
        lineNumber: 393,
        columnNumber: 7
      }, this),
      /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h2", { style: {
        color: "#2d6a4f"
      }, children: t.successTitle }, void 0, false, {
        fileName: "app/routes/_index.jsx",
        lineNumber: 396,
        columnNumber: 7
      }, this),
      /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", { children: [
        t.successMsg,
        " ",
        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("strong", { children: phone }, void 0, false, {
          fileName: "app/routes/_index.jsx",
          lineNumber: 399,
          columnNumber: 25
        }, this)
      ] }, void 0, true, {
        fileName: "app/routes/_index.jsx",
        lineNumber: 399,
        columnNumber: 7
      }, this),
      /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", { children: [
        t.totalMsg,
        " ",
        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("strong", { children: [
          total,
          " \u062F\u062C"
        ] }, void 0, true, {
          fileName: "app/routes/_index.jsx",
          lineNumber: 400,
          columnNumber: 23
        }, this)
      ] }, void 0, true, {
        fileName: "app/routes/_index.jsx",
        lineNumber: 400,
        columnNumber: 7
      }, this)
    ] }, void 0, true, {
      fileName: "app/routes/_index.jsx",
      lineNumber: 387,
      columnNumber: 23
    }, this);
  return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { style: {
    fontFamily: "Arial",
    direction: t.dir,
    padding: "30px",
    maxWidth: "500px",
    margin: "0 auto"
  }, children: [
    /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { style: {
      display: "flex",
      gap: "8px",
      marginBottom: "20px",
      justifyContent: "center"
    }, children: ["ar", "fr", "en"].map((l) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", { onClick: () => {
      setLang(l);
      setWilaya("");
      setBaladiya("");
      setDelivery("");
      setError("");
    }, style: {
      padding: "6px 14px",
      borderRadius: "20px",
      cursor: "pointer",
      fontSize: "13px",
      border: lang === l ? "2px solid #2d6a4f" : "1.5px solid #ddd",
      background: lang === l ? "#f0faf5" : "#fff",
      fontWeight: lang === l ? "700" : "400",
      color: lang === l ? "#2d6a4f" : "#555"
    }, children: l === "ar" ? "\u{1F1E9}\u{1F1FF} \u0627\u0644\u0639\u0631\u0628\u064A\u0629" : l === "fr" ? "\u{1F1EB}\u{1F1F7} Fran\xE7ais" : "\u{1F1EC}\u{1F1E7} English" }, l, false, {
      fileName: "app/routes/_index.jsx",
      lineNumber: 417,
      columnNumber: 38
    }, this)) }, void 0, false, {
      fileName: "app/routes/_index.jsx",
      lineNumber: 411,
      columnNumber: 7
    }, this),
    /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { style: {
      background: "#fff",
      border: "2px solid #e8e0d5",
      borderRadius: "16px",
      padding: "24px",
      boxShadow: "0 4px 24px rgba(0,0,0,0.07)"
    }, children: [
      /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { style: {
        textAlign: "center",
        marginBottom: "20px"
      }, children: [
        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { style: {
          background: "#fff3cd",
          color: "#856404",
          border: "1px solid #ffc107",
          borderRadius: "20px",
          padding: "4px 16px",
          fontSize: "13px",
          fontWeight: "600"
        }, children: t.badge }, void 0, false, {
          fileName: "app/routes/_index.jsx",
          lineNumber: 450,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h3", { style: {
          fontSize: "17px",
          fontWeight: "700",
          color: "#1a1a1a",
          margin: "8px 0 0"
        }, children: t.title }, void 0, false, {
          fileName: "app/routes/_index.jsx",
          lineNumber: 461,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "app/routes/_index.jsx",
        lineNumber: 446,
        columnNumber: 9
      }, this),
      /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("form", { onSubmit: handleSubmit, children: [
        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { style: {
          marginBottom: "14px"
        }, children: [
          /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("label", { style: labelStyle, children: [
            t.name,
            " ",
            /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { style: {
              color: "red"
            }, children: "*" }, void 0, false, {
              fileName: "app/routes/_index.jsx",
              lineNumber: 475,
              columnNumber: 48
            }, this)
          ] }, void 0, true, {
            fileName: "app/routes/_index.jsx",
            lineNumber: 475,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("input", { type: "text", placeholder: t.namePh, value: name, onChange: (e) => setName(e.target.value), style: inputStyle }, void 0, false, {
            fileName: "app/routes/_index.jsx",
            lineNumber: 478,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "app/routes/_index.jsx",
          lineNumber: 472,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { style: {
          marginBottom: "14px"
        }, children: [
          /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("label", { style: labelStyle, children: [
            t.phone,
            " ",
            /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { style: {
              color: "red"
            }, children: "*" }, void 0, false, {
              fileName: "app/routes/_index.jsx",
              lineNumber: 485,
              columnNumber: 49
            }, this)
          ] }, void 0, true, {
            fileName: "app/routes/_index.jsx",
            lineNumber: 485,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("input", { type: "tel", placeholder: t.phonePh, value: phone, onChange: (e) => setPhone(e.target.value), style: {
            ...inputStyle,
            direction: "ltr"
          } }, void 0, false, {
            fileName: "app/routes/_index.jsx",
            lineNumber: 488,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "app/routes/_index.jsx",
          lineNumber: 482,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { style: {
          marginBottom: "14px"
        }, children: [
          /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("label", { style: labelStyle, children: [
            t.wilaya,
            " ",
            /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { style: {
              color: "red"
            }, children: "*" }, void 0, false, {
              fileName: "app/routes/_index.jsx",
              lineNumber: 498,
              columnNumber: 50
            }, this)
          ] }, void 0, true, {
            fileName: "app/routes/_index.jsx",
            lineNumber: 498,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("select", { value: wilaya, onChange: (e) => {
            setWilaya(e.target.value);
            setDelivery("");
            setError("");
          }, style: inputStyle, children: [
            /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("option", { value: "", children: t.wilayaPh }, void 0, false, {
              fileName: "app/routes/_index.jsx",
              lineNumber: 506,
              columnNumber: 15
            }, this),
            WILAYAS.map((w) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("option", { value: w.name, children: w.name }, w.name, false, {
              fileName: "app/routes/_index.jsx",
              lineNumber: 507,
              columnNumber: 33
            }, this))
          ] }, void 0, true, {
            fileName: "app/routes/_index.jsx",
            lineNumber: 501,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "app/routes/_index.jsx",
          lineNumber: 495,
          columnNumber: 11
        }, this),
        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { style: {
          marginBottom: "14px"
        }, children: [
          /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("label", { style: labelStyle, children: [
            t.baladiya,
            " ",
            /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { style: {
              color: "red"
            }, children: "*" }, void 0, false, {
              fileName: "app/routes/_index.jsx",
              lineNumber: 515,
              columnNumber: 52
            }, this)
          ] }, void 0, true, {
            fileName: "app/routes/_index.jsx",
            lineNumber: 515,
            columnNumber: 13
          }, this),
          /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("input", { type: "text", placeholder: t.baladiyaPh, value: baladiya, onChange: (e) => setBaladiya(e.target.value), style: inputStyle }, void 0, false, {
            fileName: "app/routes/_index.jsx",
            lineNumber: 518,
            columnNumber: 13
          }, this)
        ] }, void 0, true, {
          fileName: "app/routes/_index.jsx",
          lineNumber: 512,
          columnNumber: 11
        }, this),
        selectedWilaya && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { style: {
          marginBottom: "14px"
        }, children: [
          /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("label", { style: labelStyle, children: [
            t.delivery,
            " ",
            /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { style: {
              color: "red"
            }, children: "*" }, void 0, false, {
              fileName: "app/routes/_index.jsx",
              lineNumber: 525,
              columnNumber: 54
            }, this)
          ] }, void 0, true, {
            fileName: "app/routes/_index.jsx",
            lineNumber: 525,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { style: {
            display: "flex",
            gap: "12px"
          }, children: ["home", "office"].map((type) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("label", { style: {
            flex: 1,
            cursor: "pointer"
          }, children: [
            /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("input", { type: "radio", name: "delivery", value: type, checked: delivery === type, onChange: (e) => setDelivery(e.target.value), style: {
              display: "none"
            } }, void 0, false, {
              fileName: "app/routes/_index.jsx",
              lineNumber: 536,
              columnNumber: 21
            }, this),
            /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { style: {
              padding: "12px",
              borderRadius: "12px",
              textAlign: "center",
              border: delivery === type ? "2px solid #2d6a4f" : "2px solid #ddd",
              background: delivery === type ? "#f0faf5" : "#fafafa",
              cursor: "pointer"
            }, children: [
              /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { style: {
                fontSize: "22px"
              }, children: type === "home" ? "\u{1F3E0}" : "\u{1F3E2}" }, void 0, false, {
                fileName: "app/routes/_index.jsx",
                lineNumber: 547,
                columnNumber: 23
              }, this),
              /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { style: {
                fontSize: "12px",
                fontWeight: "600",
                color: "#333",
                marginTop: "4px"
              }, children: type === "home" ? t.home : t.office }, void 0, false, {
                fileName: "app/routes/_index.jsx",
                lineNumber: 550,
                columnNumber: 23
              }, this),
              /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { style: {
                fontSize: "14px",
                fontWeight: "700",
                color: "#2d6a4f",
                marginTop: "2px"
              }, children: [
                selectedWilaya[type],
                " \u062F\u062C"
              ] }, void 0, true, {
                fileName: "app/routes/_index.jsx",
                lineNumber: 558,
                columnNumber: 23
              }, this)
            ] }, void 0, true, {
              fileName: "app/routes/_index.jsx",
              lineNumber: 539,
              columnNumber: 21
            }, this)
          ] }, type, true, {
            fileName: "app/routes/_index.jsx",
            lineNumber: 532,
            columnNumber: 49
          }, this)) }, void 0, false, {
            fileName: "app/routes/_index.jsx",
            lineNumber: 528,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "app/routes/_index.jsx",
          lineNumber: 522,
          columnNumber: 30
        }, this),
        delivery && selectedWilaya && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { style: {
          background: "#f8f8f8",
          borderRadius: "10px",
          padding: "12px 14px",
          marginBottom: "14px"
        }, children: [
          /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { style: {
            display: "flex",
            justifyContent: "space-between",
            fontSize: "14px",
            color: "#555",
            padding: "3px 0"
          }, children: [
            /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: t.products }, void 0, false, {
              fileName: "app/routes/_index.jsx",
              lineNumber: 585,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: [
              productPrice,
              " \u062F\u062C"
            ] }, void 0, true, {
              fileName: "app/routes/_index.jsx",
              lineNumber: 585,
              columnNumber: 42
            }, this)
          ] }, void 0, true, {
            fileName: "app/routes/_index.jsx",
            lineNumber: 578,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { style: {
            display: "flex",
            justifyContent: "space-between",
            fontSize: "14px",
            color: "#555",
            padding: "3px 0"
          }, children: [
            /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: t.shipping }, void 0, false, {
              fileName: "app/routes/_index.jsx",
              lineNumber: 594,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: [
              shippingFee,
              " \u062F\u062C"
            ] }, void 0, true, {
              fileName: "app/routes/_index.jsx",
              lineNumber: 594,
              columnNumber: 42
            }, this)
          ] }, void 0, true, {
            fileName: "app/routes/_index.jsx",
            lineNumber: 587,
            columnNumber: 15
          }, this),
          /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { style: {
            display: "flex",
            justifyContent: "space-between",
            fontSize: "16px",
            fontWeight: "700",
            color: "#1a1a1a",
            borderTop: "1.5px solid #ddd",
            marginTop: "8px",
            paddingTop: "8px"
          }, children: [
            /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: t.total }, void 0, false, {
              fileName: "app/routes/_index.jsx",
              lineNumber: 606,
              columnNumber: 17
            }, this),
            /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: [
              total,
              " \u062F\u062C"
            ] }, void 0, true, {
              fileName: "app/routes/_index.jsx",
              lineNumber: 606,
              columnNumber: 39
            }, this)
          ] }, void 0, true, {
            fileName: "app/routes/_index.jsx",
            lineNumber: 596,
            columnNumber: 15
          }, this)
        ] }, void 0, true, {
          fileName: "app/routes/_index.jsx",
          lineNumber: 572,
          columnNumber: 42
        }, this),
        error && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { style: {
          background: "#fff5f5",
          border: "1px solid #fc8181",
          color: "#c53030",
          padding: "10px",
          borderRadius: "8px",
          marginBottom: "14px",
          textAlign: "center",
          fontSize: "14px"
        }, children: error }, void 0, false, {
          fileName: "app/routes/_index.jsx",
          lineNumber: 611,
          columnNumber: 21
        }, this),
        /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", { type: "submit", style: {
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
        }, children: t.submit }, void 0, false, {
          fileName: "app/routes/_index.jsx",
          lineNumber: 625,
          columnNumber: 11
        }, this)
      ] }, void 0, true, {
        fileName: "app/routes/_index.jsx",
        lineNumber: 469,
        columnNumber: 9
      }, this)
    ] }, void 0, true, {
      fileName: "app/routes/_index.jsx",
      lineNumber: 438,
      columnNumber: 7
    }, this)
  ] }, void 0, true, {
    fileName: "app/routes/_index.jsx",
    lineNumber: 402,
    columnNumber: 10
  }, this);
}
_s(Index, "iZcDE1E0OGQAQ6NJV36cPuDrR9I=");
_c = Index;
var _c;
$RefreshReg$(_c, "Index");
window.$RefreshReg$ = prevRefreshReg;
window.$RefreshSig$ = prevRefreshSig;
export {
  Index as default
};
//# sourceMappingURL=/build/routes/_index-APYJZJJO.js.map
