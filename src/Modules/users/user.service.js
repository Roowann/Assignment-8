import bcrypt from "bcrypt"
import CryptoJS from "crypto-js";
import jwt from "jsonwebtoken";
import userModel from "../../DB/Models/user.model.js";




export const signup = async(req,res,next)=>{
    const {name,email,password,phone,age}=req.body;
    const exist = await userModel.findOne({ email });
    
    if (exist) return res.json({ message: "Email exists" });
    const hashPass = bcrypt.hashSync(password, 8);
    const encryptedPhone = CryptoJS.AES.encrypt(phone, "secret").toString();
    
    const user = await userModel.create({
        name, email, password: hashPass, phone: encryptedPhone, age});
        
        res.json(user);
}

export const login = async (req, res) => {
  const { email, password } = req.body;
  const user = await userModel.findOne({ email });
  if (!user) return res.status(404).json({ message: "User not found" });

  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.status(401).json({ message: "Wrong password" });

  const token = jwt.sign(
    { userId: user._id },
    "secretKey",
    { expiresIn: "1h" }
  );

  res.json({ message: "Login successful", token });
};


export const updateUser = async (req, res) => {
  const user = await userModel.findByIdAndUpdate(req.userId, req.body, { new: true });
  res.json(user);
};


export const deleteUser = async (req, res) => {
  const user = await userModel.findByIdAndDelete(req.userId);
  res.json(user);
};

export const getUser = async (req, res) => {
  const user = await userModel.findById(req.userId);
  res.json(user);
};