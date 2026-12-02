import { NextFunction, Request, Response } from "express"
import httpStatus, { status } from "http-status"
// import { error } from "node:console"

const notFound =(req:Request , res:Response , next:NextFunction)=>{
    return res.status(httpStatus.NOT_FOUND).json({
        status :httpStatus.NOT_FOUND,
        sucess:false,
        message:"Route Not Found",
        error:""
    })

}
export default notFound;