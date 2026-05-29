import { useContext, useState } from 'react'
import './App.css'
import Login from './components/Login'
import Dashboard from './components/Dashboard'
import { UserContext } from './contexts/UserContext'

function App() {

  const { user } = useContext(UserContext);

  console.log(user)

  return user.isLoggedIn ? <Dashboard /> : <Login />
}

export default App
