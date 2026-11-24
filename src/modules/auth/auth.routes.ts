import { Router } from "express";
import { verifyToken } from "../../middlewares/verifyToken";
import * as controller from "./auth.controller";

const router = Router();

router.post("/session", controller.createSession);
router.get("/me", verifyToken, controller.getMe);
router.post("/logout", controller.logout);

export default router;