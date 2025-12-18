import { Collectionitem } from "./components/Collectionitem.jsx"
import { Featured } from "./components/Featured.jsx"
import Header from "./components/Header.jsx"
import { Hero } from "./components/Hero.jsx"
import { Navbar } from "./components/Navbar.jsx"

function App(){
  return(
    <>
        <Header/>
        <Navbar/>
        <Hero/>
        <Featured/>
        <Collectionitem/>
    </>
  )
}

export default App
