import express, { type Express, type Request, type Response, type NextFunction } from "express";
import cors from "cors";
import pinoHttp from "pino-http";
import router from "./routes";
import { logger } from "./lib/logger";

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

app.get("/api/config", (_req: Request, res: Response) => {
  res.json({
    paddleClientToken: process.env["PADDLE_CLIENT_TOKEN"] ?? "",
    paddlePriceId: process.env["PADDLE_PRICE_ID"] ?? "",
    paddleEnv: process.env["PADDLE_ENV"] ?? "sandbox",
  });
});

app.use("/api", router);

export default app;
