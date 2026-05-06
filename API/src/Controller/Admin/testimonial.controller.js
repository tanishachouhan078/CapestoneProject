const slugify = require("slugify");
const multer = require("multer");
const testimonialModel = require("../../Model/Admin/testimonial");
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

  


  if (request.body) {
    if (request.body.name != undefined && request.body.name != "") {
      var slug = slugify(request.body.name,{
        lower: true,
        strict: true,
      });
      dataSave.slug = await generateUniqueSlug(testimonialModel, slug);
    }
  }

  testimonialModel(dataSave)
    .save()
    .then((result) => {
      const data = {
        _status: true,
        _message: "Record created successfully.",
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
    if (request.body.limit != undefined && request.body.limit == "") {
      limit = request.body.limit;
    }
  }

  if (request.body) {
    if (request.body.page != undefined && request.body.page == "") {
      limit = request.body.page;
    }
  }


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

  skip = (page - 1) * limit;
  
  var filter;
  if (andCondition.length > 0) {
    filter = { $and: andCondition };
  } else {
    filter = {};
  }

  if (orCondition.length > 0) {
    filter.$or = orCondition;
  }

  const totalRecords = await testimonialModel.find(filter).countDocuments();

  const paginate = {
    total_pages: Math.ceil(totalRecords / limit),
    current_page: page,
    total_records: totalRecords,
  };

  testimonialModel
    .find(filter)
    .limit(limit).skip(skip)
    .then((result) => {
      const data = {
        _status: true,
        _pagination:paginate,
        _message: "Data fetched successfully.",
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
  testimonialModel
    .findOne({
      _id: request.params.id,
    })
    .then((result) => {
      const data = {
        _status: true,
        _message: "Record details fetched successfully.",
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

exports.update = async (request, response) => {
  const dataSave = request.body;

  


  dataSave.updated_at = Date.now();

  testimonialModel
    .updateOne(
      {
        _id: request.params.id,
      },
      {
        $set: dataSave,
      },
    )
    .then((result) => {
      const data = {
        _status: true,
        _message: "Record updated successfully.",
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

exports.changeStatus = async (request, response) => {
  testimonialModel.updateMany(
    {
      _id: request.body.ids,
    },
    [
      {
        $set: {
          status: { $not: "$status" },
        },
      },
    ],
    {
      updatePipeline: true,
    },
  )
  .then((result)=>{
    const data={
        _status:true,
        _message:"Status Changed Successfully.",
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
    testimonialModel.updateMany({
        _id:request.body.ids,
    },{
        $set:dataSave
    })
    .then((result)=>{
        const data={
            _status:true,
            _message:"Record deleted successfully.",
            _data:result,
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
