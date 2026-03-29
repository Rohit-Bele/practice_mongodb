import express from "express"
import cors from "cors"
import Usermodel from './userModelDB.js'


const app = express()

app.use(express.json())
app.use(express.urlencoded({extended: true}))

app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
    methods: ['GET','POST','DELETE','OPTIONS'],
    allowedHeaders: ['Content-type','Authorization']
  })
)


app.get('/',(req ,res,next)=>
{
    res.send("hello world")
})


app.get('/create-user',async (req,res,next)=>
{
  const newUser = await Usermodel.create({
    name:"Rohit",
    email:"rohit@gmail.com",
    age:22
  })
   res.send(newUser)
})

app.get('/update-user',async (req,res,next)=>
{
const updatedUser = await Usermodel.findOneAndUpdate(
  { name: "Rohit" },
  { name: "virat" },
  { new: true }
);
res.send(updatedUser)
})


app.get('/read-user',async (req,res,next)=>
{
  let readuser = await Usermodel.find()
  res.send(readuser)
})


app.get('/delete-user',async (req ,res,next)=>
{
  const deleteuser = await Usermodel.findOneAndDelete({name:"virat"})
  res.send(deleteuser)
})

app.listen(5000, () => {
  console.log(`Example app listening on port ${5000}`)
})

console.log(Usermodel) 