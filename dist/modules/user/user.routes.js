import { Router } from "express";
import httpStatus from "http-status";
const router = Router();
router.get("/", (req, res) => {
    res.status(httpStatus.OK).json([{
            name: "nahid",
            age: 21
        }]);
});
const userRouter = router;
export default userRouter;
