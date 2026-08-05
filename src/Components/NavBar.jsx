import React, { useState, useEffect, useRef } from "react";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import { Link } from "react-router-dom";
import Offcanvas from "react-bootstrap/Offcanvas";

function NavBar() {
  const expand = "md";

  const [show, setShow] = useState(false);
  const [showNavbar, setShowNavbar] = useState(true);

  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY <= 50) {
        setShowNavbar(true);
      } else if (window.scrollY > lastScrollY.current) {
        // Scrolling Down
        setShowNavbar(false);
      } else {
        // Scrolling Up
        setShowNavbar(true);
      }

      lastScrollY.current = window.scrollY;
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleClose = () => {
    setShow(false);
    window.scrollTo({ top: 10, behavior: "smooth" });
  };

  const handleShow = () => setShow(true);

  return (
    <Navbar
      expand={expand}
      fixed="top"
      className={`container-fluid shadow-lg bg-blue-950 transition-all duration-300 ${
        showNavbar ? "translate-y-0" : "-translate-y-full"
      }`}
      style={{
        transition: "transform 0.3s ease-in-out",
        transform: showNavbar ? "translateY(0)" : "translateY(-100%)",
      }}
    >
      <Container fluid>
        <Navbar.Brand className="fw-bold text-white">I Portfolio</Navbar.Brand>

        <Navbar.Toggle
          className="bg-white"
          aria-controls={`offcanvasNavbar-expand-${expand}`}
          onClick={handleShow}
        />

        <Navbar.Offcanvas
          show={show}
          onHide={handleClose}
          className="bg-white"
          id={`offcanvasNavbar-expand-${expand}`}
          aria-labelledby={`offcanvasNavbarLabel-expand-${expand}`}
          placement="start"
          style={{ width: "60%" }}
        >
          <Offcanvas.Header closeButton className="bg-blue-950 btn-close-white">
            <Offcanvas.Title
              id={`offcanvasNavbarLabel-expand-${expand}`}
              className="fw-bold text-light"
            >
              Menu
            </Offcanvas.Title>
          </Offcanvas.Header>

          <Offcanvas.Body className="bg-blue-950">
            <Nav className="ms-auto my-2 my-lg-0 justify-content-end pe-3">
              <Nav.Link
                as={Link}
                to="/"
                className="fw-semibold text-white"
                onClick={handleClose}
              >
                Home
              </Nav.Link>

              <Nav.Link
                as={Link}
                to="/about"
                className="fw-semibold text-white"
                onClick={handleClose}
              >
                About
              </Nav.Link>

              <Nav.Link
                as={Link}
                to="/resume"
                className="fw-semibold text-white"
                onClick={handleClose}
              >
                Resume
              </Nav.Link>

              <Nav.Link
                as={Link}
                to="/project"
                className="fw-semibold text-white"
                onClick={handleClose}
              >
                Projects
              </Nav.Link>

              <Nav.Link
                as={Link}
                to="/contact"
                className="fw-semibold text-white"
                onClick={handleClose}
              >
                Contact
              </Nav.Link>
            </Nav>
          </Offcanvas.Body>
        </Navbar.Offcanvas>
      </Container>
    </Navbar>
  );
}

export default NavBar;
