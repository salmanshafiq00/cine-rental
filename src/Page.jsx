import { useContext } from 'react'
import './App.css'
import MovieList from './cine/MovieList'
import { ThemeContext } from './context'
import Footer from './Footer'
import Header from './Header.jsx'
import Sidebar from './Sidebar.jsx'

function Page() {
  const { isDarkMode } = useContext(ThemeContext);
  return (
    <div className={`h-full w-full ${isDarkMode ? 'dark' : ''}`}>
      <Header />
      <main>
        <div className="container grid lg:grid-cols-[218px_1fr] gap-[3.5rem]">
          <Sidebar />
          <MovieList />
        </div>
      </main>
      <Footer />
    </div>
  );
};
export default Page;