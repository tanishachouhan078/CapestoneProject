const multer=require('multer');
const path=require('path');
const express=require('express');
const { create, view, details, update, changeStatus, destroy } = require('../../Controller/Admin/whyChooseUs.controller');
multer({dest:'uploads/whychooseus'});
const route=express.Router();

module.exports=(server)=>{

   const storage = multer.diskStorage({
       destination: function (req, file, cb) {
         cb(null, "uploads/whychooseus");
       },
       filename: function (req, file, cb) {
         const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
         cb(
           null,
           file.fieldname + "-" + uniqueSuffix + path.extname(file.originalname),
         );
       },
     });

     const upload = multer({ storage: storage })

     route.post('/create',upload.single('image'),create);
     route.post('/view',upload.none(),view);
     route.post('/details/:id',details);
     route.put('/update/:id',upload.single('image'),update);
     route.put('/change-status',upload.none(),changeStatus);
     route.put('/delete',upload.none(),destroy);

     server.use('/api/admin/why-choose-us',route)
}
