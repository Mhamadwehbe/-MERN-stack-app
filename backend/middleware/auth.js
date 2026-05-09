import jwt from "jsonwebtoken"
import dotenv from "dotenv"

export const auth = (req, res, next ) => {
    const authHeader = req.authHeader["authorization"] || req.header["Authorization"]

        if(!authHeader){
            //No authoorization geader present
            return res.status(401).json({error: "Missing Authorization header"})
        }
                            // 0      1
        //expected format : Bearer <token>
        const parts = authHeader.split(" ");
        if(parts.length !== 2 || parts[0] !== "Bearer"){
            return res.status(401).json({error : "Invalid Authorization Format. "})
        }

        const token = parts[1];
        try{
            const decoded = jwt.verify(token, process.env.JWT_SECRET)
            // Attach safe user directly
            req.user = decoded.user;
            next();
        } catch{
            return res.status(401).json({error: "Invalid or Expired Token"})

        }

}