import User from "../models/userModel.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import crypto from "crypto";
import EmailVerification from "../email_templates/EmailVerification.js";
import { transporter } from "../config/email.js";

export const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const userExists = await User.findOne({ email });
    if (userExists) return res.status(200).json({ success: false, message: "User already exists!" });

    const hashedPassword = await bcrypt.hash(password, 10);
    const verificationToken = crypto.randomBytes(32).toString("hex");    
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      verificationToken,
      verificationTokenExpires: Date.now() + 3600000
    });    
    const verifyUrl = `${process.env.FRONTEND_URL}/verify-email?token=${verificationToken}`;        
    await transporter.sendMail({
      to: user.email,
      subject: "Verify your Email",
      html: EmailVerification(user.name, verifyUrl)
    })    
    res.status(201).json({ success: true, message: "Registration successful! Please verify your Email!" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const verifyEmail = async (req, res) => {
  try {
    const { verificationToken } = req.body;

    const user = await User.findOne({
      verificationToken,
      verificationTokenExpires: { $gt: Date.now() }
    })

    if(user){
      user.isVerified = true
      user.verificationToken = undefined
      user.verificationTokenExpires = undefined

      await user.save()
      return res.status(200).json({success: true, message: "Verified successfully!"})
    } else {
      return res.status(200).json({success: false, message: "Invalid token or token expired!"})
    }
  } catch (err) {
    return res.status(500).json({success: false, message: err.message})
  }
}

export const resendVerification = async (req, res) => {
  try {
    const { verificationToken } = req.body;

    const user = await User.findOne({
      verificationToken      
    })

    if(user){
      const verificationToken = crypto.randomBytes(32).toString("hex");                       
      const verifyUrl = `${process.env.FRONTEND_URL}/verify-email?token=${verificationToken}`;        

      await transporter.sendMail({
        to: user.email,
        subject: "Verify your Email",
        html: EmailVerification(user.name, verifyUrl)
      })    

      user.verificationToken = verificationToken
      user.verificationTokenExpires = Date.now() + 3600000
      await user.save()
      
      return res.status(200).json({success: true, message: "Verification email has been sent again. Please check it !"})
    } else {
      return res.status(200).json({success: false, message: "Invalid token! Please register again"})
    }
  } catch (err) {
    return res.status(500).json({success: false, message: err.message})
  }
}

export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(200).json({ success: false, message: "Invalid login!" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(200).json({ success: false, message: "Invalid credentials!" });

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "7d" });
    res.cookie("token", token, {
      httpOnly: true,
      secure: true,  
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000 
    });

    res.status(200).json({ success: true, message: "Login successful!" });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const logout = async (req, res) => {
  try {
    res.clearCookie("token", {
      httpOnly: true,
      secure: true,  
      sameSite: "strict"
    })
    return res.status(200).json({success:true, message: "Logged out successfully!"})
  } catch (err){
    console.log(err)
    return res.status(500).json({success: false, message: err.message})
  }
}
