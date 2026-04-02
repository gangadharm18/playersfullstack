const express=require('express')
const app=express();
app.use(express.json());
const cors=require('cors')
const path=require("path")
const db=require('./utils/databaseConnect')


//route
const playersRoute=require('./routes/playersRoute')

app.set('view engine','ejs')
app.set('views',path.join(__dirname,'views'))

app.use(cors());

app.use(express.static(path.join(__dirname,'public')))

db.sync({force:false}).then(()=>{
     app.listen(3000,()=>{
    console.log("listening to server")
})
})
.catch((err)=>{
    console.log(err)
})

app.get('/',(req,res)=>{
    res.render('index')
})
app.use('/players',playersRoute)

app.use((req,res)=>{
    res.status(404).send("page not Found")
})

