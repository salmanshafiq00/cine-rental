import { useContext, useState } from 'react';
import { toast } from "react-toastify";
import TagImg from '../assets/tag.svg';
import { MovieContext } from '../context';
import { getImgUrl } from "../utils/cine-utility";
import MovieDetailModal from './MovieDetailModal';
import Rating from "./Rating";

function MovieCard({ movie }) {
  const [showModal, setShowModal] = useState(false);
  const { state, dispatch } = useContext(MovieContext);

  const handleAddToCart = (event, movie) => {
    event.stopPropagation();

    const exists = state.cartItems.some(x => x.id === movie.id);

    if (exists) {
      toast.info("Movie already in cart!");
      return;
    }

    dispatch({ type: "ADD_TO_CART", payload: movie });

    toast.success(`Movie ${movie.title} added to cart!`);
  }

  return (
    <>
      {showModal && <MovieDetailModal movie={movie} onAddToCart={handleAddToCart} onClose={() => setShowModal(false)} />}

      <figure className="p-4 border border-black/10 shadow-sm dark:border-white/10 rounded-xl">
        <a onClick={() => setShowModal(true)} href="#">
          <img className="w-full object-cover" src={getImgUrl(movie.cover)} alt={movie.title} />
          <figcaption className="pt-4">
            <h3 className="text-xl mb-1">{movie.title}</h3>
            <p className="text-[#575A6E] text-sm mb-2">{movie.genre}</p>
            <div className="flex items-center space-x-1 mb-5">
              <Rating rating={movie.rating} />
            </div>
            <button
              onClick={(event) => handleAddToCart(event, movie)}
              className="bg-primary cursor-pointer rounded-lg py-2 px-5 flex items-center justify-center gap-2 text-[#171923] font-semibold text-sm w-full mt-2"
            >
              <img src={TagImg} alt="Tag" />
              <span>${movie.price} | Add to Cart</span>
            </button>
          </figcaption>
        </a>

      </figure>
    </>

  );
};
export default MovieCard;