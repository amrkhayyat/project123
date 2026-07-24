import { Navbar, Nav, Container, Badge, Button } from "react-bootstrap";
import { ShoppingCart } from "lucide-react";
import { Link } from "react-router-dom";
import logo from "../image/logo.png";

function AppNavbar({ cartCount = 2 }) {
  return (
    <Navbar bg="white" expand="lg" className="shadow-sm py-3">
      <Container>

        {/* Logo */}
        <Navbar.Brand
          as={Link}
          to="/"
          className="d-flex align-items-center gap-2"
        >
          <img
            src={logo}
            alt="AL Amal Pharmacy"
            width="50"
            height="50"
            style={{ objectFit: "contain" }}
          />

          <span className="fw-bold fs-4 text-primary">
            AL Amal Pharmacy
          </span>
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="navbar" />

        <Navbar.Collapse id="navbar">

          {/* Navigation */}
          <Nav className="mx-auto">

            <Nav.Link as={Link} to="/">
              Home
            </Nav.Link>

            <Nav.Link as={Link} to="/products">
              Products
            </Nav.Link>

            <Nav.Link as={Link} to="/contact">
              Contact
            </Nav.Link>

          </Nav>

          {/* Right Side */}
          <div className="d-flex align-items-center gap-3">

            {/* Cart */}
            <Nav.Link
              as={Link}
              to="/cart"
              className="position-relative p-0"
            >
              <ShoppingCart size={26} color="#0d6efd" />

              <Badge
                bg="danger"
                pill
                className="position-absolute top-0 start-100 translate-middle"
              >
                {cartCount}
              </Badge>
            </Nav.Link>

            {/* Login */}
            <Button
              as={Link}
              to="/login"
              variant="outline-primary"
              className="rounded-pill px-4"
            >
              Login
            </Button>

            {/* Sign Up */}
            <Button
              as={Link}
              to="/signup"
              variant="primary"
              className="rounded-pill px-4"
            >
              Sign Up
            </Button>

          </div>

        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default AppNavbar;