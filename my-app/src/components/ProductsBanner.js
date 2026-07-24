import { Container, Row, Col, Form, InputGroup } from "react-bootstrap";
import { Search } from "lucide-react";
import "../styles/products.css";

function ProductsBanner() {
  return (
    <section className="products-banner">
      <Container>
        <Row className="justify-content-center text-center">
          <Col lg={8}>

            <h1 className="banner-title">
              Pharmacy Products
            </h1>

            <p className="banner-description">
              Browse our wide selection of medicines, vitamins,
              supplements, and healthcare essentials.
            </p>

            <InputGroup className="banner-search mt-4">

              <InputGroup.Text>
                <Search size={18} />
              </InputGroup.Text>

              <Form.Control
                type="text"
                placeholder="Search products..."
              />

            </InputGroup>

          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default ProductsBanner;