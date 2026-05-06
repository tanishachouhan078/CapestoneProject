const multer=require('multer');
const path=require('path')
multer({dest:"uploads/user"});
const express=require("express");
const { view, details, changeStatus, destroy } = require('../../Controller/Admin/user.controller');
const route=express.Router();

module.exports=server=>{
    const storage=multer.diskStorage({
            destination: function (req,file,cb){
                cb(null,'uploads/topics')
            },
            filename: function (req,file,cb){
                const uniqueSuffix=Date.now()+'-'+Math.round(Math.random()*1E9);
                cb(null,file.fieldname+'-'+uniqueSuffix+path.extname(file.originalname))
            }
        })
        const upload = multer({ storage: storage })

    route.post('/view',upload.none(),view);
    route.post('/details/:id',details)
    route.put('/change-status',upload.none(),changeStatus)
    route.put('/delete',upload.none(),destroy)

    server.use('/api/admin/users',route)
}