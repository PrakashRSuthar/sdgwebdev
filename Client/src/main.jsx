import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import App from './App';
import AdminPage from './pages/adminpage';
import EventsPage from './pages/Events';
import Navbar from './components/Navbar';
import Wastereduce from './pages/waste';

// import './index.css'
// import App from './App.jsx'
// import { Routes, Route } from 'react-router-dom'
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Router>
      <Navbar/>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/events" element={<EventsPage/>}/> 
        <Route path="/admin" element={<AdminPage/>}/>
        <Route path="/waste" element={<Wastereduce/>}/>



      </Routes>
    </Router>
  </React.StrictMode>
);