exports.isUserAuth = (req,res,next)=>{
    if(req.session.user) return next();
    res.redirect("/login")
}

exports.isAdminAuth=(req,res,next)=>{
    if(req.session.admin) return next()
    res.redirect("/admin/login")
}