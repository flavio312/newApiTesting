import express from 'express';
import { loginUser } from '../service/login.service';

const router = express.Router();

router.post("/login",loginUser);

export default router;