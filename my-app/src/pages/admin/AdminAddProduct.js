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
  RotateCcw,
  Sparkles,
} from "lucide-react";

function AdminAddProduct() {
  const [product, setProduct] = useState({
    name: "",
    category: "",
    brand: "",
    price: "",
    stock: "",
    description: "",
    image: null,
    featured: false,
    status: "Active",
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

    // POST /api/products
  };

  const handleReset = () => {
    setProduct({
      name: "",
      category: "",
      brand: "",
      price: "",
      stock: "",
      description: "",
      image: null,
      featured: false,
      status: "Active",
    });
  };

  return (
    <Container className="py-5">

      <div className="mb-4">
        <h2 className="fw-bold">
          Add New Product
        </h2>

        <p className="text-muted">
          Create a new medicine or healthcare product.
        </p>
      </div>

      {/* AI Section */}

      <Card className="border-0 shadow rounded-4 mb-4">

        <Card.Body>

          <h5 className="fw-bold mb-3">

            <Sparkles
              size={20}
              className="text-warning me-2"
            />

            AI Product Assistant

          </h5>

          <div className="d-flex flex-wrap gap-3">

            <Button variant="outline-primary">
              Generate Description
            </Button>

            <Button variant="outline-success">
              Suggest Category
            </Button>

            <Button variant="outline-dark">
              Generate Tags
            </Button>

          </div>

        </Card.Body>

      </Card>

      {/* Form */}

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

                    <option>Select</option>

                    <option>Medicines</option>

                    <option>Skin Care</option>

                    <option>Supplements</option>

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
                Product Image
              </Form.Label>

              <Form.Control
                type="file"
                name="image"
                onChange={handleChange}
              />

            </Form.Group>

            <Row>

              <Col md={6}>

                <Form.Check
                  type="checkbox"
                  label="Featured Product"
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

            <div className="mt-4 d-flex gap-3">

              <Button
                variant="primary"
                type="submit"
              >
                <Save
                  size={18}
                  className="me-2"
                />

                Save Product

              </Button>

              <Button
                variant="secondary"
                onClick={handleReset}
              >
                <RotateCcw
                  size={18}
                  className="me-2"
                />

                Reset

              </Button>

            </div>

          </Form>

        </Card.Body>

      </Card>

    </Container>
  );
}

export default AdminAddProduct;