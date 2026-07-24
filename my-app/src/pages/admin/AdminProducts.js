import React, { useState } from "react";
import {
  Container,
  Card,
  Table,
  Button,
  Form,
  InputGroup,
} from "react-bootstrap";

import {
  Search,
  Plus,
  Pencil,
  Trash2,
} from "lucide-react";

function AdminProducts() {
  const [search, setSearch] = useState("");

  const products = [
    {
      id: 1,
      name: "Paracetamol",
      category: "Medicines",
      price: 12,
      stock: 150,
    },
    {
      id: 2,
      name: "Vitamin C",
      category: "Supplements",
      price: 20,
      stock: 80,
    },
    {
      id: 3,
      name: "Whitening Cream",
      category: "Skin Care",
      price: 25,
      stock: 40,
    },
    {
      id: 4,
      name: "Omega 3",
      category: "Supplements",
      price: 35,
      stock: 60,
    },
  ];

  return (
    <Container className="py-5">

      {/* Header */}

      <div className="d-flex justify-content-between align-items-center mb-4">

        <div>
          <h2 className="fw-bold">
            Products Management
          </h2>

          <p className="text-muted mb-0">
            Manage all pharmacy products
          </p>
        </div>

        <Button variant="primary">
          <Plus size={18} className="me-2" />
          Add Product
        </Button>

      </div>

      {/* Search */}

      <Card className="shadow-sm border-0 rounded-4 mb-4">

        <Card.Body>

          <InputGroup>

            <InputGroup.Text>
              <Search size={18} />
            </InputGroup.Text>

            <Form.Control
              placeholder="Search product..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
            />

          </InputGroup>

        </Card.Body>

      </Card>

      {/* Products Table */}

      <Card className="shadow border-0 rounded-4">

        <Card.Body>

          <Table hover responsive>

            <thead>

              <tr>
                <th>ID</th>
                <th>Product</th>
                <th>Category</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Actions</th>
              </tr>

            </thead>

            <tbody>

              {products.map((product) => (

                <tr key={product.id}>

                  <td>{product.id}</td>

                  <td>{product.name}</td>

                  <td>{product.category}</td>

                  <td>${product.price}</td>

                  <td>{product.stock}</td>

                  <td>

                    <Button
                      variant="outline-primary"
                      size="sm"
                      className="me-2"
                    >
                      <Pencil size={16} />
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

export default AdminProducts;