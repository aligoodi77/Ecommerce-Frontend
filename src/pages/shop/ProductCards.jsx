import { Link } from "react-router-dom";
import RatingStar from "../../components/RatingStar";
import { useDispatch } from "react-redux";
import { addToCart } from "../../redux/features/cart/CartSlice";

function ProductCards({ products }) {
  const dispatch = useDispatch();

  const handleAddToCart = (product) => {
    console.log("clicked product:", product);
    dispatch(addToCart(product));
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
      {products.map((product, index) => (
        <div
          key={index}
          className="product__card group relative overflow-hidden"
        >
          <Link to={`/shop/${product._id}`}>
            <img
              src={product.image}
              alt={product.name}
              className="max-h-96 md:h-64 w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </Link>

          {/* cart icon */}
          <div className="hidden group-hover:block absolute top-3 right-3 transition-all duration-300">
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleAddToCart(product);
              }}
              className="border-none outline-none bg-transparent p-0"
            >
              <i className="ri-shopping-cart-2-line bg-primary p-1.5 text-white hover:bg-primary-dark rounded"></i>
            </button>
          </div>

          <div className="product__card__content mt-3">
            <h4 className="font-semibold">{product.name}</h4>
            <p className="flex items-center gap-2">
              <span>${product.price}</span>
              {product?.oldPrice ? (
                <s className="text-gray-500">${product.oldPrice}</s>
              ) : null}
            </p>
            <RatingStar rating={product.rating} />
          </div>
        </div>
      ))}
    </div>
  );
}

export default ProductCards;
