const mongoose=require('mongoose');

const Schema=mongoose.Schema={
    name:{
        type:String,
        required:[true,"Name is required"]
    },
    created_by:{
        type:String,
        required:[true,"Created By is required"]
    },
    slug:{
        type:String,
        required:[true,"Slug is required"]
    },
    image:{
        type:String,
        default:""
    },
    order:{
        type:Number,
        default:0
    },
    created_at:{
        type:String,
        default:Date.now()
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

const topicModel=mongoose.model('topics',Schema);
module.exports=topicModel;