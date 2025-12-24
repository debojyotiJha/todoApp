//importing the models

const Todo = require("../models/Todo");

//defining the route handler

exports.createTodo = async(req,res) =>{
    try{
        //extracting the data here it is title and description from the body
        const {title,description} = req.body;
        //now after extracting creating a new TODO object and inserting it in to DB
        const response = await Todo.create({title,description});
        //sending a json response with a success flag
        res.status(200).json({
            success:true,
            data:response,
            message:"Entry has been created successfully"

        });

    }

    catch(err){
        console.log(err);
        console.error(err);
        res.status(500).json({
            success:false,
            data:"internal server error",
            message:err.message,
        })

    }
}
