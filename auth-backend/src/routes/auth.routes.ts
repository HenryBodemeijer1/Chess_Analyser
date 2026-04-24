import { Router } from "express";
import { registerUser, loginUser } from "../services/auth.service";
import { updateProfileController, updatePasswordController } from "../controllers/auth.controller";
import { authMiddleware } from "../middleware/auth.middleware";

const router = Router();

router.post("/register", async (req, res) => {
  const { name, email, password } = req.body;

  try {
    const result = await registerUser(name, email, password);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ message: error.message });
  }
});

router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    const result = await loginUser(email, password);
    res.json(result);
  } catch (error: any) {
    res.status(401).json({ message: error.message });
  }
});

router.get("/me", authMiddleware, (req: any, res) => {
  res.json({
    message: "You are authenticated",
    user: req.user,
  });
});

router.patch(
  "/profile",
  authMiddleware,
  updateProfileController
);

router.patch(
  "/password",
  authMiddleware,
  updatePasswordController
);

export default router;
