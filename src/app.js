const express = require("express")

const app = express()


app.listen(3000, ()=>{
    console.log("Listening on port 3000....");
})

app.use("/test", (req, res, next)=>{
    console.log("Hi, Welcome!!")
    next();
}, 
(req, res)=>{
    res.send("Hello this is 2nd response")
})



app.get("/user/:userId", (req, res) => {
    console.log(req.params.userId)
    res.send("hello")
})

app.get("/user", (req, res)=>{
    res.send("hello")
    console.log(req.query.userId)
})
