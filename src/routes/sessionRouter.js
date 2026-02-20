import  { Router } from 'express';
import passport from "../config/passportConfig.js";
import sessionController from '../controllers/sessioncontroller.js';

const router = Router();

router.get("/current", 
    passport.authenticate("jwt", { session: false }),
    sessionController.getSession)


export default router;