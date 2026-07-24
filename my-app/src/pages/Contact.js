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
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
} from "lucide-react";

import pharmacyImage from "../image/pharmacy.jpg";

function Contact() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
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

    // لاحقاً
    // axios.post("/api/contact", formData)
  };

  return (
    <>
      {/* Hero */}
      <section
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,.45),rgba(0,0,0,.45)),url(${pharmacyImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          minHeight: "320px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#fff",
        }}
      >
        <div className="text-center">
          <h1 className="fw-bold display-3">
            Contact Us
          </h1>

          <p className="fs-4">
            We're here to help you anytime.
          </p>
        </div>
      </section>

      <Container className="py-5">

        <Row className="g-4">

          {/* Contact Info */}

          <Col lg={4}>

            <Card className="shadow border-0 rounded-4 h-100">

              <Card.Body className="p-4">

                <h3 className="fw-bold mb-4">
                  Get In Touch
                </h3>

                <div className="d-flex mb-4">
                  <MapPin className="text-primary me-3" />
                  <div>
                    <h6>Address</h6>
                    <p className="text-muted">
                      Nablus, Palestine
                    </p>
                  </div>
                </div>

                <div className="d-flex mb-4">
                  <Phone className="text-primary me-3" />
                  <div>
                    <h6>Phone</h6>
                    <p className="text-muted">
                      +970 59 123 4567
                    </p>
                  </div>
                </div>

                <div className="d-flex mb-4">
                  <Mail className="text-primary me-3" />
                  <div>
                    <h6>Email</h6>
                    <p className="text-muted">
                      info@alamal.com
                    </p>
                  </div>
                </div>

                <div className="d-flex">
                  <Clock className="text-primary me-3" />
                  <div>
                    <h6>Working Hours</h6>
                    <p className="text-muted">
                      Sat - Thu
                      <br />
                      8:00 AM - 10:00 PM
                    </p>
                  </div>
                </div>

              </Card.Body>

            </Card>

          </Col>

          {/* Form */}

          <Col lg={8}>

            <Card className="shadow border-0 rounded-4">

              <Card.Body className="p-4">

                <h3 className="fw-bold mb-4">
                  Send Us A Message
                </h3>

                <Form onSubmit={handleSubmit}>

                  <Row>

                    <Col md={6} className="mb-3">
                      <Form.Control
                        placeholder="Full Name"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                      />
                    </Col>

                    <Col md={6} className="mb-3">
                      <Form.Control
                        type="email"
                        placeholder="Email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                      />
                    </Col>

                  </Row>

                  <Row>

                    <Col md={6} className="mb-3">
                      <Form.Control
                        placeholder="Phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                      />
                    </Col>

                    <Col md={6} className="mb-3">
                      <Form.Control
                        placeholder="Subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                      />
                    </Col>

                  </Row>

                  <Form.Control
                    as="textarea"
                    rows={6}
                    placeholder="Write your message..."
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    className="mb-4"
                  />

                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    className="w-100 rounded-pill"
                  >
                    <Send size={18} className="me-2" />
                    Send Message
                  </Button>

                </Form>

              </Card.Body>

            </Card>

          </Col>

        </Row>

      </Container>
    </>
  );
}

export default Contact;