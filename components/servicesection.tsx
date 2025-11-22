"use client";

import { Container, Row, Col, Image } from "react-bootstrap";

export default function ServiceSection() {
    const services = [
        { img: "images/about-icon1.png", title: "Service 1", desc: "Description of Service 1." },
        { img: "images/about-icon2.png", title: "Service 2", desc: "Description of Service 2." },
        { img: "images/about-icon3.png", title: "Service 3", desc: "Description of Service 3." },
    ];

    return (
        <Container className="my-5 py-5">
            <Row className="text-center">
                {services.map((s, idx) => (
                    <Col md={4} key={idx} className="mb-4">
                        <Image src={s.img} alt={s.title} fluid width={120} className="mb-2" />
                        <h4 className="fw-bold">{s.title}</h4>
                        <p>{s.desc}</p>
                    </Col>
                ))}
            </Row>
        </Container>
    );
}
