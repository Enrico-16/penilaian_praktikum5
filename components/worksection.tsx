"use client";
import { Container, Row, Col, Card, Button } from "react-bootstrap";

export default function WorkSection() {
  return (
    <Container>
      <Row className="mb-4 text-center text-white">
        <Col>
          <h2 className="fw-bold">What We Work</h2>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
        </Col>
      </Row>

      <Row>
        {[
          "/images/image-44.jpg",
          "/images/image-45.jpg",
          "/images/image-46.jpg",
        ].map((img, index) => (
          <Col md={4} className="mb-4" key={index}>
            <Card className="shadow h-100">
              <Card.Img src={img} alt="Work Image" />

              <Card.Body>
                <Card.Title className="fw-semibold">
                  Rice with wild boar liver and melted cheese
                </Card.Title>
                <Card.Text>
                  Lorem ipsum dolor sit amet consectetur adipisicing elit.
                </Card.Text>
                <Button variant="primary">Read More</Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}
