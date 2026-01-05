let mongoose = require('mongoose')

let AnswerSchema = new mongoose.Schema({
    questionId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true
    },
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true
    },
    content: {
        Type: String,
        required: true
    },
    votes: {
        type: Number,
        default: 0
    }



},{timestamps:true})


module.exports = mongoose.model("answer", AnswerSchema)