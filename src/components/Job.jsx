import { data, Link } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import {
  addToFavourites,
  removeFromFavourites,
} from "../redux/favouritesSlice";

const Job = ({ data }) => {
  const dispatch = useDispatch();

  // true se questo job è già nei preferiti
  const isFavourite = useSelector((state) =>
    state.favourites.list.some((job) => job._id === data._id),
  );

  const toggleFavourite = () => {
    if (isFavourite) {
      dispatch(removeFromFavourites(data._id));
    } else {
      dispatch(addToFavourites(data));
    }
  };

  return (
    <div className="row mx-0 mt-3 p-3 border rounded">
      <div className="col-3 d-flex align-items-center">
        <i
          className={`bi ${isFavourite ? "bi-star-fill" : "bi-star"} text-warning me-2`}
          role="button"
          onClick={toggleFavourite}
        ></i>
        <Link to={`/company/${data.company_name}`}>{data.company_name}</Link>
      </div>
      <div className="col-9">
        <a href={data.url} target="_blank" rel="noreferrer">
          {data.title}
        </a>
      </div>
    </div>
  );
};

export default Job;
