import { useEffect, useState } from "react";
import { useParams } from "react-router";
import Job from "./Job";

const CompanySearchResults = () => {
  const [jobs, setJobs] = useState([]);
  const { company } = useParams(); // prende "KMTX" da /company/KMTX

  useEffect(() => {
    const getJobs = async () => {
      try {
        const response = await fetch(
          "https://strive-benchmark.herokuapp.com/api/jobs?company=" + company
        );
        if (response.ok) {
          const { data } = await response.json();
          setJobs(data);
        }
      } catch (error) {
        console.log(error);
      }
    };
    getJobs();
  }, [company]);

  return (
    <div className="container">
      <div className="row">
        <div className="col-10 mx-auto my-3">
          <h1 className="display-4">Offerte di {company}</h1>
          {jobs.map((job) => (
            <Job key={job._id} data={job} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default CompanySearchResults;