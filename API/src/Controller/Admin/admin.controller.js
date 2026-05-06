const multer = require("multer");
const sulgify = require("slugify");
const adminModel = require("../../Model/Admin/admin");
const bcrypt = require("bcrypt");
const saltRounds = 10;
require("dotenv").config();

exports.create = async (request, response) => {
  const dataSave = request.body;
    if (request.body) {
        const checkEmail = await adminModel.findOne({
          email: request.body.email,
          deleted_at: null,
          role_type: "user",
        });
    
        if (checkEmail && checkEmail.email != request.body.email) {
          const data = {
            _status: false,
            _message: "Email already exists.",
            _data: null,
          };
          response.send(data);
        }
      }

  if (request.body.password != "") {
    dataSave.password = await bcrypt.hash(request.body.password, saltRounds);
  }

  if (request.file) {
    if (request.file.filename) {
      dataSave.image = request.file.filename;
    }
  }

  if (request.body) {
    const checkEmail = await adminModel.findOne({
      email: request.body.email,
      deleted_at: null,
      role_type: "admin",
    });

    if (checkEmail) {
      const data = {
        _status: false,
        _message: "Email Id already exists.",
        _data: null,
      };
      response.send(data);
    }
    if (request.body.password != "") {
      dataSave.password = await bcrypt.hash(request.body.password, saltRounds);
    }
  }

  adminModel(dataSave)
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
    if (request.body.status != undefined) {
      andCondition.push({ status: request.body.status });
    }
  }
  
  const skip = (page - 1) * limit;

  if (andCondition.length > 0) {
    var filter = { $and: andCondition };
  } else {
    var filter = {};
  }

  if (orCondition.length > 0) {
    filter.$or = orCondition;
  }

  const totalRecords = await adminModel.find(filter).countDocuments();

  const paginate = {
    current_page: page,
    total_pages: Math.ceil(totalRecords / limit),
    total_records: totalRecords,
  };

  adminModel
    .find(filter)
    .limit(limit).skip(skip)
    .then((result) => {
      const data = {
        _status: true,
        _pagination: paginate,
        image_path: process.env.admin_image,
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

exports.details = async (request, response) => {
  adminModel
    .findOne({
      _id: request.params.id,
      deleted_at: null,
    })
    .then((result) => {
      const data = {
        _status: true,
        image_path: process.env.admin_image,
        _message: "Record fetched successfully!!",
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

  if (request.file) {
    if (request.file.filename) {
      dataSave.image = request.file.filename;
    }
  }

  dataSave.updated_at = Date.now();

  adminModel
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
  adminModel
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
  adminModel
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
