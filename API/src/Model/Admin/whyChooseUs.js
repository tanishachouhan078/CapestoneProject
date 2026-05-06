const mongoose=require('mongoose');

const Schema=mongoose.Schema={
    name:{
        type:String,
        required:[true,"Name is required."]
    },
    image:{
        type:String,
        default:""
    },
    reason:{
        type:String,
        required:[true,"Reason is required"]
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

const whyChooseUsModel=mongoose.model('/whyChooseUs',Schema);
module.exports=whyChooseUsModel;