import userModel from '../models/userModel.js'
import { compass, hashpass } from '../utils/authHelper.js'
import JWT from 'jsonwebtoken'

export const regsController = async (req, res) => {
    try {
        const {name, email, pass, phone, address } = req.body;
        if (!name) return res.send({ message: "name is required" });
        if (!email) return res.send({ message: "email is required" });
        if (!pass) return res.send({ message: "pass is required" });
        if (!phone) return res.send({ message: "phone is required" });
        if (!address) return res.send({ message: "address is required" });

        const user = await userModel.findOne({ email });
        if (user) {
            return res.status(200).send({
                success: false,
                message: 'Already registered'
            });
        }

        const hashedpassword = await hashpass(pass);
        const newuser = await new userModel({
            name,
            email,
            phone,
            address,
            pass: hashedpassword
        }).save();

        res.status(201).send({
            success: true,
            message: 'User registered successfully',
            newuser,
        });

    } catch (error) {
        console.log(error);
        res.status(500).send({
            success: false,
            message: "Registration failed",
            error
        });
    }
};

export const loginConttoller = async (req, res) => {
  try {
    const { email, pass } = req.body;

    if (!email) return res.status(400).send({ success: false, error: "email is required" });
    if (!pass) return res.status(400).send({ success: false, error: "password is required" });

    const user = await userModel.findOne({ email });
    if (!user) return res.status(404).send({ success: false, error: "user not registered" });

    const match = await compass(pass, user.pass); // 👈 compare with "pass"
    if (!match) return res.status(401).send({ success: false, error: "Invalid password" });

    const token = JWT.sign({ _id: user._id }, process.env.JWT_SECRET, { expiresIn: "7d" });

    res.status(200).send({
      success: true,
      message: "Login successful",
      user: {
        name: user.name,
        email: user.email,
      },
      token,
    });

  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Login failed",
      error,
    });
  }
};


export const testController=(req,res)=>{
    res.send('protected route');
}