//port config
const port = 3001;
const name = "sadil";
const id= 1234;

//express config
const exp = require('express');
//config the server application 
const app = exp();

//old way
//app.listen(port, function(){
  //  console.log("Server strated At port: ${port}");
//});

app.get('/',(req,res)=>{
    res.json({message: "Hello world"});
});






//My day

app.listen(port,()=>{
    console.log(`Server strated At port: ${port}`);
    console.log(`My name is ${name} and my id is ${id}`);

    })



