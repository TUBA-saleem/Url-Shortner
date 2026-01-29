const mongoose=require("mongoose")

const UrlSchema=mongoose.Schema({

    shortCode:String,
    longUrl:String,

})


const URL=mongoose.model("ShortUrl",UrlSchema)

module.exports=URL

