import crypto from "crypto"
import jwt from "jsonwebtoken";


const generateHash = (data) => {
    crypto.createHash('sha256').update(data).digest('hex')
}

const generateAccessToken = (payload) => {
    return jwt.sign(payload, process.env.JWT_ACCESS_TOKEN_SECRET, {
        expiresIn: process.env.JWT_ACCESS_TOKEN_EXPIRY || "15m"
    })
}
const generateRefreshToken = (payload) => {
    return jwt.sign(payload, process.env.JWT_REFRESH_TOKEN_SECRET, {
        expiresIn: process.env.JWT_REFRESH_TOKEN_EXPIRY || "24h"
    })
}

const verifyAccessToken = (token) => {
    return jwt.verify(token, process.env.JWT_ACCESS_TOKEN_SECRET)
}
const verifyRefreshToken = (token) => {
    return jwt.verify(token, process.env.JWT_REFRESH_TOKEN_SECRET) // vulurnablity [look into it later-on]
}

const generateResetToken =  () => {
    const rawToken = crypto.randomBytes(12).toString('hex');
    const hashedToken = crypto.createHash('sha256').update(rawToken).digest('hex')

    return {rawToken, hashedToken}
}



export  {
    generateResetToken,
    generateAccessToken,
    verifyAccessToken,
    generateRefreshToken,
    verifyRefreshToken,
    generateHash
}