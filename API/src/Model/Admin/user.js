const mongoose=require('mongoose')

const Schema=mongoose.Schema={
    name:{
        type:String,
        require:[true,"Name is required"]
    },
    email:{
        type:String,
        require:[true,"Email is required"]
    },
    mobile_number:{
        type:Number,
    },
    password:{
        type:String,
        require:[true,"Password is required"]
    },
    image:{
        type:String,
        default:""
    },
    quiz:{
        type:Array,
        default:[]
    },
    score_history:{
        type:Number,
        default:0
    },
    out_of:{
        type:Number,
        default:0
    },
    performance:{
        type:String,
        default:"0%"
    },
    gender:{
        type:String,
    },
    address:{
        type:String,
    },
    role_type:{
        type:String,
        default:"user"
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

const userModel=mongoose.model('users',Schema);
module.exports=userModel;