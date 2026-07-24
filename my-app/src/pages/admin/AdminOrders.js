import React, { useState } from "react";
import {
  Container,
  Card,
  Table,
  Form,
  InputGroup,
  Button,
  Badge,
} from "react-bootstrap";

import {
  Search,
  Eye,
} from "lucide-react";

function AdminOrders() {
  const [search, setSearch] = useState("");

  const orders = [
    {
      id: 1001,
      customer: "John Smith",
      total: 55,
      status: "Pending",
      date: "2026-07-15",
    },
    {
      id: 1002,
      customer: "Sarah Ahmed",
      total: 120,
      status: "Processing",
      date: "2026-07-15",
    },
    {
      id: 1003,
      customer: "Ali Hasan",
      total: 35,
      status: "Delivered",
      date: "2026-07-14",
    },
    {
      id: 1004,
      customer: "Omar Khaled",
      total: 89,
      status: "Cancelled",
      date: "2026-07-13",
    },
  ];

  const statusBadge = (status) => {
    switch (status) {
      case "Pending":
        return <Badge bg="warning" text="dark">Pending</Badge>;

      case "Processing":
        return <Badge bg="primary">Processing</Badge>;

      case "Delivered":
        return <Badge bg="success">Delivered</Badge>;

      case "Cancelled":
        return <Badge bg="danger">Cancelled</Badge>;

      default:
        return <Badge bg="secondary">{status}</Badge>;
    }
  };

  return (
    <Container className="py-5">

      <div className="d-flex justify-content-between align-items-center mb-4">

        <div>
          <h2 className="fw-bold">
            Orders Management
          </h2>

          <p className="text-muted mb-0">
            View and manage customer orders
          </p>
        </div>

      </div>

      {/* Search */}

      <Card className="border-0 shadow-sm rounded-4 mb-4">

        <Card.Body>

          <InputGroup>

            <InputGroup.Text>
              <Search size={18} />
            </InputGroup.Text>

            <Form.Control
              placeholder="Search by customer or order ID..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

          </InputGroup>

        </Card.Body>

      </Card>

      {/* Orders Table */}

      <Card className="border-0 shadow rounded-4">

        <Card.Body>

          <Table hover responsive>

            <thead>

              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Date</th>
                <th>Total</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>

            </thead>

            <tbody>

              {orders.map((order) => (

                <tr key={order.id}>

                  <td>#{order.id}</td>

                  <td>{order.customer}</td>

                  <td>{order.date}</td>

                  <td>${order.total}</td>

                  <td>
                    {statusBadge(order.status)}
                  </td>

                  <td>

                    <Button
                      variant="outline-primary"
                      size="sm"
                    >
                      <Eye size={16} className="me-1" />
                      View
                    </Button>

                  </td>

                </tr>

              ))}

            </tbody>

          </Table>

        </Card.Body>

      </Card>

    </Container>
  );
}

export default AdminOrders;