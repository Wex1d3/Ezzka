import { Router } from "express";
import CafeController from "../controllers/CafeController.js";
import auth from "../middleware/auth.js";

const router = Router();

router.get("/cafes", CafeController.GetAll);
router.get("/cafes/:id", CafeController.GetOne);
router.post("/cafes", auth.authUser, CafeController.Create);
router.patch("/cafes/:id", auth.authUser, CafeController.Update);
router.delete("/cafes/:id", auth.authUser, CafeController.Delete);

export default router;