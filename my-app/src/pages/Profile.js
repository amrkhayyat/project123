import React from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Button,
  ListGroup,
} from "react-bootstrap";

import {
  User,
  Mail,
  Phone,
  MapPin,
  ShoppingBag,
  Edit,
} from "lucide-react";

function Profile() {
  return (
    <>
      {/* Hero */}
      <section
        style={{
          background: "linear-gradient(135deg,#0d6efd,#4dabf7)",
          minHeight: "220px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#fff",
        }}
      >
        <div className="text-center">
          <User size={60} />
          <h1 className="fw-bold mt-3">My Profile</h1>
          <p>Manage your personal information</p>
        </div>
      </section>

      <Container className="py-5">

        <Row className="g-4">

          {/* User Card */}

          <Col lg={4}>

            <Card className="border-0 shadow rounded-4 text-center">

              <Card.Body>

                <img
                  src="https://i.pravatar.cc/200"
                  alt="Profile"
                  className="rounded-circle mb-3"
                  width="120"
                  height="120"
                />

                <h3 className="fw-bold">
                  Amr Khayyat
                </h3>

                <p className="text-muted">
                  Customer
                </p>

                <Button
                  variant="outline-primary"
                  className="rounded-pill"
                >
                  <Edit size={18} className="me-2" />
                  Edit Profile
                </Button>

              </Card.Body>

            </Card>

          </Col>

          {/* Personal Information */}

          <Col lg={8}>

            <Card className="border-0 shadow rounded-4 mb-4">

              <Card.Body>

                <h3 className="fw-bold mb-4">
                  Personal Information
                </h3>

                <ListGroup variant="flush">

                  <ListGroup.Item>
                    <Mail className="text-primary me-2" />
                    amr@example.com
                  </ListGroup.Item>

                  <ListGroup.Item>
                    <Phone className="text-primary me-2" />
                    +970 59 123 4567
                  </ListGroup.Item>

                  <ListGroup.Item>
                    <MapPin className="text-primary me-2" />
                    Nablus, Palestine
                  </ListGroup.Item>

                </ListGroup>

              </Card.Body>

            </Card>

            {/* Orders */}

            <Card className="border-0 shadow rounded-4">

              <Card.Body>

                <h3 className="fw-bold mb-4">
                  Recent Orders
                </h3>

                <table className="table">

                  <thead>

                    <tr>
                      <th>Order</th>
                      <th>Date</th>
                      <th>Status</th>
                      <th>Total</th>
                    </tr>

                  </thead>

                  <tbody>

                    <tr>
                      <td>#1025</td>
                      <td>12 Jul 2026</td>
                      <td>
                        <span className="badge bg-success">
                          Delivered
                        </span>
                      </td>
                      <td>$45</td>
                    </tr>

                    <tr>
                      <td>#1022</td>
                      <td>08 Jul 2026</td>
                      <td>
                        <span className="badge bg-warning text-dark">
                          Processing
                        </span>
                      </td>
                      <td>$28</td>
                    </tr>

                    <tr>
                      <td>#1019</td>
                      <td>02 Jul 2026</td>
                      <td>
                        <span className="badge bg-danger">
                          Cancelled
                        </span>
                      </td>
                      <td>$17</td>
                    </tr>

                  </tbody>

                </table>

                <Button className="rounded-pill">
                  <ShoppingBag size={18} className="me-2" />
                  View All Orders
                </Button>

              </Card.Body>

            </Card>

          </Col>

        </Row>

      </Container>
    </>
  );
}

export default Profile;