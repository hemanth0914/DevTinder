const mongoose = require("mongoose")
const validator = require("validator")
var jwt = require('jsonwebtoken');
const bcrypt = require("bcrypt")


const userSchema = new mongoose.Schema({
    firstName: {
        type: String,
        minLength: 5,
        maxLength: 30
    },
    lastName: String,
    emailId: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
        immutable: true,
        validate(value){
            if(!validator.isEmail(value)){
                throw new Error("Invalid email address")
            }
        }
    },
    password: {
        type: String,
        required: true,
        validate(value){
            if(!validator.isStrongPassword(value)){
                throw new Error("Please enter a strong password")
            }
        }
    },
    age: {
        type: Number,
        min: 18,
    },
    gender: {
        type: String,
        validate(value){
            if(!["Male", "Female", "Others"].includes(value)){
                throw new Error("Gender is not valid")
            }
        }

    },
    photoURL: {
        type: String,
        default: "https://t4.ftcdn.net/jpg/02/44/43/69/360_F_244436923_vkMe10KKKiw5bjhZeRDT05moxWcPpdmb.jpg",
        validate(value){
            if(!validator.isURL(value)){
                throw new Error("Not a valid URL")
            }
        }
    },
    about: {
        type: String,
        default: "THis is a default URL"
    },
    skills: [String],
    
}, { timestamps: true })


userSchema.methods.getJWT = async function (){
    const user = this;

    const token = await jwt.sign({_id: user._id}, 'Hemanth@0914', {expiresIn: "1d"});

    return token

}


userSchema.methods.validatePassword = async function(passwordInputByUser){
    const user = this;
    const passwordValid = await bcrypt.compare(passwordInputByUser, user.password)
    return passwordValid
}

const User = mongoose.model("User", userSchema)

module.exports = {User}