const mongoose = require("mongoose");


async function connectDB() {
    await mongoose.connect(process.env.MONGO_URI) // ye jo link humne laai h wo kaha se laai h ?? to ye link humne laai h MongoDB Compass k andar jo "first-complete-backend" naam ka jo cluster bana h uski link h, us cluster k andar hamne "project-1" kar k ek database banaye h.

    console.log("Connected to DB");
} // is function k zarye hum apne data base se connect hote h.


module.exports = connectDB;

