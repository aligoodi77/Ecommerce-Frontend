function RatingStar({ rating, setRating }) {
  const stars = [];

  for (let i = 1; i <= 5; i++) {
    const isFilled = i <= rating;

    stars.push(
      <span
        key={i}
        onClick={() => setRating && setRating(i)}
        className={`ri-star${
          isFilled ? "-fill" : "-line"
        } text-xl cursor-pointer transition-colors ${
          isFilled ? "text-yellow-400" : "text-gray-400 hover:text-yellow-300"
        }`}
      ></span>
    );
  }

  return <div className="flex items-center gap-1">{stars}</div>;
}

export default RatingStar;
