import ApiError from "../utils/api-error.js";

const validate = (DtoClass) => {
    //we'll execute this... when it executes express will pass req,res,next when req comes 
    // reference of schema will be there //closures, and this is higher order func
    return (req,res,next) => {
    const {errors, value} = DtoClass.validate(req.body)
    console.log(`These are the Errors: ${errors}:: This is the Value ${value}`)
    if(errors) throw ApiError.badRequest(errors) // add better msg with data handling
    
    req.body = value
    next()
    }
}

export default validate
