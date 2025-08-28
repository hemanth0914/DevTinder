const adminAuth = (req, res, next) => {
    const token = "admin"
    const isAuthorized = (token === "admin")
    if (!isAuthorized){
        res.status(401).send("User not Authorized")
    }
    else{
        next();
    }
}

module.exports = {adminAuth}