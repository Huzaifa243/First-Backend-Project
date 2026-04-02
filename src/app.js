const express = require("express");
const multer = require("multer");
const uploadFile = require("./services/storage.service");
const postModel = require("./models/post.model");
const cors = require("cors"); // CORS (Cross-Origin Resource Sharing) ek security mechanism hai jo browser use karta hai jab frontend aur backend different origin (jaise alag port ya domain) par hote hain. Normally browser Same-Origin Policy follow karta hai aur aise requests ko block kar deta hai taaki unauthorized access na ho. Is problem ko solve karne ke liye backend me CORS enable kiya jata hai, jisse browser ko permission milti hai ki wo specific frontend se aane wali requests ko allow kare. Iska use isliye hota hai taaki full-stack application me React frontend safely Node/Express backend se data fetch kar sake bina kisi security error ke. is liye hum terminal me npm i cors kar k ye package install karte h phir is tarha use require karte h phir aage "app.use(cors())" ye wala middleware bhi lagate h.

const app = express();
app.use(cors())
app.use(express.json()); // data jab JSON format me aa raha tha tan hum is middleware ka use kar rahe the. per ab hum image or caption ka data bhej rahe h mtlb ab hum file bhej rahe h jo k "Form" format me h to use read karne k liye hame ek naya middleware lagega, jis ka naam h "MULTER" jise hame install karna padega.


const upload = multer({ storage: multer.memoryStorage() })

app.post("/create-post", upload.single("image"), async (req, res) => {
    // console.log(req);
    // console.log(req.body);
    // console.log(req.file);

    const result = await uploadFile(req.file.buffer);

    const post = await postModel.create({
        image: result.url,
        caption: req.body.caption
    })
    
    return res.status(201).json({
        message: "Post created Succenssfully",
        post
    })
}) // ye ek API humne create kari h jis me kya ho raha h k image or caption hamare paas aayega , us image ko hum upload kar denge imageKit pe , imageKit badle me ek url return karega, us url ko hum apne database k andar save karenge or caption bhi save karenge.

app.get("/posts", async (req, res) => { 

    const posts = await postModel.find()

    return res.status(200).json({
        message: "Posts Fetched Successfully",
        posts
    })
    
})

// app.post wali api se me apni post create kar sakta hu or app.get wali api se me apni saari posts fetch kar sakta hu

module.exports = app;