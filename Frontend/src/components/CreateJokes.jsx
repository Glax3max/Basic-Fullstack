import "./createJoke.css"
import axios from "axios";
import { useState } from "react";
const CreateJokes = ({onJokeAdd}) => {
    const [title,setTitle] = useState("");
    const [content,setContent] = useState("");
    const addJoke = () => {
        if(title.length > 0 && content.length > 0) {
            axios.post("/api/jokes",{
                title:title,
                content:content
            }).then(()=> {
                if(title.length > 0 &&content.length > 0){
                    onJokeAdd()
                }
            }
            )
            
    
            setContent("")
            setTitle("")
            
            console.log("Jokes added successfully")
        }else{
            console.log("Title or content are empty")
        }
    }

    const deleteJoke = () => {
        axios.delete("/api/jokes")
        .then((res)=>{
            console.log("All jokes deleted")
        })

        onJokeAdd()
        console.log("Success fully deleted")
    }
    return(
        <div className="container">
            <div className="inputArea">
            <input 
                type="text" 
                name="title" 
                placeholder="put Title here" 
                className="title"
                value={title}
                onChange={(e)=>setTitle(e.target.value)}
            />
            <input 
                type="text" 
                name="content" 
                placeholder="put Content here" 
                className="content"
                value={content}
                onChange={(e)=>setContent(e.target.value)}
            />
                </div>
            <div className="container2">
            <button className="addBtn" onClick={addJoke}>Add jokes</button>
            <button className="delBtn" onClick={deleteJoke}>Delete all</button>
            </div>
        </div>
    )    
}

export default CreateJokes;