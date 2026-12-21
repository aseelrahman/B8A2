import { Router } from "express";
import { authController } from "./auth.controller";

const router = Router();

router.post("/signup", authController.signup);
// router.post('/login')

const authRoute = router;

export default authRoute;
