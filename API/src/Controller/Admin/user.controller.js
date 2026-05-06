const multer=require('multer');
const userModel = require('../../Model/Admin/user');
require("dotenv").config();


exports.view=async(request,response)=>{

    var limit=15;
    var page=1;

    if(request.body){
        if(request.body.limit!=undefined && request.body.limit!=""){
            limit=request.body.limit;
        }
    }

    if(request.body){
        if(request.body.page!=undefined & request.body.page!=" "){
            page=request.body.page;
        }
    }

    var skip=(page-1)*limit

    const andCondition=[
        {
            deleted_at:null
        }
    ];

    const orCondition=[];

    if(request.body){
        if(request.body.name!=undefined && request.body.name!=""){
            var name=new RegExp(request.body.name,"i");
            andCondition.push({name:name})
        }
    }

    if(request.body){
        if(request.body.status!="" && request.body.status!=undefined){
            andCondition.push({status:request.body.status})
        }
    }

    if(andCondition.length>0){
        var filter={$and:andCondition}
    }else{
        filter={}
    }

    if(orCondition.length>0){
        filter.$or=orCondition
    }

    var totalRecords=await userModel.find(filter).countDocuments();

    const paginate={
        current_page:page,
        total_pages:Math.ceil(totalRecords/limit),
        total_records:totalRecords,
    }

    userModel.find(filter)
    .limit(limit).skip(skip)
    .then((result)=>{
        const data={
            _status:true,
            _pagination:paginate,
            "image_path":process.env.user_image,
            _message:"Records fetched successfully.",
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
}

exports.details=async(request,response)=>{
    userModel.findOne({
        _id:request.params.id,
        deleted_at:null
    })
    .then((result)=>{
        const data={
            _status:true,
            "image_path":process.env.user_image,
            _message:"Data fetched successfully.",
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

}

exports.changeStatus=async(request,response)=>{
    userModel.updateMany({
        _id:request.body.ids,
    },
    [
        {
          $set: {
            status: { $not: "$status" },
          },
        },
    ],
    {
        updatePipeline:true
    }
    )
    .then((result)=>{
        const data={
            _status:true,
            _message:"Status changed successfully",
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
}

exports.destroy=async(request,response)=>{
    const dataSave={};

    dataSave.deleted_at=Date.now();

    userModel.updateMany({
        _id:request.body.ids
    },
    {
        $set:dataSave
    }
    )
    .then((result)=>{
        const data={
            _status:true,
            _message:"Data Deleted Sucessfully.",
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
}