const { default: slugify } = require("slugify");
const topicModel = require("../../Model/Admin/topic");
const multer = require("multer");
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
      var slug = slugify(request.body.name, {
        lower: true,
        strict: true,
      });

      dataSave.slug = await generateUniqueSlug(topicModel, slug);
    }
  }

  topicModel(dataSave)
    .save()
    .then((result) => {
      const data = {
        _status: true,
        _message: "Record saved successfully",
        _data: result,
      };
      response.send(data);
    })
    .catch(() => {
      const data = {
        _status: false,
        _message: "Something went wrong",
        _data: null,
      };
      response.send(data);
    });
};

exports.view = async (request, response) => {
  var page = 1;
  var limit = 15;


  if (request.body) {
    if (request.body.page != undefined && request.body.page != "") {
      page = request.body.page;
    }
  }
  if (request.body) {
    if (request.body.limit != undefined && request.body.limit != "") {
      limit = request.body.limit;
    }
  }

  
  var skip = (page - 1) * limit;

  var andCondition = [
    {
      deleted_at: null,
    },
  ];
  var orCondition = [];

  if (request.body) {
    if (request.body.name != "" && request.body.name!=undefined) {
      var name = new RegExp(request.body.name, "i");
      andCondition.push({ name: name });
    }
  }

  if (request.body) {
    if (request.body.status != "" && request.body.status != undefined) {
      andCondition.push({ status: request.body.status });
    }
  }

  if (andCondition.length > 0) {
    var filter = { $and: andCondition };
  } else {
    var filter = {};
  }

  if (orCondition.length > 0) {
    filter.$or = orCondition;
  }

  var totalRecords = await topicModel.find(filter).countDocuments();
  const paginate = {
    current_page: page,
    total_pages: Math.ceil(totalRecords / limit),
    total_records: totalRecords,
  };

  topicModel
    .find(filter)
    .limit(limit).skip(skip)
    .skip(skip)
    .sort({
        _id:'desc'
    })
    .limit(limit)
    .then((result) => {
      const data = {
        _status: true,
        _message: "Data fetched successfully.",
        _pagination: paginate,
        'image_path': process.env.topic_image,
        _data: result,
      };
      response.send(data);
    })
    .catch(() => {
      const data = {
        _status: false,
        _message: "Something went wrong!!.",
        _data: null,
      };
      response.send(data);
    });
};

exports.details = async (request, response) => {
  topicModel
    .findOne({
      _id: request.params.id,
    })
    .then((result) => {
      const data = {
        _status: true,
        _message: "Record fetched successfully.",
        'image_path': process.env.topic_image,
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

  
  if(request.file){
    if(request.file.filename){
      dataSave.image=request.file.filename
    }
  }


  if(request.body){
    if(request.body.name!="" && request.body.name!=undefined){
      var slug = slugify(request.body.name, {
    lower: true,
    strict: true,
  });
  dataSave.slug = await generateUniqueSlug(topicModel, slug);  
    }
  }

  topicModel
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
  topicModel
    .updateMany(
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
    .then((result) => {
      const data = {
        _status: true,
        _message: "Status changed successfully.",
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

exports.destroy = async (request, response) => {
  const dataSave = {};
  dataSave.deleted_at = Date.now();

  topicModel
    .updateMany(
      {
        _id: request.body.ids,
      },
      {
        $set: dataSave,
      },
    )
    .then((result) => {
      const data = {
        _status: true,
        _message: "Record deleted successfully.",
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
