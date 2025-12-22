import express from "express" ;
import { Router } from "express";
import { checkAuth, login, logout, signup, updateProfile } from "../controllers/auth.controller.js";
import { protectRoute } from "../middleware/auth.middleware.js";
const router = Router();
router.post("/signup",signup);

router.post("/login", login);

router.post("/logout",logout);

router.put('/update-profile', protectRoute , updateProfile);

router.get('/checkauth', protectRoute,checkAuth);

export default router;