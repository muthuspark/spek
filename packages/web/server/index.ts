import express from "express";
import cors from "cors";
import path from "node:path";
import { filesystemRouter } from "./routes/filesystem.js";
import { openspecRouter } from "./routes/openspec.js";

const app = express();
const PORT = Number(process.env.PORT || 3001);

app.use(cors());
app.use(express.json());

app.use("/api/fs", filesystemRouter);
app.use("/api/openspec", openspecRouter);

if (process.env.SPEK_STATIC_DIR) {
  const staticDir = path.resolve(process.env.SPEK_STATIC_DIR);
  app.use(express.static(staticDir));
  app.get("*", (_req, res) => res.sendFile(path.join(staticDir, "index.html")));
}

app.listen(PORT, "127.0.0.1", () => {
  console.log(`[spek] API server running on http://localhost:${PORT}`);
});
