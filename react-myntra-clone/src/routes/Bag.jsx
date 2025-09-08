import { useSelector } from "react-redux";
import BagItem from "../components/BagItem";
import BagSummary from "../components/BagSummary";

const Bag = () => {
  const bagItems = useSelector((store) => store.bag);
  const items = useSelector((store) => store.items);
  //How filtering works here:
  //Filter returns those items if the specified condition is true
  //from the list of items, getting the id of each item using filter then this Id is checking with
  // bagItems Id-list array using indexOf function. if id found, in bagItems Id-list then indexOf returns the index and finally comapring return the index value is 0 and greater than 0 (>0). As we now that indexOf returns -1 if not matched.
  const finalItems = items.filter((item) => {
    return bagItems.indexOf(item.id) >= 0;
  });

  return (
    <>
      <main>
        <div className="bag-page py-4">
          <div className="bag-items-container">
            {finalItems.map((item) => (
              <BagItem item={item} key={item.id} />
            ))}
          </div>
          <div className="bag-summary">
            <BagSummary />
          </div>
        </div>
      </main>
    </>
  );
};

export default Bag;
