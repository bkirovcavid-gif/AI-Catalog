import { Router, type IRouter } from "express";
import healthRouter from "./health";
import aisRouter from "./ais";
import announcementsRouter from "./announcements";
import submissionsRouter from "./submissions";
import adminRouter from "./admin";

const router: IRouter = Router();

router.use(healthRouter);
router.use(aisRouter);
router.use(announcementsRouter);
router.use(submissionsRouter);
router.use(adminRouter);

export default router;
