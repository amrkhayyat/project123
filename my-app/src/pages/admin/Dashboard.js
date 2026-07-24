import React from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Button,
  Table,
} from "react-bootstrap";

import {
  Package,
  ShoppingCart,
  Users,
  DollarSign,
  PlusCircle,
  ClipboardList,
} from "lucide-react";

function Dashboard() {
  return (
    <Container className="py-5">

      {/* Header */}
      <div className="mb-5">
        <h1 className="fw-bold">Admin Dashboard</h1>
        <p className="text-muted">
          Welcome back, Administrator
        </p>
      </div>

      {/* Statistics */}
      <Row className="g-4 mb-5">

        <Col md={3}>
          <Card className="shadow border-0 rounded-4 text-center h-100">
            <Card.Body>
              <Package size={40} className="text-primary mb-3" />
              <h2>120</h2>
              <p className="text-muted mb-0">Products</p>
            </Card.Body>
          </Card>
        </Col>

        <Col md={3}>
          <Card className="shadow border-0 rounded-4 text-center h-100">
            <Card.Body>
              <ShoppingCart size={40} className="text-success mb-3" />
              <h2>34</h2>
              <p className="text-muted mb-0">Orders</p>
            </Card.Body>
          </Card>
        </Col>

        <Col md={3}>
          <Card className="shadow border-0 rounded-4 text-center h-100">
            <Card.Body>
              <Users size={40} className="text-warning mb-3" />
              <h2>58</h2>
              <p className="text-muted mb-0">Users</p>
            </Card.Body>
          </Card>
        </Col>

        <Col md={3}>
          <Card className="shadow border-0 rounded-4 text-center h-100">
            <Card.Body>
              <DollarSign size={40} className="text-danger mb-3" />
              <h2>$4,850</h2>
              <p className="text-muted mb-0">Revenue</p>
            </Card.Body>
          </Card>
        </Col>

      </Row>

      {/* Quick Actions */}
      <Card className="shadow border-0 rounded-4 mb-5">
        <Card.Body>

          <h4 className="fw-bold mb-4">
            Quick Actions
          </h4>

          <div className="d-flex flex-wrap gap-3">

            <Button variant="primary">
              <PlusCircle size={18} className="me-2" />
              Add Product
            </Button>

            <Button variant="outline-primary">
              <Package size={18} className="me-2" />
              Manage Products
            </Button>

            <Button variant="outline-success">
              <ShoppingCart size={18} className="me-2" />
              View Orders
            </Button>

            <Button variant="outline-dark">
              <Users size={18} className="me-2" />
              Manage Users
            </Button>

          </div>

        </Card.Body>
      </Card>

      {/* Recent Orders */}
      <Card className="shadow border-0 rounded-4">

        <Card.Body>

          <h4 className="fw-bold mb-4">
            <ClipboardList className="me-2" />
            Recent Orders
          </h4>

          <Table hover responsive>

            <thead>

              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Total</th>
                <th>Status</th>
              </tr>

            </thead>

            <tbody>

              <tr>
                <td>#1025</td>
                <td>John Smith</td>
                <td>$25</td>
                <td>
                  <span className="badge bg-warning text-dark">
                    Pending
                  </span>
                </td>
              </tr>

              <tr>
                <td>#1024</td>
                <td>Sarah Ahmed</td>
                <td>$60</td>
                <td>
                  <span className="badge bg-success">
                    Delivered
                  </span>
                </td>
              </tr>

              <tr>
                <td>#1023</td>
                <td>Ali Hasan</td>
                <td>$18</td>
                <td>
                  <span className="badge bg-primary">
                    Processing
                  </span>
                </td>
              </tr>

            </tbody>

          </Table>

        </Card.Body>

      </Card>

    </Container>
  );
}

export default Dashboard;