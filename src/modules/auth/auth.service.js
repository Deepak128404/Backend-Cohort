import User from "./auth.model.js"
import ApiError from "../../common/utils/api-error.js"
import randomToken from "../../common/utils/jwt.utils.js"
import jwtUtils from "../../common/utils/jwt.utils.js"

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
        password, // Clear Text Now // Will need to Hash later-on
        verificationToken: hashedToken
    })
    // TODO REMOVE UNWANTED INFROMATION 
    console.log(user)
    console.log(user.toObject())
    return user.toObject()
}

const login = async ({email, password}) => {
    //check if email exists in db or not
    // check if password is correct or not
    // check if user is verified

    const user = await User.findOne({email}).select("+password")
    if(!user) throw ApiError.unauthorized("Invalid Email Or Password")
    
    //somehow will check password

    const correctPassword = await user.comparePassword(password)
    if(!correctPassword) throw ApiError.unauthorized("Invalid Email Or Password")
        
    if(!user.isVerified) throw ApiError.forbidden("user account is not verified")
    
        const accessToken =  jwtUtils.generateAccessToken({id: user.id, role: user.role})
        const refreshToken  =  jwtUtils.generateRefreshToken({id: user.id})
        
        user.refreshToken = jwtUtils.genrateHash(refreshToken)
        await user.save({validateBeforeSave: false})

        const userObj = user.toObject()
        return {userObj, accessToken, refreshToken}
    }

const refresh = async (token) =>{
    if(!token) throw ApiError.unauthorized("Refresh Token not Found")

    const decoded = jwtUtils.verifyRefreshToken(token)

    const user = await User.findById({id: decoded.id}).select("+refreshToken")
    if(!user) throw ApiError.forbidden("User Not Found With This Token")
    console.log(`Old Refresh Token : ${user.refreshToken}`)
    if(token !== jwtUtils.generateHash(user.refreshToken)) throw ApiError.unauthorized("Invalid Refresh Token")
    
    const accessToken = jwtUtils.generateAccessToken({id: user.id, role: user.role})
    const refreshToken = jwtUtils.generateRefreshToken({id: user.id})

    user.refreshToken = refreshToken
    await user.save()
    console.log(`New Refresh Token: ${user.refreshToken}`)
    return {accessToken, refreshToken}
}

const forgotPassword = async (email) => {
    // pseudo code from eraser
}

const resetPassword = async ({token, password}) => {
    // pseudo code from eraser
}

const isVerified = async (token) => {
    // find user based on token
    // if found user.isVerified: true
}

const logout = async (userId) => {
    // find user in db and update accesss token to null
}

export { register, login, refresh, forgotPassword, resetPassword, isVerified }