import { createRequestHandler } from "@remix-run/express";
import { installGlobals } from "@remix-run/node";
import express from "express";

installGlobals();

const app = express();
app.use(express.static("public"));

app.all("*", createRequestHandler({
  build: await import("./build/index.js"),
}));

app.listen(3000, () => {
  console.log("App running on http://localhost:3000");
});