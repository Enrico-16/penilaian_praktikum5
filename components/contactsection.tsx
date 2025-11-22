"use client";

import { Container, Row, Col, Form, Button, Card } from "react-bootstrap";

export default function ContactSection() {
    return (
        <Container className="my-5 py-5">
            <Row className="justify-content-center">
                <Col md={10}>
                    <Card className="p-4 shadow-sm">
                        <h2 className="text-center fw-bold">Contact Us</h2>
                        <p className="text-center">
                            Feel free to reach out to us through the form below.
                        </p>

                        <Form className="mt-3">
                            <Form.Group className="mb-3" controlId="formName">
                                <Form.Label>Your Name</Form.Label>
                                <Form.Control type="text" placeholder="Enter your name" required />
                            </Form.Group>

                            <Form.Group className="mb-3" controlId="formEmail">
                                <Form.Label>Email Address</Form.Label>
                                <Form.Control type="email" placeholder="Enter your email" required />
                            </Form.Group>

                            <Form.Group className="mb-3" controlId="formMessage">
                                <Form.Label>Message</Form.Label>
                                <Form.Control as="textarea" rows={8} placeholder="Write your message here..." required />
                            </Form.Group>

                            <Button variant="primary" type="submit" className="w-100 py-2">
                                Send Message
                            </Button>
                        </Form>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
}
