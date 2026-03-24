import express, { type Express, type Request, type Response, type NextFunction } from "express";
import cors from "cors";
import pinoHttp from "pino-http";
import router from "./routes";
import { logger } from "./lib/logger";
import fs from "fs";
import path from "path";

const app: Express = express();

app.use(
  pinoHttp({
    logger,
    serializers: {
      req(req) {
        return {
          id: req.id,
          method: req.method,
          url: req.url?.split("?")[0],
        };
      },
      res(res) {
        return {
          statusCode: res.statusCode,
        };
      },
    },
  }),
);
app.use(cors());

app.use((req: Request, res: Response, next: NextFunction) => {
  if (req.path.includes("/paddle/webhook")) {
    const chunks: Buffer[] = [];
    req.on("data", (chunk: Buffer) => chunks.push(chunk));
    req.on("end", () => {
      (req as Request & { rawBody: Buffer }).rawBody = Buffer.concat(chunks);
      express.json()(req, res, next);
    });
  } else {
    express.json()(req, res, next);
  }
});

app.use(express.urlencoded({ extended: true }));

const VIDEO_FILE = path.resolve(import.meta.dirname, "..", "demo.mp4");

app.get("/api/demo-video", (req: Request, res: Response) => {
  if (!fs.existsSync(VIDEO_FILE)) {
    res.status(404).send("Video not found");
    return;
  }
  const stat = fs.statSync(VIDEO_FILE);
  const fileSize = stat.size;
  const rangeHeader = req.headers.range;

  if (rangeHeader) {
    const parts = rangeHeader.replace(/bytes=/, "").split("-");
    const start = parseInt(parts[0], 10);
    const end = parts[1] ? parseInt(parts[1], 10) : fileSize - 1;
    const chunkSize = end - start + 1;
    const stream = fs.createReadStream(VIDEO_FILE, { start, end });
    res.writeHead(206, {
      "Content-Range": `bytes ${start}-${end}/${fileSize}`,
      "Accept-Ranges": "bytes",
      "Content-Length": chunkSize,
      "Content-Type": "video/mp4",
    });
    stream.pipe(res);
  } else {
    res.writeHead(200, {
      "Content-Length": fileSize,
      "Content-Type": "video/mp4",
      "Accept-Ranges": "bytes",
    });
    fs.createReadStream(VIDEO_FILE).pipe(res);
  }
});

app.get("/api/config", (_req: Request, res: Response) => {
  res.json({
    paddleClientToken: process.env["PADDLE_CLIENT_TOKEN"] ?? "",
    paddlePriceId: process.env["PADDLE_PRICE_ID"] ?? "",
    paddleEnv: process.env["PADDLE_ENV"] ?? "production",
  });
});

app.use("/api", router);

export default app;
