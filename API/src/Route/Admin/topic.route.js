const express = require('express');
const route = express.Router();
const multer = require('multer')
multer({ dest: 'uploads/topics' })
const path = require('path');
const { create, view, update, details, destroy, changeStatus } = require('../../Controller/Admin/topic.controller');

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

    route.post('/create',upload.single('image'),create);
    route.post('/view',upload.none(),view);
    route.put('/update/:id',upload.single('image'),update);
    route.put('/change-status',upload.none(),changeStatus);
    route.post('/details/:id',upload.none(),details);
    route.put('/delete',upload.none(),destroy);

    server.use('/api/admin/topics',route)
}