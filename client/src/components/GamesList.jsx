import { useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import React from 'react'
import { Link} from 'react-router-dom';

const GamesList = ({games}) => {

  const deleteGame=async(id)=>{
       const resp = await axios.delete(`http://localhost:3000/api/games/${id}`);
            return resp.data;
}
 const queryClient = useQueryClient()

const { mutate,isPending} = useMutation({
    mutationFn: deleteGame,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['games'] });;
      
    },
    onError: (err) => {
      console.error("Ошибка при обновлении:", err.message);
    }
  })

const handleDelete =(id)=>{
  if (window.confirm("Are you sure you want to delete this game?")) {
      mutate(id);
    }
}
  return (
   <div className="games-grid">
      {games.map((game, key) => (
        <div key={key} className="game-card">
          <h3>{game.name}</h3>
          <p>{game.platform}</p>
          <p>{game.genre}</p>
          <div><Link to={`/update/${game.id}`}>Edit</Link>
         {isPending ? 
         <button>Deleting ...</button> : 
         <button onClick={()=>{handleDelete(game.id)}} disabled={isPending}>Delete</button>}
          </div>

        </div>
      ))}
    </div>
  );
}
export default GamesList

