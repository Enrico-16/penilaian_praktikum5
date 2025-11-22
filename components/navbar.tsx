"use client";

import Link from "next/link";
import { Container, Form, Button, Nav, Navbar, NavDropdown } from "react-bootstrap";

export default function navbar() {
    return (
        <Navbar expand="lg" bg="light" className="shadow-sm py-3">
            <Container>
                <Navbar.Brand as={Link} href="/" className="fw-bold fs-4">
                    MyWebsite
                </Navbar.Brand>

                <Navbar.Toggle aria-controls="navbarNav" />
                
                <Navbar.Collapse id="navbarNav">
                    <Nav className="me-auto">
                        <Nav.Link as={Link} href="/">Home</Nav.Link>
                        <Nav.Link as={Link} href="/about">About</Nav.Link>

                        <NavDropdown title="More" id="nav-dropdown">
                            <NavDropdown.Item as={Link} href="/services">Services</NavDropdown.Item>
                            <NavDropdown.Item as={Link} href="/contact">Contact</NavDropdown.Item>
                            <NavDropdown.Divider />
                            <NavDropdown.Item href="#">Something else</NavDropdown.Item>
                        </NavDropdown>
                    </Nav>

                    <Form className="d-flex">
                        <Form.Control
                            type="search"
                            placeholder="Search..."
                            className="me-2"
                        />
                        <Button variant="primary">Search</Button>
                    </Form>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
}
