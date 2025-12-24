//importing the models

const Todo = require("../models/Todo");

//defining the route handler

exports.deleteTodo = async(req,res) =>{
    try{
        const {id} = req.params;
        //deleting the todo entry in the DB
        const todo = await Todo.findByIdAndDelete(id);

        //deleted status
        res.status(200).json({
            success:true,
            data:todo,
            message:"Todo entry has been deleted successfully"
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