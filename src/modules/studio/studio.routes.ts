import { Router } from "express";
import * as controller from "./studio.controller";

const router = Router();

router.get("/", controller.getStudios);
router.get("/mine", controller.getMyStudios);
router.get("/:id", controller.getStudio);
router.post("/", controller.createStudio);
router.patch("/:id", controller.updateStudio);
router.delete("/:id", controller.deleteStudio);

export default router;