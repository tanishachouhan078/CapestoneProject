const multer=require('multer');
const path=require('path')
multer({dest:"uploads/whychooseus"});
const express=require("express");
const { view } = require('../../Controller/Website/whyChooseUs.controller');
const route=express.Router();

module.exports=server=>{
    const storage=multer.diskStorage({
            destination: function (req,file,cb){
                cb(null,'uploads/whychooseus')
            },
            filename: function (req,file,cb){
                const uniqueSuffix=Date.now()+'-'+Math.round(Math.random()*1E9);
                cb(null,file.fieldname+'-'+uniqueSuffix+path.extname(file.originalname))
            }
        })
        const upload = multer({ storage: storage })

    route.post('/view',upload.none(),view);

    server.use('/api/website/why-choose-us',route)
}