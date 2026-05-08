import express from "express";
import RegisterDto from "./dto/register.dto.js";
import * as register from "./auth.controller.js";
import validate from "../../common/middleware/validate.middleware.js";
const router = express.Router()

const registerRoute = router.post("/register", validate(RegisterDto), register.register)

export default {registerRoute}