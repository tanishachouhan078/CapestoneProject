const mongoose=require('mongoose')

const Schema=mongoose.Schema={
    name:{
        type:String,
        required:[true,'Name is required']
    },
    topic_id:{
        type:String,
        required:[true,"Topic is required"],
        ref:"topics"
    },
    created_by:{
        type:String,
        required:[true,"Created By is required"]
    },
    slug:{
        type:String,
        required:[true,'Slug is required']
    },
    quiz:{
        type:Object,
        required:[true,"Quiz is required"]
    },
    image:{
        type:String,
        default:''
    },
    order:{
        type:Number,
        default:0
    },
    created_at:{
        type:String,
        default:Date.now(),
    },
    updated_at:{
        type:String,
        default:Date.now()
    },
    deleted_at:{
        type:String,
        default:null
    },
    status:{
        type:Boolean,
        default:true
    }
}

const quizModel=mongoose.model('quizs',Schema);
module.exports=quizModel;