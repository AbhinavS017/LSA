const Admin = require("../models/adminModels")
const User = require("../models/userModels")
const bcrypt = require("bcryptjs")

exports.getLogin = (req,res)=>res.render("adminLogin")

exports.login = async(req, res)=>{
    const {email,password} = req.body

    const admin = await Admin.findOne({email})
     if(!admin){
      return res.render("error", {
      message: "Admin Not Found"
      });
    }

        const match = await bcrypt.compare(password , admin.password)
        if(!match){
         return res.render("error", {
         message: "Invalid Credentials"
         });
}

            req.session.admin = admin;
            res.redirect("/admin/dashboard")
}

exports.dashboard = async (req,res)=>{
    const search = req.query.search || ""

    const users = await User.find({
        name:{ $regex: search , $options:"i"}
    })

    res.render("adminDashboard",{users})
}

exports.createUser = async (req,res)=>{
    const {name,email,password} = req.body

    const hash = await bcrypt.hash(password,10)
    await User.create({name,email,password:hash})
    res.redirect("/admin/dashboard")
}

exports.deleteUser = async(req,res)=>{
    await User.findByIdAndDelete(req.parmas.id)
    res.redirect("/admin/dashboard")
}

exports.getEditUser = async (req,res)=>{
    const user = await User.findById(req.params.id)
    res.render("editUser",{user})
}

exports.updateUser = async(req,res)=>{
    const {name,email}=req.body
    await User.findByIdAndUpdate(req.params.id,{name,email})
    res.redirect("/admin/dashboard")
}

exports.logout = (req,res)=>{
    req.session.destroy(()=>{
        res.redirect("/admin/login")
    })
}