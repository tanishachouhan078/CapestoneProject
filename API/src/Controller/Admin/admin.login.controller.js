var jwt = require("jsonwebtoken");
const nodemailer = require("nodemailer");
const secretKey = "123456";
require("dotenv").config();
const bcrypt = require("bcrypt");
const adminModel = require("../../Model/Admin/admin");
const saltRounds = 10;

exports.register = async (request, response) => {
  var dataSave = request.body;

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
      var token = jwt.sign({ userInfo: result }, secretKey);
      const data = {
        _status: true,
        _message: "Account Registered Successfully",
        _token: token,
        _data: result,
      };
      response.send(data);
    })
    .catch((error) => {
      var errorMessages = {};

      for (var index in error.errors) {
        errorMessages[index] = error.errors[index].message;
      }

      const data = {
        _status: false,
        _message: "Something went wrong !",
        _error: errorMessages,
        data: null,
      };

      response.send(data);
    });
};

exports.login = async (request, response) => {
  if (request.body) {
    const checkEmail = await adminModel.findOne({
      email: request.body.email,
      deleted_at: null,
      role_type: "admin",
    });

    if (!checkEmail) {
      const data = {
        _status: false,
        _message: "Email Id do not exists.",
        _data: null,
      };
      response.send(data);
    }
    if (checkEmail._status == 0) {
      const data = {
        _status: false,
        _message: "This account is deactivated",
        _data: null,
      };
    }

    if (request.body.password != "") {
      var token = jwt.sign({ userInfo: checkEmail }, secretKey);

      var password = await bcrypt.compare(
        request.body.password,
        checkEmail.password,
      );
      if (password) {
        const data = {
          _status: true,
          _message: "Login Successfully",
          _token: token,
          _data: checkEmail,
        };
        response.send(data);
      } else {
        const data = {
          _status: false,
          _message: "Password is incorrect.",
          _data: null,
        };
        response.send(data);
      }
    }
  } else {
    const data = {
      _status: false,
      _message: "Required field is missing.",
      _data: null,
    };
    response.send(data);
  }
};

exports.viewProfile = async (request, response) => {
  const token = request.headers.authorization.split(" ");
  try {
    var verifyToken = jwt.verify(token[1], secretKey);
  } catch (error) {
    const data = {
      _status: false,
      _message: "Token Expired",
      _is_token: 1,
      _data: null,
    };
    response.send(data);
  }
  adminModel
    .findOne({
      _id: verifyToken.userInfo._id,
      deleted_at: null,
      role_type: "admin",
    })
    .then((result) => {
      const data = {
        _status: true,
        _message: "Data fetched successfully",
        _is_token: 0,
        _data: result,
      };
      response.send(data);
    })
    .catch(() => {
      const data = {
        _status: false,
        _message: "Something went wrong",
        _is_token: 0,
        _data: null,
      };
      response.send(data);
    });
};

exports.updateProfile = async (request, response) => {
  const dataSave=request.body;
  var topics;
  var new_quiz;
  const token = request.headers.authorization.split(" ");
  console.log(request.body)

  try {
    var verifyToken = jwt.verify(token[1], secretKey);
  } catch (error) {
    const data = {
      _status: false,
      _message: "Token Expired",
      _is_token: 1,
      _data: null,
    };
    response.send(data);
  }

  if (request.body) {
    const checkEmail = await adminModel.findOne({
      email: request.body.email,
      deleted_at: null,
      role_type: "admin",
    });

    if (checkEmail && checkEmail.email != verifyToken.userInfo.email) {
      const data = {
        _status: false,
        _message: "Email already exists.",
        _data: null,
      };
      response.send(data);
    }

    
    if (request.body) {
      if (
        request.body.topic_name != " " &&
        request.body.topic_name != undefined
      ) {

        topics=request.body.topic_name;
        
      }
    }

    if (request.body) {
      if (request.body.quiz_name != "" && request.body.quiz_name != undefined) {
        new_quiz={
          quiz_name: request.body.quiz_name,
          quiz_topic: request.body.quiz_topic,
        };
      }
    }

    adminModel
      .updateOne(
        {
          _id: verifyToken.userInfo._id,
        },
        {
          $set: dataSave,
          $push:{
            created_quizes:new_quiz,
            created_topics:topics,
          }
        },
      )
      .then((result) => {
        
        const data = {
          _status: true,
          _message: "Record updated successfully",
          _is_token: 0,
          _data: result,
        };
        response.send(data);
      })
      .catch(() => {
        const data = {
          _status: false,
          _message: "Something went wrong",
          _is_token: 0,
          _data: null,
        };
        response.send(data);
      });
  }
};

