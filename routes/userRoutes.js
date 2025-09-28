import express from "express";
const router = express.Router();
import { createUser } from "../controllers/userControllers.js";

router.post("/", createUser);
// router.post("/", createUsers);
// router.get("/", getUsers);
// router.get("/:id", getUserById);
// router.put("/:id", updateUser);
// router.delete("/:id", deleteUser);

export default router;
