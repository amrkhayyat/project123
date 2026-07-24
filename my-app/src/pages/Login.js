import React, { useState } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Form,
  Button,
} from "react-bootstrap";
import { Mail, Lock, LogIn } from "lucide-react";
import { Link } from "react-router-dom";
import pharmacyImage from "../image/pharmacy.jpg";

function Login() {
  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setLoginData({
      ...loginData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log(loginData);

    // Later
    // axios.post("/api/auth/login", loginData)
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
          <h1 className="fw-bold display-4">Welcome Back</h1>
          <p className="fs-5">
            Sign in to your account
          </p>
        </div>
      </section>

      <Container className="py-5">

        <Row className="justify-content-center">

          <Col lg={5} md={7}>

            <Card className="border-0 shadow rounded-4">

              <Card.Body className="p-5">

                <h2 className="text-center fw-bold mb-4">
                  Login
                </h2>

                <Form onSubmit={handleSubmit}>

                  <Form.Group className="mb-3">

                    <Form.Label>
                      <Mail size={18} className="me-2" />
                      Email
                    </Form.Label>

                    <Form.Control
                      type="email"
                      placeholder="Enter your email"
                      name="email"
                      value={loginData.email}
                      onChange={handleChange}
                    />

                  </Form.Group>

                  <Form.Group className="mb-4">

                    <Form.Label>
                      <Lock size={18} className="me-2" />
                      Password
                    </Form.Label>

                    <Form.Control
                      type="password"
                      placeholder="Enter your password"
                      name="password"
                      value={loginData.password}
                      onChange={handleChange}
                    />

                  </Form.Group>

                  <div className="d-flex justify-content-between mb-4">

                    <Form.Check
                      type="checkbox"
                      label="Remember Me"
                    />

                    <Link
                      to="/forgot-password"
                      className="text-decoration-none"
                    >
                      Forgot Password?
                    </Link>

                  </div>

                  <Button
                    type="submit"
                    variant="primary"
                    className="w-100 rounded-pill"
                    size="lg"
                  >
                    <LogIn size={18} className="me-2" />
                    Login
                  </Button>

                </Form>

                <div className="text-center mt-4">

                  <span>
                    Don't have an account?
                  </span>

                  <Link
                    to="/signup"
                    className="ms-2 text-decoration-none fw-bold"
                  >
                    Sign Up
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

export default Login;