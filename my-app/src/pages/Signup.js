import React, { useState } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Form,
  Button,
} from "react-bootstrap";

import {
  User,
  Mail,
  Phone,
  Lock,
  UserPlus,
} from "lucide-react";

import { Link } from "react-router-dom";
import pharmacyImage from "../image/pharmacy.jpg";

function Signup() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log(formData);

    // Later:
    // axios.post("/api/auth/register", formData)
  };

  return (
    <>
      {/* Hero */}
      <section
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,.45),rgba(0,0,0,.45)),url(${pharmacyImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          minHeight: "260px",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          color: "#fff",
        }}
      >
        <div className="text-center">
          <h1 className="fw-bold display-4">
            Create Account
          </h1>

          <p className="fs-5">
            Join AL Amal Pharmacy today
          </p>
        </div>
      </section>

      <Container className="py-5">

        <Row className="justify-content-center">

          <Col lg={6} md={8}>

            <Card className="border-0 shadow rounded-4">

              <Card.Body className="p-5">

                <h2 className="text-center fw-bold mb-4">
                  Sign Up
                </h2>

                <Form onSubmit={handleSubmit}>

                  <Form.Group className="mb-3">
                    <Form.Label>
                      <User size={18} className="me-2" />
                      Full Name
                    </Form.Label>

                    <Form.Control
                      type="text"
                      name="fullName"
                      placeholder="Enter your full name"
                      value={formData.fullName}
                      onChange={handleChange}
                    />
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label>
                      <Mail size={18} className="me-2" />
                      Email
                    </Form.Label>

                    <Form.Control
                      type="email"
                      name="email"
                      placeholder="Enter your email"
                      value={formData.email}
                      onChange={handleChange}
                    />
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label>
                      <Phone size={18} className="me-2" />
                      Phone Number
                    </Form.Label>

                    <Form.Control
                      type="text"
                      name="phone"
                      placeholder="Enter your phone number"
                      value={formData.phone}
                      onChange={handleChange}
                    />
                  </Form.Group>

                  <Form.Group className="mb-3">
                    <Form.Label>
                      <Lock size={18} className="me-2" />
                      Password
                    </Form.Label>

                    <Form.Control
                      type="password"
                      name="password"
                      placeholder="Create a password"
                      value={formData.password}
                      onChange={handleChange}
                    />
                  </Form.Group>

                  <Form.Group className="mb-4">
                    <Form.Label>
                      <Lock size={18} className="me-2" />
                      Confirm Password
                    </Form.Label>

                    <Form.Control
                      type="password"
                      name="confirmPassword"
                      placeholder="Confirm your password"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                    />
                  </Form.Group>

                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    className="w-100 rounded-pill"
                  >
                    <UserPlus size={18} className="me-2" />
                    Create Account
                  </Button>

                </Form>

                <div className="text-center mt-4">

                  <span>
                    Already have an account?
                  </span>

                  <Link
                    to="/login"
                    className="ms-2 fw-bold text-decoration-none"
                  >
                    Login
                  </Link>

                </div>

              </Card.Body>

            </Card>

          </Col>

        </Row>

      </Container>
    </>
  );
}

export default Signup;