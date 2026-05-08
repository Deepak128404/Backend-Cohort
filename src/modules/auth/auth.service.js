import User from "./auth.model.js"
import ApiError from "../../common/utils/api-error.js"
import randomToken from "../../common/utils/jwt.utils.js"
import jwtUtils from "../../common/utils/jwt.utils.js"
import { verify } from "jsonwebtoken"

const register = async ({name, email, role, password}) => {
    // user registration return user
    console.log(User)
    const existingUser = await User.findOne({email})
    if(existingUser) throw ApiError.conflict("user already exists")
    const {rawToken, hashedToken} = jwtUtils.generateResetToken() 
    // send mail
    const user = await User.create({
        name,
        email,
        role,
        password,
        verificationToken: hashedToken
    })
    // TODO REMOVE UNWANTED INFROMATION 
    console.log(user)
    return user
}

const login = async ({email, password}) => {
    //check if email exists in db or not
    // check if password is correct or not
    // check if user is verified

    const user = await User.findOne({email}).select("+password")
    if(!user) throw ApiError.unauthorized("Invalid Email Or Password")
    
    //somehow will check password

    if(!user.isVerified) throw ApiError.forbidden("user account is not verified")
    
        const accessToken =  jwtUtils.generateAccessToken({id: user.id, role: user.role})
        const refreshToken  =  jwtUtils.generateRefreshToken({id: user.id})
        
        user.refreshToken = jwtUtils.genrateHash(refreshToken)
        await user.save({validateBeforeSave: false})

        const userObj = user
        return {user, accessToken, refreshToken}
    }



const refresh = async (token) =>{
    if(!token) ApiError.unauthorized("Refresh Token not Found")

    const decoded = jwtUtils.verifyRefreshToken(token)

    if(!decoded) throw ApiError.unauthorized("Invalid Refresh Token")

    const user = await User.findById({id: decoded.id}).select("+refreshToken")
    if(!user) ApiError.forbidden("User Not Found With This Token")

    const accessToken = jwtUtils.generateAccessToken({id: user.id, role: user.role})
    const refreshToken = jwtUtils.generateRefreshToken({id: user.id})

    user.refreshToken = refreshToken
    await user.save()

    return {accessToken, refreshToken}
}

export {register}