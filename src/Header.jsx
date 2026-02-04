import { useContext, useState } from 'react';
import Moon from './assets/icons/moon.svg';
import Sun from './assets/icons/sun.svg';
import Logo from './assets/logo.svg';
import Ring from './assets/ring.svg';
import ShoppingCart from './assets/shopping-cart.svg';
import CartDetail from './cine/CartDetail';
import { MovieContext, ThemeContext } from './context';

function Header() {
  const [showCart, setShowCart] = useState(false);
  const { cartData } = useContext(MovieContext);
  const { isDarkMode, setIsDarkMode } = useContext(ThemeContext);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };
  return (
    <header>
      {
        showCart && <CartDetail cartData={cartData} onClose={() => setShowCart(false)} />
      }
      <nav className="container flex items-center justify-between space-x-10 py-6">
        <a href="index.html">
          <img src={Logo} width="139" height="26" alt="" />
        </a>

        <ul className="flex items-center space-x-5">
          <li>
            <a className="bg-primary/20 dark:bg-primary/[7%] rounded-lg backdrop-blur-[2px] p-1 inline-block" href="#">
              <img src={Ring} width="24" height="24" alt="" />
            </a>
          </li>
          <li>
            <button 
              onClick={toggleTheme}
              className="bg-primary/20 dark:bg-primary/[7%] rounded-lg backdrop-blur-[2px] p-1 inline-block hover:bg-primary/30 dark:hover:bg-primary/[10%] transition-colors" 
              aria-label="Toggle theme"
            >
              <img src={isDarkMode ? Moon : Sun} width="24" height="24" alt="Theme toggle" />
            </button>
          </li>
          <li>
            <a onClick={() => setShowCart(true)} className="bg-primary/20 dark:bg-primary/[7%] rounded-lg backdrop-blur-[2px] p-1 inline-block" href="#">
              <img src={ShoppingCart} width="24" height="24" alt="" />
              {
                cartData?.length > 0 && (
                  <span className="bg-[#FF6B00] text-white text-xs font-semibold leading-none rounded-full w-5 h-5 flex items-center justify-center absolute -top-2 -right-2">
                    {cartData.length}
                  </span>
                )
              }
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
};
export default Header;