import { useState } from 'react'
import './App.css'
import MovieList from './cine/MovieList'
import { MovieContext, ThemeContext } from './context'
import Footer from './Footer'
import Header from './Header.jsx'
import Sidebar from './Sidebar.jsx'

function App() {
  const [cartData, setCartData] = useState([]);
  const [isDarkMode, setIsDarkMode] = useState(true);
  return (
    <>
      <ThemeContext value={{ isDarkMode, setIsDarkMode }}>
        <MovieContext value={{ cartData, setCartData }}>
          <Header />
          <main>
            <div className="container grid lg:grid-cols-[218px_1fr] gap-[3.5rem]">
              <Sidebar />
              <MovieList />
            </div>
          </main>
          <Footer />
        </MovieContext>
      </ThemeContext>

    </>
  )
}

export default App
