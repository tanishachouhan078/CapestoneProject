const slugify = require("slugify");
const multer = require("multer");
const whyChooseUsModel = require("../../Model/Admin/whyChooseUs");
require("dotenv").config();

const generateUniqueSlug = async (Model, baseSlug) => {
  let slug = baseSlug;
  let count = 0;

  // Loop to find unique slug
  while (await Model.findOne({ slug })) {
    count++;
    slug = `${baseSlug}-${count}`;
  }

  return slug;
};

exports.create = async (request, response) => {
  const dataSave = request.body;

  
  if(request.file){
    if(request.file.filename){
      dataSave.image=request.file.filename
    }
  }


  if (request.body) {
    if (request.body.name != undefined && request.body.name != "") {
      var slug = slugify(request.body.name,{
        lower: true,
        strict: true,
      });

      dataSave.slug = await generateUniqueSlug(whyChooseUsModel, slug);
    }
  }

  whyChooseUsModel(dataSave)
    .save()
    .then((result) => {
      const data = {
        _status: true,
        _message: "Record saves successfully.",
        _data: result,
      };
      response.send(data);
    })
    .catch(() => {
      const data = {
        _status: false,
        _message: "Something went wrong!!",
        _data: null,
      };
      response.send(data);
    });
};

exports.view = async (request, response) => {
  var limit = 15;
  var page = 1;

  if (request.body) {
    if (request.body.limit != undefined && request.body.limit != "") {
      limit = request.body.limit;
    }
  }

  if (request.body) {
    if (request.body.page != undefined && request.body.page != "") {
      page: request.body.page;
    }
  }

  var skip=(page-1)*limit;
  
  var andCondition = [
    {
      deleted_at: null,
    },
  ];

  var orCondition = [];

  if (request.body) {
    if (request.body.name != undefined && request.body.name != "") {
      var name = new RegExp(request.body.name, "i");
      andCondition.push({ name: name });
    }
  }
  
  if (request.body) {
    if (request.body.status != undefined && request.body.status != "") {
      andCondition.push({ status: request.body.status });
    }
  }

  if (andCondition.length > 0) {
    var filter = { $and: andCondition };
  } else {
    filter = {};
  }

  if (orCondition.length > 0) {
    filter.$or = orCondition;
  }

  const totalRecords = await whyChooseUsModel.find(filter).countDocuments();

  const paginate = {
    total_pages: Math.ceil(totalRecords / limit),
    current_page: page,
    total_records: totalRecords,
  };

  whyChooseUsModel
    .find(filter)
    .limit(limit).skip(skip)
    .then((result) => {
      const data = {
        _status: true,
        _pagination:paginate,
        "image_path":process.env.whychooseus_image,
        _message: "Data fetched successfully",
        _data: result,
      };
      response.send(data);
    })
    .catch(() => {
      const data = {
        _status: false,
        _message: "Something went wrong!!",
        _data: null,
      };
      response.send(data);
    });
};

exports.details = async (request, response) => {
    whyChooseUsModel.findOne({
        _id:request.params.id
    })
    .then((result)=>{
        const data={
            _status:true,
            "image_path":process.env.whychooseus_image,
            _message:"Record details fetched successfully.",
            _data:result
        }
        response.send(data)
    })
    .catch(()=>{
        const data={
            _status:false,
            _message:"Something went wrong!!",
            _result:data
        }
        response.send(data)
    })
};

exports.update = async (request, response) => {
    const dataSave=request.body;

    
  if(request.file){
    if(request.file.filename){
      dataSave.image=request.file.filename
    }
  }

    dataSave.update_at=Date.now()

    whyChooseUsModel.updateMany({
        _id:request.params.id
    },{
        $set:dataSave
    })
    .then((result)=>{
        const data={
            _status:true,
            _message:"Record updated successfully.",
            _data:result
        }
        response.send(data)
    })
    .catch(()=>{
        const data={
            _status:false,
            _message:"Something went wrong!!",
            _data:null
        }
        response.send(data)
    })
};

exports.changeStatus = async (request, response) => {
    whyChooseUsModel.updateMany({
        _id:request.body.ids
    },[
        {
            $set:{
                status:{$not:"$status"}
            }
        }
    ],{
        updatePipeline:true
    })
    .then((result)=>{
        const data={
            _status:true,
            _message:"Status changed successfully.",
            _data:result
        }
        response.send(data)
    })
    .catch(()=>{
        const data={
            _status:false,
            _message:"Something went wrong!!",
            _data:null
        }
        response.send(data)
    })
};

exports.destroy = async (request, response) => {
    const dataSave={};

    dataSave.deleted_at=Date.now();

    whyChooseUsModel.updateMany({
        _id:request.body.ids
    },{
        $set:dataSave
    })
    .then((result)=>{
        const data={
            _status:true,
            _message:"Data deleted successfully.",
            _data:result
        }
        response.send(data)
    })
    .catch(()=>{
        const data={
            _status:false,
            _message:"Something went wrong!!",
            _data:null
        }
        response.send(data)
    })

};
