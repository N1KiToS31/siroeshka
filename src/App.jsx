import Header from './components/Header.jsx'
import MainPage from "./pages/mainPage.jsx";
import {Routes, Route} from "react-router-dom";
import Catalog from "./components/Catalog.jsx";
import Cart from "./components/Сart.jsx";
import {useState} from "react";
import {Overlay} from "./components/ui/Overlay.jsx";


function App() {
    const [isCartOpen, setIsCartOpen] = useState(false);
  return (
    <>
        <Header setIsCartOpen={setIsCartOpen}/>
        <Routes>
            <Route path="/" element={<MainPage/>}/>
            <Route path="/catalog" element={<Catalog/>}/>
        </Routes>
        <Cart isOpen={isCartOpen} onClose={() => setIsCartOpen(false)}/>
        <Overlay isOpen={isCartOpen} onClose={() => setIsCartOpen(false)}/>
    </>
  )
}

export default App
