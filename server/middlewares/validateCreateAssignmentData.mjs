
const allowedCategory =["Math", "English", "Biology"];
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


export const validateCreateAssignmentData = (req,res,next)=>{
    let errors ={};

    if (!req.body.title){
        errors.title = "Title is missing"
    }
        if (!req.body.content){
        errors.content = "Content is missing"
    }
        if (!req.body.category){
        errors.category = "Category is missing"
    }
        if (!req.body.email){
        errors.email= "Email is missing"
    }

    if (req.body.category){
        if (!allowedCategory.includes(req.body.category)){
        errors.category = "Category must be Math, English or Biology"
        }
    }

    if(req.body.email && typeof req.body.email === "string"){
        if (!emailRegex.test(req.body.email)){
            errors.email = "Invalid email format"
        }
    }

    if (req.body.content && typeof req.body.content === "string"){
        if (req.body.content.length < 500 || req.body.content.length > 1000){
            errors.content = "Content length must be between 500 and 1000 characters"
        }
    }

    if (Object.keys(errors).length > 0){
        return res.status(400).json({
    message:`Validation failed`,errors
    })
    }
    next();
}