exports.changePassword = async (request, response) => {
  const token = request.headers.authorization.split(" ");
  try {
    var verifyToken = jwt.verify(token[1], secretKey);
  } catch (error) {
    const data = {
      _status: false,
      _message: "Token Expired",
      _is_token: 1,
      _data: null,
    };
    response.send(data);
  }

  if (request.body) {
    const password = await bcrypt.compare(
      request.body.current_password,
      verifyToken.userInfo.password,
    );

    if (!password) {
      const data = {
        _status: false,
        _message: "Current Password is incorrect.",
        _is_token: 0,
        _data: null,
      };
      response.send(data);
    }

    if (request.body.current_password == request.body.new_password) {
      const data = {
        _status: false,
        _message: "New password and Current password can not be same.",
        _is_token: 0,
        _data: null,
      };
      response.send(data);
    }

    if (request.body.new_password != request.body.confirm_password) {
      const data = {
        _status: false,
        _message: "New password and Confirm password should be same.",
        _is_token: 0,
        _data: null,
      };
      response.send(data);
    }

    const dataSave = {};
    dataSave.password = await bcrypt.hash(
      request.body.new_password,
      saltRounds,
    );

    adminModel
      .updateOne(
        {
          _id: verifyToken.userInfo._id,
        },
        {
          $set: dataSave,
        },
      )
      .then((result) => {
        const data = {
          _status: true,
          _message: "Password Updated Successfully.",
          _is_token: 0,
          _data: result,
        };
        response.send(data);
      })
      .catch(() => {
        const data = {
          _status: false,
          _message: "Something went wrong.",
          _is_token: 0,
          _data: null,
        };
        response.send(data);
      });
  }
};

exports.forgotPassword = async (request, response) => {
  if (request.body) {
    const checkEmail = await adminModel.findOne({
      email: request.body.email,
      deleted_at: null,
      role_type: "admin",
    });

    if (!checkEmail) {
      const data = {
        _status: false,
        _message: "Email id do not exists.",
        _is_token: 0,
        _data: null,
      };
    }

    try {
      const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
          user: "tanishachouhan834@gmail.com",
          pass: process.env.GOOGLE_APP_PASSWORD,
        },
      });
      const resetToken = jwt.sign(
        { email: checkEmail.email, userId: checkEmail._id },
        secretKey,
      );
      const resetLink = `http://localhost:5173/reset-password/${resetToken}`;

      const info = transporter
        .sendMail({
          from: '"Trivia Trails" <tanishachouhan834@gmail.com>',
          to: request.body.email,
          subject: "Password Reset Request",
          text: `Click the link to reset your password: ${resetLink}`,
          html: `
                        <h2>Password Reset Request</h2>
                        <p>You have requested to reset your password. Please click the link below to proceed:</p>
                        <a href="${resetLink}" style="background-color: #007bff; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px; display: inline-block;">Reset Password</a>
                        <p>This link will expire in 1 hour.</p>
                        <p>If you didn't request this, please ignore this email.</p>
                    `,
        })
        .then((result) => {
          const data = {
            _status: true,
            _message: "Email Sent successfully!",
            _data: result,
          };
          response.send(data);
        })
        .catch(() => {
          const data = {
            _status: true,
            _message: "Something went wrong!",
            _data: null,
          };
          response.send(data);
        });
    } catch (error) {
      const data = {
        _status: false,
        _message: "Something went wrong",
        _is_token: 0,
        _data: null,
      };
      response.send(data);
    }
  } else {
    const data = {
      _status: false,
      _message: "Email is required",
      _is_token: 0,
      _data: null,
    };
    response.send(data);
  }
};

exports.resetPassword = async (request, response) => {
  const token = request.headers.authorization.split(" ");

  if (
    !token[1] ||
    !request.body.new_password ||
    !request.body.confirm_password
  ) {
    const data = {
      _status: false,
      _message: "Token and password fields are required.",
      _is_token: 0,
      _data: null,
    };
    return response.send(data);
  }

  if (request.body.new_password !== request.body.confirm_password) {
    const data = {
      _status: false,
      _message: "New password and Confirm password should be same.",
      _is_token: 0,
      _data: null,
    };
    return response.send(data);
  }

  try {
    const verifyToken = jwt.verify(token[1], secretKey);

    const checkUser = await adminModel.findOne({
      _id: verifyToken.userId,
      email: verifyToken.email,
      deleted_at: null,
      role_type: "admin",
    });
    if (!checkUser) {
      const data = {
        _status: false,
        _message: "Admin not found.",
        _is_token: 0,
        _data: null,
      };
      return response.send(data);
    }

    const hashedPassword = await bcrypt.hash(
      request.body.new_password,
      saltRounds,
    );
    console.log(hashedPassword);

    await adminModel
      .updateOne(
        {
          _id: verifyToken.userId,
        },
        {
          $set: { password: hashedPassword },
        },
      )
      .then((result) => {
        const data = {
          _status: true,
          _message: "Password reset successfully.",
          _is_token: 0,
          _data: result,
        };
        response.send(data);
      })
      .catch(() => {
        const data = {
          _status: false,
          _message: "Something went wrong.",
          _is_token: 0,
          _data: null,
        };
        response.send(data);
      });
  } catch (error) {
    const data = {
      _status: false,
      _message: "Invalid or expired token.",
      _is_token: 1,
      _data: null,
    };
    return response.send(data);
  }
};
