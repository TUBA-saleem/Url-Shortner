const URL=require("../Model/url")
const shortId=require("shortid")


async function ShortUrl(req,res){

    const longUrl=req.body.longUrl
    console.log(longUrl)
    const shortCode=shortId.generate();

    const shortUrl=`http://localhost:4000/${shortCode}`

    const short=await URL.create({shortCode,longUrl})
    console.log(short)
    res.render("UrlShortner.ejs",{shortUrl})

}

async function getOriginalUrl(req,res){

    const shortCode=req.params.shortCode

    const urlRecord=await URL.findOne({shortCode})

    if(urlRecord){
        res.redirect(urlRecord.longUrl)
    }
    else{
        res.status(404).send("URL NOT FIND")
    }

}

module.exports={ShortUrl,getOriginalUrl}