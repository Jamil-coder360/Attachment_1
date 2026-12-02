import { Router } from "express";
import userRouter from "../modules/user/user.routes";
import { authRoutes } from "../modules/auth/auth.route";
import { otpRouter } from "../modules/otp/otp.route";


const router:Router=Router();
const moduleRoute =[
    {
        path:"/user",
        route:userRouter
    },
    {
        path:"/auth",
        route:authRoutes
    },
    {
        path:"/otp",
        route:otpRouter
    }
];

moduleRoute.forEach((route)=>router.use(route.path,route.route))

export default router ;