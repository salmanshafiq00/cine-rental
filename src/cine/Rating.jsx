import Star from '../assets/star.svg';

function Rating({ value }) {
  return (
    Array.from({ length: value }).map((_, index) => (
      <img key={index} src={Star} width="14" height="14" alt="Star" />
    ))
  );
};
export default Rating;