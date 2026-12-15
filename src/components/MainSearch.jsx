import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchJobs, clearJobs } from "../redux/jobsSlice";
import Job from "./Job";
import Status from "./Status";

const MainSearch = () => {
  const [query, setQuery] = useState(""); // testo dell'input locale

  const dispatch = useDispatch();
  const { items, isLoading, error } = useSelector((state) => state.jobs);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim() === "") return;
    dispatch(fetchJobs(query)); //parte il thunk
  };

  const handleClear = () => {
    setQuery("");
    dispatch(clearJobs());
  };

  return (
    <div className="container">
      <div className="row">
        <div className="col-10 mx-auto my-3">
          <h1 className="display-4">Cerca un lavoro da remoto</h1>
        </div>
        <div className="col-10 mx-auto">
          <form onSubmit={handleSubmit} className="d-flex gap-2">
            <input
              type="text"
              className="form-control"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Scrivi e premi Invio"
            />
            <button
              type="button"
              className="btn btn-outline-secondary"
              onClick={handleClear}
            >
              <i className="bi bi-x-lg"></i>
            </button>
          </form>
        </div>
        <div className="col-10 mx-auto mb-5">
          <Status isLoading={isLoading} error={error} />
          {!isLoading && 
            items.map((job) => <Job key={job._id} data={job} />)}
        </div>
      </div>
    </div>
  );
};

export default MainSearch;
