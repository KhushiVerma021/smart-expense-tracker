const User= require("../models/user");
const bcrypt= require("bcryptjs");
const jwt= require('jsonwebtoken');

const register= async(userData)=>{
    const existingUser= await User.findOne({
        email:userData.email,
    });

    console.log(existingUser);
    if(existingUser){
        throw new Error("Email already exists");
    }
    console.log(userData.password);
    const hashedPassword= await bcrypt.hash(userData.password, 10);
    
    console.log("Hashed Password: ",hashedPassword);
    const user= await User.create({
        name: userData.name,
        email: userData.email,
        password: hashedPassword,
    });
    user.password=undefined;
    return {
        message: "Register service is working",
        user,

    };
};


const login= async(userData)=>{
    const user= await User.findOne({
        email: userData.email,
    })
    console.log(user);
    if(!user){
        throw new Error("User not found");
    }
    const isPasswordCorrect= await bcrypt.compare(userData.password, user.password);
    console.log(isPasswordCorrect);

    if(!isPasswordCorrect){
        throw new Error("Invalid Passowrd");
    }
    const token= jwt.sign(
        {
            id: user._id,

        },
        process.env.JWT_SECRET,
        {
            expiresIn: "7d",
        }
    );

    return {
        message:"Login service is working",
        token,
        user,
    }
};
module.exports= {
    register,
    login,
};