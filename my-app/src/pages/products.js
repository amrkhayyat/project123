import { Container, Row, Col } from "react-bootstrap";
import AppNavbar from "../components/AppNavbar";
import ProductsBanner from "../components/ProductsBanner";
import FilterBar from "../components/FilterBar";
import ProductCard from "../components/ProductCard";
import PaginationSection from "../components/PaginationSection";

import { products } from "../data/products";

function ProductsPage() {
  return (
    <>

      <ProductsBanner />

      <Container className="py-5">

        <FilterBar />

        <Row className="g-4 mt-2">

          {products.map((product) => (
            <Col
              key={product.id}
              lg={3}
              md={4}
              sm={6}
              xs={12}
            >
              <ProductCard product={product} />
            </Col>
          ))}

        </Row>

        <PaginationSection />

      </Container>
    </>
  );
}

export default ProductsPage;