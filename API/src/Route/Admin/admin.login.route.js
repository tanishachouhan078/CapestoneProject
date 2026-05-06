// used to create routes
const express = require('express');
const route = express.Router();
const multer = require('multer')
multer({ dest: 'uploads/admins' })
const path = require('path');
const { register, login, viewProfile, updateProfile, changePassword, forgotPassword, resetPassword } = require('../../Controller/Admin/admin.login.controller');

module.exports = server => {

    const storage = multer.diskStorage({
        destination: function (req, file, cb) {
            cb(null, 'uploads/admins')
        },
        filename: function (req, file, cb) {
            const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9)
            cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname))
        }
    })

    const upload = multer({ storage: storage })

    route.post('/register', upload.none(), register);

    route.post('/login', upload.none(), login);

    route.post('/view-profile', upload.single('image'), viewProfile);

    route.put('/update-profile', upload.single('image'), updateProfile);

    route.put('/change-password', upload.none(), changePassword);

    route.post('/forgot-password', upload.none(), forgotPassword);

    route.put('/reset-password', upload.none(), resetPassword);

    server.use('/api/admin/admin-login', route)
}