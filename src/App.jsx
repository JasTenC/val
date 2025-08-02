import { useState } from 'react'
import './App.css'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import { Login } from './pages/Login'
import { Home } from './pages/Home/Home'
import { Message } from './pages/Message'
import { Song } from './pages/Song'
import { Picture } from './pages/Picture'
import { LastMessage } from './pages/LastMessage'
import  heartBg  from './image/heartBg.avif'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />}/>
        <Route path="/home" element={<Home />}/>
        <Route path="/message" element={<Message />}/>
        <Route path="/song" element={<Song />}/>
        <Route path="/picture" element={<Picture />}/>
        <Route path="/lastMessage" element={<LastMessage />}/>
      </Routes>
    </Router>
  )
}

export default App
