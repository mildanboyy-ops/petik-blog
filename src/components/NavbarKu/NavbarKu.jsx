import "./NavbarKu.css";
import { NavLink, Link } from "react-router-dom";
import { Container, Nav, Navbar } from "react-bootstrap";
const NavbarKu = () => {
  return (
    <div>
      <Navbar className="bg-primary" text="white">
        <Container>
          <Navbar.Brand href="#home">
            <Link to={"/"}>Petik Blog</Link>
          </Navbar.Brand>
          <Nav className="mr-auto">
            <Nav.Link>
              <NavLink to={"/"}>Home</NavLink>
            </Nav.Link>
            <Nav.Link>
              <NavLink to={"/news"}>News</NavLink>
            </Nav.Link>
            <Nav.Link>
              <NavLink to={"/posts"}>Posts</NavLink>
            </Nav.Link>
            <Nav.Link>
              <NavLink to={"/about"}>About</NavLink>
            </Nav.Link>
          </Nav>
        </Container>
      </Navbar>
    </div>
  );
};

export default NavbarKu;