const mongoose=require('mongoose');

const Schema=mongoose.Schema={
    name:{
        type:String,
        required:[true,'Name is required']
    },
    caption:{
        type:String,
        required:[true,'Caption is required']
    },
    message:{
        type:String,
        required:[true,"Message is required"]
    },
    profession:{
        type:String,
        required:[true,'Profession is required']
    },
    rating:{
        type:Number,
        required:[true,'Rating is required']
    },
    status:{
        type:Boolean,
        default:true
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
    }

};

const testimonialModel=mongoose.model('testimonials',Schema);
module.exports=testimonialModel;