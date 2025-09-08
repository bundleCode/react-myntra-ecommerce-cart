import { IoPersonOutline } from "react-icons/io5";
import { FaRegFaceGrinHearts } from "react-icons/fa6";
import { GrShop } from "react-icons/gr";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

const Header = () => {
  const bagItemIds = useSelector((store) => store.bag); // gettting the cart total items. Based on the total items we will display show the total no. items has been selected to purchase.

  return (
    <>
      <header>
        <div className="logo_container">
          <Link to="/">
            <img
              className="myntra_home"
              src="images/myntra_logo.webp"
              alt="Myntra Home"
            />
          </Link>
        </div>
        <nav className="nav_bar">
          <a href="#">Men</a>
          <a href="#">Women</a>
          <a href="#">Kids</a>
          <a href="#">Home & Living</a>
          <a href="#">Beauty</a>
          <a href="#">
            Studio <sup>New</sup>
          </a>
        </nav>
        <div className="search_bar">
          <span className="material-symbols-outlined search_icon">Search</span>
          <input
            className="search_input"
            placeholder="Find products, brands and more"
          />
        </div>
        <div className="action_bar">
          <div className="action_container">
            <IoPersonOutline style={{ fontSize: "18px" }} />
            <span className="action_name">Profile</span>
          </div>

          <div className="action_container">
            <FaRegFaceGrinHearts style={{ fontSize: "17px" }} />
            <span className="action_name">Wishlist</span>
          </div>

          <Link className="action_container" to="/bag">
            <GrShop style={{ fontSize: "18px" }} />
            <span className="action_name">Bag</span>
            <span className="bag-item-count">{bagItemIds.length}</span>
          </Link>
        </div>
      </header>
    </>
  );
};
export default Header;
