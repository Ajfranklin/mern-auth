import User from '../models/userModel.js'

export const fetchUser = async (req, res) => {
    try{        
        let user = await User.findById(req.user_id);        
        return res.status(200).json({ name:user.name, email: user.email})
    } catch (err){
        console.log(err)
        return res.status(500).json({ message: "Something went wrong!"})
    }
}