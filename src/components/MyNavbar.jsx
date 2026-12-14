import { Navbar, Nav, Container } from "react-bootstrap";
import { Link } from "react-router";
import { useSelector } from "react-redux";

const MyNavbar = () => {
  const count = useSelector((state) => state.favourites.list.length);

  return (
    <Navbar bg="dark" data-bs-theme="dark">
      <Container>
        <Navbar.Brand as={Link} to="/">Remote Jobs</Navbar.Brand>
        <Nav className="ms-auto">
          <Nav.Link as={Link} to="/">Cerca</Nav.Link>
          <Nav.Link as={Link} to="/favourites">Preferiti ({count})</Nav.Link>
        </Nav>
      </Container>
    </Navbar>
  );
}

export default MyNavbar;