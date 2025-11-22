"use client";

import { Container, Row, Col, Form, Button, InputGroup } from "react-bootstrap";
import 'bootstrap-icons/font/bootstrap-icons.css';
import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-light pt-5 pb-3 mt-5 border-top">
            <Container>
                <Row>
                    <Col md={3}>
                        <h4>Our Products</h4>
                        <ul className="list-unstyled">
                            <li><Link href="#">Account</Link></li>
                            <li><Link href="#">Bundle</Link></li>
                            <li><Link href="#">Blog</Link></li>
                            <li><Link href="#">Contact</Link></li>
                            <li><Link href="#">Circular</Link></li>
                        </ul>
                    </Col>

                    <Col md={3}>
                        <h4>Quick Links</h4>
                        <ul className="list-unstyled">
                            <li><Link href="/">Home</Link></li>
                            <li><Link href="/about">About Us</Link></li>
                            <li><Link href="/services">Service</Link></li>
                            <li><Link href="#">Work</Link></li>
                            <li><Link href="#">Products</Link></li>
                        </ul>
                    </Col>

                    <Col md={3}>
                        <h4>Terms</h4>
                        <ul className="list-unstyled">
                            <li><Link href="#">Refund Policy</Link></li>
                            <li><Link href="#">Privacy Policy</Link></li>
                            <li><Link href="#">License</Link></li>
                        </ul>
                    </Col>

                    <Col md={3}>
                        <h4>Search</h4>
                        <InputGroup className="mb-3">
                            <Form.Control placeholder="Search..." />
                            <Button variant="primary">Go</Button>
                        </InputGroup>

                        <h4>Follow Us</h4>
                        <div className="d-flex gap-3">
                            {["facebook", "twitter", "instagram", "youtube", "pinterest"].map(icon => (
                                <Link key={icon} href="#">
                                    <i className={`bi bi-${icon} fs-4`} />
                                </Link>
                            ))}
                        </div>
                    </Col>
                </Row>

                <hr />

                <p className="text-center mt-3 mb-0">
                    © {new Date().getFullYear()} Mika Valentino — All rights reserved.
                </p>
            </Container>
        </footer>
    );
}
