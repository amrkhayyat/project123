import Pagination from "react-bootstrap/Pagination";

function PaginationSection() {
  return (
    <div className="d-flex justify-content-center mt-5">

      <Pagination>

        <Pagination.Prev />

        <Pagination.Item active>{1}</Pagination.Item>
        <Pagination.Item>{2}</Pagination.Item>
        <Pagination.Item>{3}</Pagination.Item>
        <Pagination.Item>{4}</Pagination.Item>

        <Pagination.Next />

      </Pagination>

    </div>
  );
}

export default PaginationSection;