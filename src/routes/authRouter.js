import { Router } from "express"; 
import passport from "../config/passportConfig.js";
import { authManager } from "../dao/authManager.js";

const router = Router();


router.post("/register", async (req, res) => {

 try {
    const user = await authManager.register(req.body);
    res.status(201).json({ status: 'success', payload: user })
 }catch(err){
    res.status(400).json({ status: "error", message: 'error al registrarse' })
 }

});



router.post("/login", 
    passport.authenticate("login", { session: false }),
    (req, res) => {
      res.json({ status: "success", token: req.user });

    }


)



export default router;






