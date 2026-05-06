const mongoose = require("mongoose");
const path = require("path");
const multer = require("multer");
multer({ dest: "uploads/testimonial" });
const express=require('express');
const { create, view, details, update, changeStatus, destroy } = require("../../Controller/Admin/testimonial.controller");
const route=express.Router();

module.exports = (server) => {

  const storage = multer.diskStorage({
    destination: function (req, file, cb) {
      cb(null, "uploads/testimonial");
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

  route.post('/create',upload.none(),create);
  route.post('/view',upload.none(),view);
  route.post('/details/:id',upload.none(),details);
  route.put('/update/:id',upload.none(),update);
  route.put('/change-status',upload.none(),changeStatus);
  route.put('/delete',upload.none(),destroy);

  server.use('/api/admin/testimonials',route)

};
