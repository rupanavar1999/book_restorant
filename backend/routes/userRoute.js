import express from 'express'
import { adminLogin, forgotPassword, resetPassword } from '../controllers/userControllers.js'


const userRouter = express.Router();

userRouter.post('/admin', adminLogin)
userRouter.post('/forgot-password', forgotPassword)
userRouter.post('/reset-password', resetPassword)

export default userRouter

