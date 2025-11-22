"use client";
import React from "react";
import Image from "next/image";

import HeroSection from "../components/herosection";
import WorkSection from "../components/worksection";
import ServiceSection from "../components/servicesection";
import ContactSection from "../components/contactsection";

import { Container, Row, Col, Button } from "react-bootstrap";

export default function Home() {
  return (
    <>
      <HeroSection />

      {/* About Section */}
      <Container className="my-5">
        <Row className="my-4">
          <Col md={6} className="align-self-center mb-3">
            <h2>About Us</h2>
            <h6>What We Do?</h6>
            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. 
              Natus assumenda, necessitatibus veniam vitae deleniti.
            </p>
            <Button variant="info">Learn More</Button>
          </Col>

          <Col md={6}>
            <Image
              src="/images/about.jpg"
              alt="About Us"
              width={500}
              height={400}
              className="rounded shadow"
            />
          </Col>
        </Row>
      </Container>

      {/* Work Section (dark theme) */}
      <section className="bg-dark py-5">
        <Container>
          <WorkSection />
        </Container>
      </section>

      <ServiceSection />

      <section id="contact">
        <ContactSection />
      </section>
    </>
  );
}
