import { useState } from 'react';
import './App.css';
import { MovieContext, ThemeContext } from './context';
import Page from './Page';

function App() {
  const [cartData, setCartData] = useState([]);
  const [isDarkMode, setIsDarkMode] = useState(true);

  return (
    <>
      <ThemeContext value={{ isDarkMode, setIsDarkMode }}>
        <MovieContext value={{ cartData, setCartData }}>
          <Page />
        </MovieContext>
      </ThemeContext>

    </>
  )
}

export default App
