import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import {
  Form,
  InputGroup,
  Button,
  Row,
  Col,
  Card,
  Container,
} from "react-bootstrap";

import {
  Search,
  Sparkles,
  Droplet,
  HeartPulse,
  Pill,
} from "lucide-react";

import pharmacyImage from "../image/pharmacy.jpg";

const categories = [
  { name: "Skin Care", icon: Sparkles },
  { name: "Supplements", icon: Droplet },
  { name: "Personal Care", icon: HeartPulse },
  { name: "Medicines", icon: Pill },
];

const featuredProducts = [
  { name: "Whitening Cream", price: 25, icon: Sparkles },
  { name: "Vitamin C", price: 20, icon: Droplet },
  { name: "Ibuprofen", price: 15, icon: Pill },
  { name: "Paracetamol", price: 12, icon: Pill },
];

function Home() {
  const [query, setQuery] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(query);
  };

  return (
    <>

      {/* HERO */}

      <section
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,.35),rgba(0,0,0,.35)),url(${pharmacyImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          minHeight: "450px",
          display: "flex",
          alignItems: "center",
          marginBottom: "70px",
        }}
      >
        <Container>

          <div
            className="text-center text-white"
            style={{ maxWidth: "800px", margin: "auto" }}
          >

            <h1
              className="fw-bold"
              style={{ fontSize: "55px" }}
            >
              Welcome to
              <br />
              AL AMAL Pharmacy
            </h1>

            <p
              className="mt-3 mb-4"
              style={{ fontSize: "20px" }}
            >
              Your health is our priority
            </p>

            <Form onSubmit={handleSubmit}>

              <InputGroup
                className="shadow-lg"
                style={{
                  maxWidth: "700px",
                  margin: "auto",
                  borderRadius: "50px",
                  overflow: "hidden",
                }}
              >

                <InputGroup.Text
                  className="bg-white border-0"
                >
                  <Search size={20} />
                </InputGroup.Text>

                <Form.Control
                  placeholder="Search products..."
                  value={query}
                  onChange={(e) =>
                    setQuery(e.target.value)
                  }
                  className="border-0"
                />

                <Button
                  variant="primary"
                  type="submit"
                >
                  Search
                </Button>

              </InputGroup>

            </Form>

          </div>

        </Container>
      </section>

      <Container>

        <h2 className="fw-bold mb-4">
          Product Categories
        </h2>

        <Row className="g-4 mb-5">

          {categories.map(({ name, icon: Icon }) => (

            <Col md={3} sm={6} xs={6} key={name}>

              <Card
                className="border-0 shadow text-center h-100"
                style={{
                  borderRadius: "20px",
                }}
              >

                <Card.Body
                  className="py-5"
                >

                  <Icon
                    size={42}
                    className="text-primary mb-3"
                  />

                  <h5>{name}</h5>

                </Card.Body>

              </Card>

            </Col>

          ))}

        </Row>

        <h2 className="fw-bold mb-4">
          Featured Products
        </h2>

        <Row className="g-4">
                    {featuredProducts.map(({ name, price, icon: Icon }) => (
            <Col md={3} sm={6} xs={6} key={name}>
              <Card
                className="border-0 shadow h-100 text-center"
                style={{ borderRadius: "20px" }}
              >
                <Card.Body className="py-4">
                  <Icon
                    size={45}
                    className="text-primary mb-3"
                  />

                  <Card.Title className="fw-bold">
                    {name}
                  </Card.Title>

                  <Card.Text
                    className="text-primary fw-bold fs-5"
                  >
                    ${price}
                  </Card.Text>

                  <Button
                    variant="outline-primary"
                    className="w-100 rounded-pill"
                  >
                    Add to Cart
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}

        </Row>


        <div
          className="bg-light rounded-4 shadow-sm p-5 text-center mt-5 mb-5"
        >
          <h2 className="fw-bold mb-3">
            Why Choose Al Amal Pharmacy?
          </h2>

          <p className="text-muted mb-0">
            We provide trusted medicines, healthcare products,
            supplements, and personal care items with the highest
            quality and affordable prices. Your health is always
            our priority.
          </p>
        </div>

      </Container>

    </>
  );
}

export default Home;