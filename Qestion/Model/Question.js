let mongoose=require('mongoose')


let QuestionSchema =new mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    discription:{
        type:String,
        required:true
    },
    tags:{
        type:String,
        required:true
    },
    code:{
        type:String,
        default:""

    },
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        required:true
    },
    views:{
        type:Number,
        default:0
    }
},{timestamps:true})


module.exports=mongoose.model("Question",QuestionSchema)