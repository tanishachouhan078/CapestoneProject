const multer = require("multer");
const { default: slugify } = require("slugify");
const quizModel = require("../../Model/Admin/quiz");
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

  dataSave.quiz = {
    question_1: {
      question: request.body.ques1,
      answer: request.body.answer1,
      options: {
        optiona: request.body.option_1_a,
        optionb: request.body.option_1_b,
        optionc: request.body.option_1_c,
        optiond: request.body.option_1_d,
      },
    },
    question_2: {
      question: request.body.ques2,
      answer: request.body.answer2,
      options: {
        optiona: request.body.option_2_a,
        optionb: request.body.option_2_b,
        optionc: request.body.option_2_c,
        optiond: request.body.option_2_d,
      },
    },
    question_3: {
      question: request.body.ques3,
      answer: request.body.answer3,
      options: {
        optiona: request.body.option_3_a,
        optionb: request.body.option_3_b,
        optionc: request.body.option_3_c,
        optiond: request.body.option_3_d,
      },
    },
    question_4: {
      question: request.body.ques4,
      answer: request.body.answer4,
      options: {
        optiona: request.body.option_4_a,
        optionb: request.body.option_4_b,
        optionc: request.body.option_4_c,
        optiond: request.body.option_4_d,
      },
    },
    question_5: {
      question: request.body.ques5,
      answer: request.body.answer5,
      options: {
        optiona: request.body.option_5_a,
        optionb: request.body.option_5_b,
        optionc: request.body.option_5_c,
        optiond: request.body.option_5_d,
      },
    },
  };

  if (request.body.name != "") {
    var slug = slugify(request.body.name, {
      lower: true,
      strict: true,
    });
    dataSave.slug = await generateUniqueSlug(quizModel, slug);
  }

  quizModel(dataSave).save()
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
  var page = 1;
  var limit = 15;

  if (request.body) {
    if (request.body.page != "" && request.body.page != undefined) {
      page = request.body.page;
    }
  }
  if (request.body) {
    if (request.body.limit != "" && request.body.limit != undefined) {
      limit = request.body.limit;
    }
  }

  var andCondition = [
    {
      deleted_at: null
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

  
  var skip = (page - 1) * limit;

  var filter;
  if (andCondition.length > 0) {
    filter = { $and: andCondition };
  } else {
    filter = {};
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
    .limit(limit).skip(skip)
    .sort({
        _id:'desc',
    })
    .populate('topic_id','name')
    .then((result) => {
      console.log(result)
      const data = {
        _status: true,
        _message: "Records Fetched Successfully.",
        'image_path': process.env.quiz_image,
        _pagination: paginate,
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

  
  if(request.file){
    if(request.file.filename){
      dataSave.image=request.file.filename
    }
  }


  dataSave.quiz = {
    question_1: {
      question: request.body.ques1,
      answer: request.body.answer1,
      options: {
        optiona: request.body.option_1_a,
        optionb: request.body.option_1_b,
        optionc: request.body.option_1_c,
        optiond: request.body.option_1_d,
      },
    },
    question_2: {
      question: request.body.ques2,
      answer: request.body.answer2,
      options: {
        optiona: request.body.option_2_a,
        optionb: request.body.option_2_b,
        optionc: request.body.option_2_c,
        optiond: request.body.option_2_d,
      },
    },
    question_3: {
      question: request.body.ques3,
      answer: request.body.answer3,
      options: {
        optiona: request.body.option_3_a,
        optionb: request.body.option_3_b,
        optionc: request.body.option_3_c,
        optiond: request.body.option_3_d,
      },
    },
    question_4: {
      question: request.body.ques4,
      answer: request.body.answer4,
      options: {
        optiona: request.body.option_4_a,
        optionb: request.body.option_4_b,
        optionc: request.body.option_4_c,
        optiond: request.body.option_4_d,
      },
    },
    question_5: {
      question: request.body.ques5,
      answer: request.body.answer5,
      options: {
        optiona: request.body.option_5_a,
        optionb: request.body.option_5_b,
        optionc: request.body.option_5_c,
        optiond: request.body.option_5_d,
      },
    },
  };

  if (request.body.name != "") {
    var slug = slugify(request.body.name, {
      lower: true,
      strict: true,
    });
    dataSave.slug = await generateUniqueSlug(quizModel, slug);
  }

  quizModel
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

exports.details = async (request, response) => {
  quizModel
    .findOne({
      _id: request.params.id,
    })
    .populate('topic_id','name')
    .then((result) => {
      const data = {
        _status: true,
        _message: "Record fetched successfully.",
        "image_path":process.env.quiz_image,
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
  quizModel
    .updateMany(
      {
        _id: request.body.ids,
      },
      [
        {
          $set: {
            status: {
              $not: "$status",
            },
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
        _message: "Status Changed Successfully.",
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
  quizModel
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
        _message: "Record Deleted Successfully.",
        _data: result,
      };
      response.send(data);
    })
    .catch(() => {
      const data = {
        _status: false,
        _messsage: "Something went wrong!!",
        _data: null,
      };
      response.send(data);
    });
};
