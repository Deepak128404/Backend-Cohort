import Joi from "joi";

class BaseDto{
    static schema = Joi.object({})

    static validate (data){
        console.log(data)
        const { error, value } = this.schema.validate(data, {
            abortEarly: false,
            stripUnknown: true
        })

        if(error){
           console.log(error)
           const errors = error.details.map((e) => e.message)
            return {errors, value: null}
        } else {errors: null, value}
    }
}

export default BaseDto