import dotenv from "dotenv"
dotenv.config();
import express, { urlencoded } from "express"
import mongoose from "mongoose"
const app = express();
const APP_PORT = process.env.APP_PORT

const jokeSchema = new mongoose.Schema({
    id:{
        type:Number,
        required:true,
        unique:true
    },
    title:{
        type:String,
        required:true,
    },
    content: {
        type:String,
        required:true,
    }
})

const JOKE = mongoose.model("JOKE",jokeSchema);

app.use(express.json())
app.use(express.static('dist'))
app.use(urlencoded({extended:false}))
// get a list of 5 jokes

app.post('/api/jokes',(req,res)=> {
    const {title,content} = req.body;
    const id =Date.now();

    try{
        JOKE.create({
            id,
            title,
            content
        })
        return res.send("Success Fully added")
    }catch(err) {
        return res.send("Couldn't abe to add jokes")
    }
})


app.get('/api/jokes',async(req,res)=> {
    const jokes = await JOKE.find({});
    console.log(jokes)
    return res.send(jokes)
})

app.delete("/api/jokes",async(req,res)=> {
    const del = await JOKE.deleteMany()
    console.log("deleted success fully")
    return res.status(200).send("Deleted")
})


app.post('/api/jokes/tintin', (req,res)=> {
    const body = req.body;
    console.log(body);

    return res.send({success:true,body})
})


try{
    mongoose.connect(process.env.MONGO_URL)
    .then((err,data)=> {
        console.log("Successfully connected")
        app.listen(APP_PORT,()=> {
            console.log("Server is running successfully on",APP_PORT);
        })
    })
}catch(err) {
    console.log(err)
}