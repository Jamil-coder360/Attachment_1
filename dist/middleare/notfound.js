import httpStatus from "http-status";
// import { error } from "node:console"
const notFound = (req, res, next) => {
    return res.status(httpStatus.NOT_FOUND).json({
        status: httpStatus.NOT_FOUND,
        sucess: false,
        message: "Route Not Found",
        error: ""
    });
};
export default notFound;
