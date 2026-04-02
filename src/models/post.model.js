const mongoose = require("mongoose");


const postSchema = new mongoose.Schema({

    image: String, // image URL k from me hogi or URL ek string hi hoti h is liye likha string.
    caption: String,

}) // mujhe apne data base me store karna h ek post ka data jis me rahegi ek post yaani k image or us k neeche rahega ek caption.
// to ye mujhe mere database ko batana padega k meri post aisi dikhne wali h is liye mene ye function banaya.

const postModel = mongoose.model("post", postSchema)

module.exports = postModel;