import mongoose from "mongoose";
import bcrypt from "bcryptjs"
import ApiError from "../../common/utils/api-error";

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        trim: true,
        required: [true, "username is required"]
    },
    email: {
        type: String,
        trim: true,
        required: [true, "email is required"],
        unique: true,
        lowercase: true
    },
    password: {
        type: String,
        trim: true,
        required: [true, "password is required"],
        select: false
        // More Coming Soon :)
    },
    role: {
        type: String,
        role: ["customer", "seller", "admin"],
        default: "customer"
    },
    isVerified: {
        type: Boolean,
        default: false
    },
    verificationToken: {
        type: String,
        select: false
    },
    refreshToken: {
        type: String,
        select: false
    },
    resetPasswordToken: {
        type: String,
        select: false
    },
    resetPasswordExpiry: {
        type: Date,
        select: false
    },
    
}, { timestamps: true })

// hash password before saving (only hash when password field is modified)
// save salt in db (TODO) 
userSchema.pre('save', async function (next) {
// next is not needed // todo later on
    console.log("############### pre-save password hook running #############")
   try {
     if(this.isModified('password')) {
     this.password = await bcrypt.hash(this.password, 12)
 
        next()
     } else next()
   } catch (error) {
    console.error(error)
   }
})

// mongoose methods => to compare passwords
userSchema.methods.comparePassword = async function (userPassword) {
    console.log("### running for Compare Passord")
    return bcrypt.compare(userPassword, this.password)
}
export default mongoose.model('User', userSchema);
