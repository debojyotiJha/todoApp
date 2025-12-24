//importing the models

const Todo = require("../models/Todo");

//defining the route handler

exports.getTodo= async(req,res) =>{
    try{
        //fetching all the todo entries from the DB
        const todos = await Todo.find({});
        //sending the response
        res.status(200).json({
            success:true,
            data:todos,
            message:"Fetched all todo entries successfully"
        });
    }

    catch(err){
        console.error(err);
        res.status(500).json({
            success:false,
            data:"internal server error",
            message:err.message,
        })


    }
}


exports.getTodoById = async(req,res) => {
    try{
        //extracting the id from the params
        const id = req.params.id;
        //fetching the todo entry from the DB now by using the id we got
        const todo = await Todo.findById({_id:id});

        //suppose if no todo found with the given id
        if(!todo){
            res.status(404).json({
                success:false,
                data:null,
                message:"No todo found with the given id"
            });
        }
        //data found sending the response
        res.status(200).json({
            success:true,
            data:todo,
            message:`Fetched the todo entry successfully ${id}`,
        })
    }
    catch(err){
        console.error(err);
        res.status(500).json({
            success:false,
            data:"internal server error",
            message:err.message,
        })

    }
}