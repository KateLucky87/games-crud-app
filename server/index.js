import express from "express";
import cors from "cors";
import { games } from "./fakeDB.js";

const PORT = 3000;

const app = express();
app.use(express.json());
app.use(cors());

app.get("/api/games", (req, res) => {
 res.status(200).send(games);
});

app.get("/api/games/:id", (req, res) => {
  const {id}=req.params
  const game = games.find((g)=>g.id===Number(id))
  if(!game) return  res.status(404).send({error:"No game found"})
 res.status(200).send(game);
});

app.post('/api/games', (req, res) => {
    const newGame=req.body
  games.push({...newGame,id:games.length  +1});
  res.status(201).send(newGame)
});


app.put("/api/games/:id", (req, res) => {
  const { id } = req.params;
  const newUpdatedGame = req.body;

  const index = games.findIndex((g) => g.id === Number(id));
  if (index === -1) {
    return res.status(404).json({ error: "Game not found." });
  }
  games[index] = {
    ...games[index],
    name: newUpdatedGame.name,
    platform: newUpdatedGame.platform,
    genre: newUpdatedGame.genre,
  };
  res.json(games[index]);
});

app.delete("/api/games/:id", (req, res) => {
  const {id}=req.params
  const indexGame= games.findIndex((g)=>g.id === Number(id))
  if (indexGame === -1) {
    return res.status(404).send({ error: "Game not found." });
  }
  const [deleteGame] = games.splice(indexGame,1)
  res.status(200).send(deleteGame);
});

app.listen(PORT, () => {
    console.log(`Сервер успешно запущен на порту ${PORT}`);
});