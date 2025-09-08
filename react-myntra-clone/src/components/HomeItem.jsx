import { useDispatch, useSelector } from "react-redux";
import { bagActions } from "../store/bagSlice";
import { IoMdAddCircleOutline } from "react-icons/io";
import { RiDeleteBin6Line } from "react-icons/ri";

const HomeItem = ({ item }) => {
  const dispatch = useDispatch();
  const bagItems = useSelector((store) => store.bag); // gettting the cart total items.
  const itemSelected = bagItems.indexOf(item.id) >= 0; // here indexOf return the index of the bagItems array. the return index value starts from 0 to lenth-1. if not found found in the array, it returns -1. so this check returns true if the item is found and else returns false. Based on the value we will show the add button or remove button.

  const handleAddToBag = () => {
    dispatch(bagActions.addToBag(item.id));
  };
  const handleRemoveFromBag = () => {
    dispatch(bagActions.deleteFromCart(item.id));
  };

  return (
    <>
      <div className="item-container">
        <img className="item-image" src={item.image} alt="item image" />
        <div className="rating">
          {item.rating.stars} ⭐ | {item.rating.count}
        </div>
        <div className="company-name">{item.company}</div>
        <div className="item-name">{item.item_name}</div>
        <div className="price">
          <span className="current-price">Rs {item.current_price}</span>
          <span className="original-price">Rs {item.original_price}</span>
          <span className="discount">({item.discount_percentage}% OFF)</span>
        </div>
        {itemSelected ? (
          <button
            className="btn-add-bag btn btn-danger"
            onClick={handleRemoveFromBag}
          >
            <span className="d-flex align-items-center justify-content-center gap-1">
              <RiDeleteBin6Line style={{ fontSize: "18px" }} />
              <span>Remove</span>
            </span>
          </button>
        ) : (
          <button
            className="btn-add-bag btn btn-success"
            onClick={handleAddToBag}
          >
            <span className="d-flex align-items-center justify-content-center gap-1">
              <IoMdAddCircleOutline style={{ fontSize: "18px" }} />
              <span>Add to Bag</span>
            </span>
          </button>
        )}
      </div>
    </>
  );
};

export default HomeItem;
