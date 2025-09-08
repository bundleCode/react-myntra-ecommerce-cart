import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { itemsActions } from "../store/itemsSlice";
import { fetchStatusActions } from "../store/fetchStatusSlice";

const FetchItems = () => {
  const fetchStatus = useSelector((store) => store.fetchStatus);
  const dispatch = useDispatch();

  useEffect(() => {
    if (fetchStatus.fetchDone) return;
    const controller = new AbortController();

    async function fetchItems() {
      dispatch(fetchStatusActions.markFetchingStarted()); // setting currently fetching status true
      try {
        const response = await fetch("http://localhost:8080/items", {
          signal: controller.signal, // connect the signal to the fetch
        });

        if (!response.ok) throw new Error("Network response was not ok");

        const data = await response.json();
        dispatch(fetchStatusActions.markFetchingFinished()); // setting currently fetching status false
        dispatch(fetchStatusActions.markFetchDone()); //setting fetchDone process true
        dispatch(itemsActions.addInitialItems(data.items)); // fetch items has been to itemsSlice
      } catch (err) {
        if (err.name === "AbortError") {
          // console.log('Fetch aborted');
          return;
        } else {
          throw new Error(
            err.message || "Unknown error occurred while loading users"
          );
        }
      }
    }

    fetchItems();

    // Cleanup function — runs when the component unmounts or dependencies change
    return () => {
      controller.abort(); // abort the fetch request
    };
  }, [fetchStatus, dispatch]);

  return <></>;
};
export default FetchItems; // this is headless component
