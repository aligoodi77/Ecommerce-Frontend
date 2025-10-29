import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";
import CartModal from "../pages/shop/CartModal";
import { useLogoutUserMutation } from "../redux/features/auth/authApi";
import { logout } from "../redux/features/auth/authSlice";

function NavBar() {
  const products = useSelector((state) => state.cart.products);

  const [isCartOpen, setIsCartOpen] = useState(false);

  function handleCartToggle() {
    setIsCartOpen(!isCartOpen);
  }

  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const [logoutUser] = useLogoutUserMutation();
  const navigate = useNavigate();

  //dropdown menus
  const [isDropDownOpen, setIsDropDownOpen] = useState(false);
  function handleDropDownToggle() {
    setIsDropDownOpen(!isDropDownOpen);
  }

  const adminDropDownsMenus = [
    { label: "Dashboard", path: "/dashboard/admin" },
    { label: "Manage Item", path: "/dashboard/manage-products" },
    { label: "All Orders", path: "/dashboard/manage-orders" },
    { label: "All New Post", path: "/dashboard/add-new-post" },
  ];

  const userDropDownsMenus = [
    { label: "Dashboard", path: "/dashboard" },
    { label: "Profile", path: "/dashboard/profile" },
    { label: "Payments", path: "/dashboard/payments" },
    { label: "Orders", path: "/dashboard/orders" },
  ];

  const dropDownMenus =
    user?.role === "admin "
      ? [...adminDropDownsMenus]
      : [...userDropDownsMenus];

  const handleLogout = async () => {
    try {
      await logoutUser().unwrap();
      dispatch(logout());
      navigate("/");
    } catch (error) {
      console.error("failed to log out", error);
    }
  };

  return (
    <header className="fixed-nav-bar w-nav">
      <nav className="max-w-screen-2xl mx-auto px-4 flex justify-between items-center">
        <ul className="nav__links">
          <li className="link">
            <Link to="/">Home</Link>
          </li>
          <li className="link">
            <Link to="/shop">Shop</Link>
          </li>
          <li className="link">
            <Link to="/">Pages</Link>
          </li>
          <li className="link">
            <Link to="/contact">Contact</Link>
          </li>
        </ul>

        <div className="nav__logo">
          <Link to="/">
            Shop<span>.</span>
          </Link>
        </div>

        <div className="nav__icons relative">
          <span>
            <Link to="search">
              <i className="ri-search-line"></i>
            </Link>
          </span>

          <span>
            <button
              onClick={handleCartToggle}
              className="hover:text-primary bg-transparent border-none outline-none p-0"
            >
              <i className="ri-shopping-bag-line"></i>
              <sup className="text-sm inline-block px-1.5 text-white rounded-full bg-primary text-center">
                {products.length}
              </sup>
            </button>
          </span>

          <span>
            {user && user ? (
              <>
                <img
                  onClick={handleDropDownToggle}
                  src={user?.profileImage}
                  alt=""
                  className="size-6 rounded-full cursor-pointer"
                />
                {isDropDownOpen && (
                  <div className="absolute right-0 mt-3 p-4 w-48 bg-white border border-gray-200 rounded-lg shadow-lg z-50">
                    <ul className="font-medium space-y-4 p-2">
                      {dropDownMenus.map((menu, index) => (
                        <li key={index}>
                          <Link
                            onClick={() => setIsDropDownOpen(false)}
                            className="dropdown-items"
                            to={menu.path}
                          >
                            {menu.label}
                          </Link>
                        </li>
                      ))}
                      <li>
                        <Link className="dropdown-items" onClick={handleLogout}>
                          Logout
                        </Link>
                      </li>
                    </ul>
                  </div>
                )}
              </>
            ) : (
              <Link to="login">
                <i className="ri-user-line"></i>
              </Link>
            )}
          </span>
        </div>
      </nav>

      {isCartOpen && (
        <CartModal
          products={products}
          isOpen={isCartOpen}
          isClose={handleCartToggle}
        />
      )}
    </header>
  );
}

export default NavBar;
