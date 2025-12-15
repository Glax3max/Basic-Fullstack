import { useEffect, useState } from 'react'
import './App.css'
import axios from "axios"
import CreateJokes from './components/createJokes'
function App() {
  const [jokes, setJokes] = useState([])

  const getJokes = () => {
    axios.get("/api/jokes")
    .then((response)=> {
      setJokes(response.data)
      console.log(response.data)
    }).catch((err)=> {
      console.log(err)
    })
  }
  useEffect(()=> {
    getJokes();
  },[])

  const getHello = () => {
    axios.post("/api/jokes/tintin",{
      success:true,
      name:"ABhishek Gupta",
      age:24
    }).then((res)=> {
      console.log(res.data)
    }
    ).catch(
      (err)=> {
        console.log(err)
      }
    )
  }

  return (
    <>
        <div>
          <CreateJokes onJokeAdd={getJokes}/>
          <h1>Jokes to uplift ur mood</h1>
          <p>JOKES: {jokes.length}</p>

          {jokes.map((joke)=>(
            <div key = {joke.id}>
              <h3>{joke.title}</h3>
              <p>{joke.content}</p>
            </div>
          ))}
        </div>

        {/* <button onClick={getJokes}>Click to get Jokes</button> */}
        <button onClick={getHello}>Get Hello</button>
    </>
  )
}

export default App
