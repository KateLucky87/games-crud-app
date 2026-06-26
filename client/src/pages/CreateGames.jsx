import React from 'react'
import {useForm} from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"
import * as yup from "yup"
import axios from 'axios'
import { useMutation } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'


const CreateGames = () => {
    const schema = yup
  .object({
    name: yup.string().required(),
    platform: yup.string().required(),
    genre: yup.string().required(),
  })
  .required()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  })
  const navigate=useNavigate()

const createNewGameReq=async(newGame)=>{
 const resp = await axios.post("http://localhost:3000/api/games", newGame);
            return resp.data;
}
  const {mutate,isPending} = useMutation({mutationFn:createNewGameReq ,onSuccess:()=>{navigate("/")}})
  const onSubmit = ({name,platform,genre}) => mutate({
    name,
    platform,
    genre
  })
  
  return (
    <div className="page-container">
      <h2>Add A New Game</h2>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="form-container bg-card"
        style={{ padding: "1rem" }}
      >
        <label> Game Name </label>
        <input
          placeholder="E.g. Super Mario"
          {...register("name", { required: "Name is required." })}
        />

        {errors.name && <p style={{ color: "red" }}> {errors.name.message}</p>}

        <label> Platform </label>
        <input
          placeholder="E.g. Switch, PC"
          {...register("platform", { required: "Platform is required." })}
        />
        {errors.platform && (
          <p style={{ color: "red" }}> {errors.platform.message}</p>
        )}

        <label> Genre </label>
        <input
          placeholder="E.g. RPG, Action, Puzzle"
          {...register("genre", { required: "Genre is required." })}
        />
        {errors.genre && (
          <p style={{ color: "red" }}> {errors.genre.message}</p>
        )}

        {isPending ?<button type="submit"> Creating..</button>:<button type="submit"> Create</button>}
      </form>
    </div>
  );
}


export default CreateGames
