const mongoose = require("mongoose")

const connectDb = async()=>{
    console.log("Trying to establish a connection to the database....")
    await mongoose.connect("mongodb+srv://namastedev:a61xVTpBuWGv8bJs@namastenode.qtzhsl0.mongodb.net/NamasteNode")
}

module.exports = {connectDb}
