import mongoose  from "mongoose";

mongoose.connect("mongodb://127.0.0.1:27017/myDB")

const userSchema  = mongoose.Schema({
    name:String,
    email:String,
    age:Number

})


const user =  mongoose.model("User",userSchema)


export default user
