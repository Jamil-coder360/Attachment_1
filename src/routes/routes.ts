import { Router } from "express";
import userRouter from "../modules/user/user.routes";


const router:Router=Router();
const moduleRoute =[
    {
        path:"/user",
        route:userRouter
    }
];

moduleRoute.forEach((route=>router.use(route.path,route.route)))

export default router ;