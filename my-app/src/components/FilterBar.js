import { Row, Col, Form } from "react-bootstrap";

function FilterBar() {
  return (
    <Row className="align-items-center mb-4 g-3">

      <Col lg={3} md={6}>
        <Form.Control
          type="text"
          placeholder="Search products..."
        />
      </Col>

      <Col lg={3} md={6}>
        <Form.Select>
          <option>All Categories</option>
          <option>Pain Relief</option>
          <option>Vitamins</option>
          <option>Supplements</option>
          <option>Skin Care</option>
        </Form.Select>
      </Col>

      <Col lg={3} md={6}>
        <Form.Select>
          <option>Sort By</option>
          <option>Newest</option>
          <option>Price: Low to High</option>
          <option>Price: High to Low</option>
          <option>Best Selling</option>
        </Form.Select>
      </Col>

      <Col lg={3} md={6}>
        <Form.Select>
          <option>Price Range</option>
          <option>$0 - $20</option>
          <option>$20 - $50</option>
          <option>$50 - $100</option>
        </Form.Select>
      </Col>

    </Row>
  );
}

export default FilterBar;