import { Router, type IRouter } from "express";
import healthRouter from "./health";
import paddleRouter from "./paddle";
import downloadRouter from "./download";
import purchasesRouter from "./purchases";

const router: IRouter = Router();

router.use(healthRouter);
router.use("/paddle", paddleRouter);
router.use("/download", downloadRouter);
router.use(purchasesRouter);

export default router;
