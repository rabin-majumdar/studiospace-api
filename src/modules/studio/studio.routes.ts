import { Router } from "express";
import { verifyToken } from "../../middlewares/verifyToken";
import * as controller from "./studio.controller";

const router = Router();

router.get("/", controller.getStudios);
router.get("/mine", verifyToken, controller.getMyStudios);
router.get("/:id", controller.getStudio);
router.post("/", verifyToken, controller.createStudio);
router.patch("/:id", verifyToken, controller.updateStudio);
router.delete("/:id", verifyToken, controller.deleteStudio);

export default router;