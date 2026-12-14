import { useState } from "react";
import Job from "./Job";

const baseEndpoint = "https://strive-benchmark.herokuapp.com/api/jobs?search=";

const MainSearch = () => {
  const [query, setQuery] = useState("");
  const [jobs, setJobs] = useState([]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(baseEndpoint + query + "&limit=20");
      if (response.ok) {
        const { data } = await response.json();
        setJobs(data);
      } else {
        alert("Errore nel recupero dei dati");
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="container">
      <div className="row">
        <div className="col-10 mx-auto my-3">
          <h1 className="display-4">Cerca un lavoro da remoto</h1>
        </div>
        <div className="col-10 mx-auto">
          <form onSubmit={handleSubmit}>
            <input
              type="search"
              className="form-control"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Scrivi e premi Invio"
            />
          </form>
        </div>
        <div className="col-10 mx-auto mb-5">
          {jobs.map((job) => (
            <Job key={job._id} data={job} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default MainSearch;