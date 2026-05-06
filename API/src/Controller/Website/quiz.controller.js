const multer = require("multer");
const quizModel = require("../../Model/Admin/quiz");
require("dotenv").config();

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
  const skip = (page - 1) * limit;

  const andCondition = [
    {
      deleted_at: null,
    },
  ];
  const orCondition = [];

  if (request.body) {
    if (request.body.name != undefined && request.body.name != "") {
      var name = new RegExp(request.body.name, "i");
      andCondition.push({ name: name });
    }
  }

if (request.body) {
    if (request.body.topic_id != undefined && request.body.topic_id != "") {
      andCondition.push({ topic_id: request.body.topic_id });
    }
  }
  if (request.body) {
    if (request.body.slug != undefined && request.body.slug != "") {
      andCondition.push({ slug: request.body.slug });
    }
  }

  if (request.body) {
    if (request.body.status != undefined) {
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

  const totalRecords = await quizModel.find(filter).countDocuments();

  const paginate = {
    current_page: page,
    total_pages: Math.ceil(totalRecords / limit),
    total_records: totalRecords,
  };

  quizModel
    .find(filter)
    .populate('topic_id','name slug')
    .limit(limit).skip(skip)
    .then((result) => {
      const data = {
        _status: true,
        _pagination: paginate,
        image_path: process.env.quiz_image,
        _message: "Records fetched successfully.",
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