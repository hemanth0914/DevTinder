const express = require("express")

const {User} = require("./models/user")

const {validateSignUpData} = require("./utils/validation")

const app = express()

const { adminAuth } = require("./middlewares/auth")

const bcrypt = require('bcrypt');

const {connectDb} = require("./config/database")

var jwt = require('jsonwebtoken');

const {userAuth} = require("./middlewares/auth")

const cookieParser = require('cookie-parser')

app.use(express.json())
app.use(cookieParser())

connectDb().then(()=>{
    console.log("Database connected successfully")
    app.listen(3000, ()=>{
        console.log("Listening on port 3000....");
    })
}).catch((err)=>{
    console.log("Error in Database connection")
})


app.post("/signup", async(req, res)=>{
    try{
        // Validate the data
        validateSignUpData(req)
        // Encrypt the password
        const passwordHash = await bcrypt.hash(req.body.password, 10)

        const {firstName, lastName, emailId, password, age, gender, photoURL, about, skills} = req.body
        const newUser = new User({
            firstName,
            lastName, 
            emailId, 
            password: passwordHash, 
            age, 
            gender, 
            photoURL, 
            about, 
            skills
        })
        await newUser.save();
        res.send("User created successfully");
    }
    catch(err){
        res.status(400).send(err.message)
    } 
})


// Get the user by email
app.get("/user", async(req, res)=>{
    try{
        const user = await User.find({emailId: req.body.emailId})
        if (user.length === 0){
            res.status(404).send("User not found")
        }
        res.send(user)
    }
    catch(err){
        res.status(400).send("Something went wrong")
    }
    
}
)


// Get all the users in the database
app.get("/feed", async (req, res) =>{
    try{
        const users = await User.find({})
        if (users.length === 0){
            res.send("No users found")
        }
        res.send(users)
    }
    catch(err){
        res.status(400).send("Something went wrong")
    } 
    
})

// Delete the user by id
app.delete("/user", async(req, res)=>{
    try{
        await User.findByIdAndDelete(req.body.userId)
        res.send("User delete successfully") 
    }
    catch(err){
        res.status(400).send(err)
    }
})

// Update the details of the user

app.patch("/user/:userId", async(req, res)=>{
    try{
        await User.findByIdAndUpdate(req.params.userId, req.body, {runValidators: true})
        res.send("User details updated successfully")
    }catch(err){
        res.status(400).send(err)
    }
})


// Update the user by email

app.patch("/userEmail", async(req, res) => {
    try{
        await User.findOneAndUpdate({emailId: req.body.emailId}, req.body, {runValidators: true})
        res.send("User details found and updated successfully")
    }
    catch(err){
        res.status(400).send("Something went wrong" + err.message)
    }
})


app.post("/login", async(req, res)=>{
    try{
        const {emailId, password} = req.body;
        
        const user = await User.findOne({emailId: emailId})

        if(!user){
            throw new Error("Invalid credentials")
        }

        const isPasswordValid = await user.validatePassword(password)

        if(isPasswordValid){
            const token = await user.getJWT();
            console.log(token)
            res.cookie("token", token)
            res.send("User login successful")

        }else{
            throw new Error("Invalid credentials")
        }

    }
    catch(err){
        res.status(400).send("Something went wrong" + err.message)
    }
})


app.get("/profile", userAuth, async(req, res)=>{
    try {
        res.send(req.user)
    } catch(err) {
        res.send("User is not authorized")
    }
})


app.post("/sendConnectionRequest", userAuth, async(req, res)=>{
    const user = req.user
    res.send(user.firstName + " sent a connection req")
})