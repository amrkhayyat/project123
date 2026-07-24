import React, { useState } from "react";
import {
  Container,
  Card,
  Form,
  Row,
  Col,
  Button,
} from "react-bootstrap";

import {
  Save,
  ArrowLeft,
} from "lucide-react";

import { Link } from "react-router-dom";

function AdminEditProduct() {

  // لاحقًا سيتم جلب البيانات من الـ API حسب id
  const [product, setProduct] = useState({
    name: "Vitamin C",
    category: "Supplements",
    brand: "Nature Made",
    price: 20,
    stock: 100,
    description:
      "Vitamin C 1000mg supports the immune system.",
    status: "Active",
    featured: true,
    image: null,
  });

  const handleChange = (e) => {
    const { name, value, type, checked, files } = e.target;

    setProduct({
      ...product,
      [name]:
        type === "checkbox"
          ? checked
          : type === "file"
          ? files[0]
          : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log(product);

    // PUT /api/products/:id
  };

  return (
    <Container className="py-5">

      <div className="d-flex justify-content-between align-items-center mb-4">

        <div>

          <h2 className="fw-bold">
            Edit Product
          </h2>

          <p className="text-muted">
            Update product information.
          </p>

        </div>

        <Button
          as={Link}
          to="/admin/products"
          variant="outline-secondary"
        >
          <ArrowLeft size={18} className="me-2" />
          Back
        </Button>

      </div>

      <Card className="border-0 shadow rounded-4">

        <Card.Body>

          <Form onSubmit={handleSubmit}>

            <Row>

              <Col md={6}>

                <Form.Group className="mb-3">

                  <Form.Label>
                    Product Name
                  </Form.Label>

                  <Form.Control
                    type="text"
                    name="name"
                    value={product.name}
                    onChange={handleChange}
                  />

                </Form.Group>

              </Col>

              <Col md={6}>

                <Form.Group className="mb-3">

                  <Form.Label>
                    Brand
                  </Form.Label>

                  <Form.Control
                    type="text"
                    name="brand"
                    value={product.brand}
                    onChange={handleChange}
                  />

                </Form.Group>

              </Col>

            </Row>

            <Row>

              <Col md={4}>

                <Form.Group className="mb-3">

                  <Form.Label>
                    Category
                  </Form.Label>

                  <Form.Select
                    name="category"
                    value={product.category}
                    onChange={handleChange}
                  >
                    <option>Medicines</option>
                    <option>Supplements</option>
                    <option>Skin Care</option>
                    <option>Personal Care</option>
                  </Form.Select>

                </Form.Group>

              </Col>

              <Col md={4}>

                <Form.Group className="mb-3">

                  <Form.Label>
                    Price
                  </Form.Label>

                  <Form.Control
                    type="number"
                    name="price"
                    value={product.price}
                    onChange={handleChange}
                  />

                </Form.Group>

              </Col>

              <Col md={4}>

                <Form.Group className="mb-3">

                  <Form.Label>
                    Stock
                  </Form.Label>

                  <Form.Control
                    type="number"
                    name="stock"
                    value={product.stock}
                    onChange={handleChange}
                  />

                </Form.Group>

              </Col>

            </Row>

            <Form.Group className="mb-3">

              <Form.Label>
                Description
              </Form.Label>

              <Form.Control
                as="textarea"
                rows={5}
                name="description"
                value={product.description}
                onChange={handleChange}
              />

            </Form.Group>

            <Form.Group className="mb-3">

              <Form.Label>
                Replace Image
              </Form.Label>

              <Form.Control
                type="file"
                name="image"
                onChange={handleChange}
              />

            </Form.Group>

            <Row className="mb-4">

              <Col md={6}>

                <Form.Check
                  label="Featured Product"
                  type="checkbox"
                  name="featured"
                  checked={product.featured}
                  onChange={handleChange}
                />

              </Col>

              <Col md={6}>

                <Form.Select
                  name="status"
                  value={product.status}
                  onChange={handleChange}
                >
                  <option>Active</option>
                  <option>Inactive</option>
                </Form.Select>

              </Col>

            </Row>

            <Button
              type="submit"
              variant="primary"
            >
              <Save size={18} className="me-2" />
              Update Product
            </Button>

          </Form>

        </Card.Body>

      </Card>

    </Container>
  );
}

export default AdminEditProduct;