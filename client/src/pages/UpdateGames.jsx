import React, { useEffect } from 'react'
import { yupResolver } from '@hookform/resolvers/yup'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query' // Добавили useQueryClient
import axios from 'axios'
import { useForm } from 'react-hook-form'
import { useNavigate, useParams } from 'react-router-dom'
import * as yup from "yup"

const UpdateGames = () => {
  const {id}=useParams()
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
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  })
  const getGame=async()=>{
      const resp = await axios.get(`http://localhost:3000/api/games/${id}`);
            return resp.data;
          }
  const editGame=async(updData)=>{
       const resp = await axios.put(`http://localhost:3000/api/games/${id}`,updData);
            return resp.data;
}

const { data, error,isError, isLoading} = useQuery({ 
        queryKey: ['game',id], 
        queryFn: getGame 
    });

const navigate = useNavigate() 
  const queryClient = useQueryClient()
const { mutate, isPending } = useMutation({
    mutationFn: editGame,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['games'] });
      queryClient.invalidateQueries({ queryKey: ['game', id] });
      
      navigate("/");
    },
    onError: (err) => {
      console.error("Ошибка при обновлении:", err.message);
    }
  })

    useEffect(() => {
    if (data) {
      reset({ name: data.name, platform: data.platform, genre: data.genre });
    }
  }, [data, reset]);

  const onSubmit = (formData) => {
    mutate({
      name: formData.name,
      platform: formData.platform,
      genre: formData.genre,
    });
  };


  if (isLoading) return <div className="page-container"><p>Game is loading...</p></div>
  if (isError) return <div className="page-container"><p style={{ color: "red" }}>{error.message}</p></div>

  return (
    <div className="page-container">
      <h2>Update Game</h2>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="form-container bg-card"
        style={{ padding: "1rem" }}
      >
        <label> Game Name </label>
        <input placeholder="E.g. Super Mario" {...register("name")} />
        {errors.name && <p style={{ color: "red" }}> {errors.name.message}</p>}

        <label> Platform </label>
        <input placeholder="E.g. Switch, PC" {...register("platform")} />
        {errors.platform && <p style={{ color: "red" }}> {errors.platform.message}</p>}

        <label> Genre </label>
        <input placeholder="E.g. RPG, Action, Puzzle" {...register("genre")} />
        {errors.genre && <p style={{ color: "red" }}> {errors.genre.message}</p>}

        {/* Задизейблили кнопку во время отправки */}
        <button type="submit" disabled={isPending}>
          {isPending ? "Updating..." : "Update"}
        </button>
      </form>
    </div>
  );
}

export default UpdateGames
