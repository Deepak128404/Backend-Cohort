import joi from "joi";
import BaseDto from '../../../common/dto/base-dto.js'
import Joi from "joi";

class RegisterDto extends BaseDto{
   static schema = Joi.object({
    username: Joi.string().trim().min(2).max(50).required(),
    email: Joi.string().trim().lowercase().email().max(255).required(),
    password: Joi.string().required().min(8).max(55).message('passward must be 8 characters long'), // will add regex later
    role: Joi.string().valid('customer', 'seller').default('customer')
   })
}

export default RegisterDto