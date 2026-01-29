const express=require("express")
const path=require("path")
const mongoose=require("mongoose")
const {ShortUrl,getOriginalUrl}=require("./Controller/Url")




mongoose.connect("mongodb://127.0.0.1:27017/UrlShortner")
.then(()=>console.log("Database connected"))
.catch(error=>console.log("Connection Error"))


const app=express()

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.set("view engine","ejs");
app.set("views",path.resolve("./Views"))




app.get('/', (req, res) => {
  res.render("UrlShortner.ejs",{shortUrl:null});
});

//handle url submition

app.post("/short",ShortUrl)

//redirect to originalUrl

app.get("/:shortCode",getOriginalUrl)

app.listen("4000",()=>{
    console.log("Server Running on port 4000")
})