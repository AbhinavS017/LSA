const User =require("../models/userModels")
const bcrypt = require("bcryptjs")

exports.getSignup = (req, res) => {
  res.render("signup", {
    message: null
  });
};

 exports.getLogin = (req, res) => {
  res.render("login", {
    message: null
  });
};
exports.signup= async(req,res)=>{
    const {name,email,password}=req.body


    const exist = await User.findOne({email})
    if(exist) return res.render("signup",{message:"User already exist"})


    const hash =await bcrypt.hash(password,10)
    await User.create({name,email,password:hash}) 

    res.redirect("/login")
}

exports.login = async(req,res)=>{
    const {email,password}=req.body

    const user = await User.findOne({email})
    if(!user) return res.render("login",{message:"Invalid credentials"})

    const match = await bcrypt.compare(password , user.password)
    if(!match) return res.render("login",{message:"Invalid credentials"})

        req.session.user = user
        res.redirect("/home")
}

exports.home = (req, res) => {
  res.render("home", {
    user: req.session.user
  });
};

exports.logout = (req,res)=>{
    req.session.destroy(()=>{
        res.redirect("/login")
    })
}