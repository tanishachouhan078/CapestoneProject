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
    role_type:{
        type:String,
        default:"admin"
    },
    created_quizes:{
        type:Array,
        default:[]
    },
    created_topics:{
        type:Array,
        default:[]
    },
    password:{
        type:String,
        require:[true,"Password is required"]
    },
    mobile_number:{
        type:Number,
    },
    gender:{
        type:String,
    },
    address:{
        type:String,
    },
    image:{
        type:String,
        default:""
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

const adminModel=mongoose.model('admins',Schema)
module.exports=adminModel;
