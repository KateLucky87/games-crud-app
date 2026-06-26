
import './App.css'
import Navbar from './components/Navbar'
import {Routes,Route} from "react-router-dom"
import Home from './pages/Home'
import UpdateGames from './pages/UpdateGames'
import CreateGames from './pages/CreateGames'
import NotFound from './pages/NotFound'
import { useEffect } from 'react'
import { useThemeStore } from './store/useThemeStore'
function App() {
 const { theme } = useThemeStore();

  useEffect(() => {
    document.documentElement.classList.remove("light-mode", "dark-mode");
    document.documentElement.classList.add(`${theme}-mode`);
  }, [theme]);

  return (
    <div>
     <Navbar/>
     <Routes>
      <Route path="/" element={<Home/>}/>
       <Route path="/create" element={<CreateGames/>}/>
        <Route path="/update/:id" element={<UpdateGames/>}/>
         <Route path="*" element={<NotFound/>}/>
     </Routes>
    </div>
  )
}

export default App
