"use client";

import Carousel from "react-bootstrap/Carousel";

export default function HeroSection() {
    const slides = [
        {
            title: "First Slide Label",
            subtitle: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
            imageUrl: "/images/banner_01.JPG",
        },
        {
            title: "Second Slide Label",
            subtitle: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
            imageUrl: "/images/banner_02.JPG",
        },
        {
            title: "Third Slide Label",
            subtitle: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
            imageUrl: "/images/banner_03.jpg",
        },
    ];

    return (
        <Carousel fade interval={4000}>
            {slides.map((slide, idx) => (
                <Carousel.Item key={idx}>
                    <div
                        style={{
                            backgroundImage: `url(${slide.imageUrl})`,
                            height: "70vh",
                            backgroundSize: "cover",
                            backgroundPosition: "center",
                        }}
                    />

                    <Carousel.Caption style={{ backgroundColor: "rgba(0,0,0,0.45)", borderRadius: 10 }}>
                        <h1 className="fw-bold">{slide.title}</h1>
                        <p>{slide.subtitle}</p>
                    </Carousel.Caption>
                </Carousel.Item>
            ))}
        </Carousel>
    );
}
