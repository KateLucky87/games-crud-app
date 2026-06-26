import React from 'react'
import GamesList from '../components/GamesList'
import axios from "axios"
import {useQuery} from '@tanstack/react-query'

const Home = () => {
const fetchGamesList=async()=>{
        const resp = await axios.get("http://localhost:3000/api/games")   
   return resp.data    
}
     const { data: games = [], isLoading} = useQuery({ 
        queryKey: ['games'], 
        queryFn: fetchGamesList 
    });
if(isLoading) return <p>Games are loading...</p>

  return (
    <div className='page-container'>
        <h1>Make Games</h1>
        <div className='bg-card' style={{marginTop:"1rem",padding:"1rem"}}>
          <GamesList games={games}/>
        </div>
    </div>
  )
}

export default Home
