const express=require('express');
const bodyParser=require("body-parser");
const app=express();
const Post=require('./models/posts');
const mongoose= require('mongoose');

mongoose.connect('mongodb+srv://kiran:FwxEtojNaCU3HDGm@cluster0.yqqbbeo.mongodb.net/')
.then(()=>{
console.log("Database connection successfull.");
})
.catch(()=>{
console.log("Database connection failed.");

})
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({extended:false}));
app.use((req,res,next)=>{
    res.setHeader("Access-Control-Allow-Origin","*");
    res.setHeader("Access-Control-Allow-Headers","Origin ,Content-Type,Accept,X-Requested-With");
    res.setHeader("Access-Control-Allow-methods","GET,POST,PATCH,DELETE,OPTIONS")
    next();
});

//Post call
app.post('/api/post',(req,res,next)=>{
console.log(req.body);
const post=new Post({
    title:req.body.title,
    content:req.body.content
})
post.save()
.then(createdPost=>{
res.status(201).json({
    message:"Posts added successfully.",
    postId:createdPost._id
})
});

});


//Get call
app.use('/api/post',(req,res,next)=>{
Post.find().then((documents)=>{
console.log(documents);
res.status(200).json({
message:"Post fetched successfully.",
post:documents
})
})


});

module.exports = app;