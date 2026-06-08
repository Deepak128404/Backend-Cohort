import Joi from "joi";
import BaseDto from "../../../common/dto/base-dto.js";

class LoginDto extends BaseDto{
    static schema = new Joi.object({
        email: Joi.string().email().min().max(255).required(),
        password: Joi.string().required().min(8).max(55).message('passward must be 8 characters long'), // will add regex later
    })

}

export default LoginDto