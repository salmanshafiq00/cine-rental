import { useReducer, useState } from 'react';
import { ToastContainer } from 'react-toastify';
import './App.css';
import { MovieContext, ThemeContext } from './context';
import Page from './Page';
import { cartReducer, initialState } from './reducers/CartReducer';

function App() {
  const [state, dispatch] = useReducer(cartReducer, initialState);
  const [isDarkMode, setIsDarkMode] = useState(true);

  return (
    <>
      <ThemeContext value={{ isDarkMode, setIsDarkMode }}>
        <MovieContext value={{ state, dispatch }}>
          <Page />
          <ToastContainer />
        </MovieContext>
      </ThemeContext>

    </>
  )
}

export default App
