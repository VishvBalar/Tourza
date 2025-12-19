import React from 'react'
import './App.css'
import AppRouter from "./router/AppRouter";
import NavbarUnique from './components/NavbarUnique.jsx'
import FooterNew from './components/FooterNew.jsx'
import Toast from './components/ui/Toast'

function App() {
  return (
   <>
      <Toast />
      <NavbarUnique />
      <AppRouter />
      <FooterNew />
    </>
  )
}

export default App
