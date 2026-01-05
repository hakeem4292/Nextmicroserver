let express = require('express')
let mongoose = require('mongoose')
let axios = require('axios')
let Question = require('../Model/Question')
let auth = require('../Middleware/auth')

let Router = express.Router()

Router.get('/', async (req, res) => {
    let fullquestions = await Question.find()
    res.json(fullquestions)
})
Router.get('/:id', async (req, res) => {
    let id = req.params.id
    let singledata = await Question.findById(id)
    console.log("singlequestion:", singledata)
    res.json(singledata)
})
Router.delete('/:id', auth, async (req, res) => {
    let id = req.params.id
    let userid = req.user.userid
    console.log("idd:", userid);

    try {


        let question = await Question.findById(id)
        if (!question) res.status(400).json({ message: "the question is not findable" })
        if (userid!==question.userId.toString()&&req.user.role!=="ADMIN"){
            return res.status(400).json({ message: "only the owner or admin can delete the question" })

        }
    } catch (error) {
        console.error(error);
    }


})

module.exports = Router