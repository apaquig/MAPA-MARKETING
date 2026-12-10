// Tiny local stand-in for a GoHighLevel inbound webhook, used only by the e2e suite.
import http from "node:http";
let last = null;
http
  .createServer((req, res) => {
    if (req.method === "POST") {
      let body = "";
      req.on("data", (c) => (body += c));
      req.on("end", () => { try { last = JSON.parse(body); } catch { last = { raw: body }; } res.writeHead(200).end("ok"); });
    } else if (req.url === "/last") {
      res.writeHead(200, { "Content-Type": "application/json" }).end(JSON.stringify(last));
    } else res.writeHead(200).end("stub");
  })
  .listen(3201, () => console.log("stub webhook on 3201"));
