import User from "../models/User.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export async function register(req,res) {
    try {
        const {name, email, password} = req.body;

        const existUser = await User.findOne({email});

        if(existUser) {
            return res.status(400).json({message: " Email is already Taken"});
        }

        const hashedPassword = await bcrypt.hash(password , 10);

        const user = await User.create({
            name,
            email,
            password: hashedPassword,
        });

        res.status(201).json({message: "User Registered", user});


    } catch(error) {
        res.status(401).json({message: error.message });
    }
}

export async function login(req, res ) {
     try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });
        if(!user)
            return res.status(401).json({message: "User Not Found" });
        const isMatch = await bcrypt.compare(password, user.password);
        if(!isMatch)
            return res.status(401).json({message: "Wrong Password "});
        const token = jwt.sign ({ id: user._id }, process.nextTick.JWT_SECRET);

        res.json({ message: " Login Success", token, 
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
            },

        });




        
     } catch (error) {
        res.status(401).message({ message: error.message });
        
     }
    
}
