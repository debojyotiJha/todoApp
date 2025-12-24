//importing the models

const Todo = require("../models/Todo");

//defining the route handler

exports.updateTodo = async(req,res) =>{
    try{
        //extracting the id from the params
        const {id} = req.params;
        //extracting the data from the body
        const{title,description} = req.body;

        //updating the todo entry in the DB
        const todo  = await Todo.findByIdAndUpdate({_id:id},{title,description,updatedAt:Date.now()},{new:true});
        //if no todo found with the given id
        if(!todo){
            return res.status(404).json({
                success:false,
                data:null,
                message:"No todo found with the given id"
            });
        }
        //sending the response
        res.status(200).json({
            success:true,
            data:todo,
            message:"Todo entry has been updated successfully"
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