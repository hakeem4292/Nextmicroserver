let express=require('express')
let mongoose=require('mongoose')
let auth=require('../Middleware/auth')
let Answer=require('../Model/Answer')

let Router=express.Router()
Router.get('/:id',async(req,res)=>{
let id=req.params.id
    try{
        let answers= await Answer.findById(id)
        res.json(answers)
    }catch(error){
        console.error(error)
        
    }

})
Router.post('/:id',auth,async(req,res)=>{
    let id=req.params.id
    let userid= req.user.userid
let{content}=req.body
//  const { questionId, content } = req.body;

    console.log("userid:",userid);
    try{
        let senddata=await Answer.create({
            userId:userid,
            questionId:id,
            content:content
        })
        res.json("ur answer is added ")

    }catch(error){
        console.error(error);
        
    }
    
})


module.exports=Router
