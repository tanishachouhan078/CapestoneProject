const multer=require('multer');
multer({dest:'uploads/admins'});
const path=require('path');
const express=require('express');
const { view, create, details, update, changeStatus, destroy } = require('../../Controller/Admin/admin.controller');
const route=express.Router();

module.exports=server=>{

     const storage=multer.diskStorage({
            destination: function (req,file,cb){
                cb(null,'uploads/admins')
            },
            filename: function (req,file,cb){
                const uniqueSuffix=Date.now()+'-'+Math.round(Math.random()*1E9);
                cb(null,file.fieldname+'-'+uniqueSuffix+path.extname(file.originalname))
            }
        })
        const upload = multer({ storage: storage })

    route.post('/create',upload.single('image'),create);
    route.post('/view',upload.none(),view);
    route.post('/details/:id',details);
    route.put('/update/:id',upload.single('image'),update);
    route.put('/change-status',upload.none(),changeStatus);
    route.put('/delete',upload.none(),destroy);

    server.use('/api/admin/admins',route)
}