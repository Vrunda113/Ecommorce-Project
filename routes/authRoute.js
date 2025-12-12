import express from 'express'
import { regsController, loginConttoller,testController } from '../controllers/authController.js'
import { isAdmin, signin } from '../middleware/authMiddleware.js';
const router = express.Router();

router.post('/register', regsController);
router.post('/login', loginConttoller);
router.get('/test',signin,isAdmin, testController);
router.get('/dashboard',signin,(req,res)=>{
    res.status(200).send({ok:true});
})

export default router;
