const express=require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser=require('body-parser')


const server=express();

server.use(bodyParser.json())

server.use(cors({
  origin: 'http://localhost:5173', // Allow requests from your frontend origin
  methods: 'GET,HEAD,PUT,PATCH,POST,DELETE', // Specify the methods allowed
  credentials: true, // If you need to send cookies/auth headers with cross-origin requests
  optionsSuccessStatus: 204 // Some legacy browsers (IE11, various SmartTVs) choke on 200
}));

// parse requests of content-type - application/json
server.use(express.json());

// parse requests of content-type - application/x-www-form-urlencoded
server.use(express.urlencoded({ extended: true }));



mongoose.connect('mongodb://127.0.0.1:27017/wsb_185_project')
.then(() => console.log('Connected!'));


server.use('/uploads/topics', express.static('uploads/topics'));
server.use('/uploads/quiz', express.static('uploads/quiz'));
server.use('/uploads/testimonial', express.static('uploads/testimonial'));
server.use('/uploads/admins', express.static('uploads/admins'));
server.use('/uploads/user', express.static('uploads/user'));
server.use('/uploads/whychooseus', express.static('uploads/whychooseus'));

// Admin
require('./src/Route/Admin/topic.route')(server)
require('./src/Route/Admin/quiz.route')(server)
require('./src/Route/Admin/admin.route')(server)
require('./src/Route/Admin/user.route')(server)
require('./src/Route/Admin/whyChooseUs.route')(server)
require('./src/Route/Admin/testimonial.route')(server)
require('./src/Route/Admin/admin.login.route')(server)
require('./src/Route/Website/user.route')(server)
require('./src/Route/Website/testimonial.route')(server)
require('./src/Route/Website/topic.route')(server)
require('./src/Route/Website/quiz.route')(server)
require('./src/Route/Website/whyChooseUs.route')(server)


server.listen(5000,()=>{
    console.log('Server is working fine!!')
})