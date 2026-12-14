import { Container, Row, Col } from "react-bootstrap";
import { useSelector } from "react-redux";
import Job from "./Job";

const Favourites = () => {
  const favourites = useSelector((state) => state.favourites.list);

  return (
    <Container>
      <Row>
        <Col xs={10} className="mx-auto my-3">
          <h1 className="display-4">I tuoi preferiti</h1>
        </Col>
        <Col xs={10} className="mx-auto">
          {favourites.length === 0 ? (
            <p>Nessun preferito ancora. Clicca sulla ⭐ di un'offerta!</p>
          ) : (
            favourites.map((job) => <Job key={job._id} data={job} />)
          )}
        </Col>
      </Row>
    </Container>
  );
};

export default Favourites;