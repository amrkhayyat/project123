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
  UserCog,
  Trash2,
} from "lucide-react";

function AdminUsers() {
  const [search, setSearch] = useState("");

  const users = [
    {
      id: 1,
      name: "John Smith",
      email: "john@gmail.com",
      role: "User",
      status: "Active",
    },
    {
      id: 2,
      name: "Sarah Ahmed",
      email: "sarah@gmail.com",
      role: "Admin",
      status: "Active",
    },
    {
      id: 3,
      name: "Ali Hasan",
      email: "ali@gmail.com",
      role: "User",
      status: "Blocked",
    },
    {
      id: 4,
      name: "Omar Khaled",
      email: "omar@gmail.com",
      role: "User",
      status: "Active",
    },
  ];

  const statusBadge = (status) => {
    if (status === "Active") {
      return <Badge bg="success">Active</Badge>;
    }

    return <Badge bg="danger">Blocked</Badge>;
  };

  return (
    <Container className="py-5">

      <div className="d-flex justify-content-between align-items-center mb-4">

        <div>
          <h2 className="fw-bold">
            Users Management
          </h2>

          <p className="text-muted mb-0">
            Manage users and administrators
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
              placeholder="Search users..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

          </InputGroup>

        </Card.Body>

      </Card>

      {/* Users Table */}

      <Card className="border-0 shadow rounded-4">

        <Card.Body>

          <Table responsive hover>

            <thead>

              <tr>

                <th>ID</th>

                <th>Name</th>

                <th>Email</th>

                <th>Role</th>

                <th>Status</th>

                <th>Actions</th>

              </tr>

            </thead>

            <tbody>

              {users.map((user) => (

                <tr key={user.id}>

                  <td>{user.id}</td>

                  <td>{user.name}</td>

                  <td>{user.email}</td>

                  <td>

                    <Badge
                      bg={
                        user.role === "Admin"
                          ? "primary"
                          : "secondary"
                      }
                    >
                      {user.role}
                    </Badge>

                  </td>

                  <td>

                    {statusBadge(user.status)}

                  </td>

                  <td>

                    <Button
                      variant="outline-primary"
                      size="sm"
                      className="me-2"
                    >
                      <UserCog size={16} />
                    </Button>

                    <Button
                      variant="outline-danger"
                      size="sm"
                    >
                      <Trash2 size={16} />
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

export default AdminUsers;