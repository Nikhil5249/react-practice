import React from 'react'
import Header from './components/Header'
import Main from './components/main'
import Footer from './components/Footer'


const App = () => {
  return (
    <div>
      <Header title="My React Learning App" />
      <Main />
      <Footer year ="2025"  company ="Nikhil Tech" />  
    </div>
  )
}

export default App