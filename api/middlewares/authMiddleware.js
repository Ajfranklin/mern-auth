import jwt from "jsonwebtoken"

export const authMiddleware = async (req, res, next) => {
    let token = req.cookies.token
    if (!token){
        return res.status(401).json({message: "Token not found!"})
    } else {
        try {
            const decoded = jwt.verify(token, process.env.JWT_SECRET)            
            req.user_id = decoded.id            
            next()
        } catch (err){
            console.log(err)
            return res.status(401).json({message: "Invalid or expired token"})
        }
    }

}