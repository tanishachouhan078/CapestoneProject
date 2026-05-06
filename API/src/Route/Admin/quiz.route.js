const path=require('path');
const express=require('express');
const route=express.Router();
const multer=require('multer');
const { create, view, update, details, changeStatus, destroy } = require('../../Controller/Admin/quiz.controller');
const upload=multer({dest:'uploads/quiz'})

module.exports=server=>{
    const storage=multer.diskStorage({
        destination:function (req,file,cb){
            cb(null,'uploads/quiz')
        },
        filename:function (req,file,cb){
            const uniqueSuffix=Date.now()+'-'+Math.round(Math.random()*1E9);
            cb(null,file.fieldname+'-'+uniqueSuffix+ path.extname(file.originalname))
        },
    })

    const upload = multer({ storage: storage })

    route.post('/create',upload.single('image'),create);
    route.post('/view',upload.none(),view);
    route.put('/update/:id',upload.single('image'),update);
    route.post('/details/:id',details);
    route.put('/change-status',upload.none(),changeStatus);
    route.put('/delete',upload.none(),destroy);

    server.use('/api/admin/quizs',route)
}