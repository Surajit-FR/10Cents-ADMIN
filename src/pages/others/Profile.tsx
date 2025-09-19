import { Card, Row, Col, Table } from 'react-bootstrap';
import { useState } from 'react';
import Pagination from "react-js-pagination";

const Profile = (): JSX.Element => {
  // 🔹 Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, 
    // setItemsPerPage
  ] = useState(10);

  // 🔹 Constants
  const totalItems = 10;
  // const totalPages = Math.ceil(totalItems / itemsPerPage);
  const handlePgeChange = (pageNum: any) => {
    setCurrentPage(pageNum)
  }
  // const handleElementCountChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
  //   setItemsPerPage(Number(e.target.value))
  // }
  // 🔹 Start/End Entry Calculation
  const startItem = (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(currentPage * itemsPerPage, totalItems);

  return (
    <Card className="p-4">
      <h5 className="mb-4">CUSTOMER INFORMATION</h5>
      <Row className='align-items-center gap-4'>
        {/* Left Column - Circular Placeholder Image */}
        {/* <Col md={2} className=''> */}
          <div
            className="border rounded-circle"
            style={{
              width: 100,
              height: 100,
              backgroundColor: '#f0f0f0',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden',
            }}
          >
            150 x 150
          </div>
        {/* </Col> */}

        {/* Middle Column - Customer Info (moved from right column) */}
        {/* <Col md={4}> */}
        <div style={{width: '500px'}}>
          <p><strong>Name:</strong> Arpan Ghosh</p>
          <p><strong>Email:</strong> arpan@gmail.com</p>
          <p><strong>Phone:</strong> +911000000000</p>
          <p><strong>Registered Date:</strong> 09/04/2025</p>
        </div>
        {/* </Col> */}

        {/* Right Column - Empty or Reserved for future use */}
        {/* <Col md={4}></Col> */}
      </Row>

      {/* Bootstrap Table added below all sections */}
      <Row className="mt-4">
        <Col>
          <h4>Booking Details</h4>

          <Table striped bordered hover className='mt-4'>
            <thead>
              <tr>
                <th>Booking type</th>
                <th>Name</th>        
                <th>Status</th>
                <th>Date</th>
                <th>Amount</th>
                <th>Payment Status</th>
              </tr>
            </thead>
            <tbody>
              {Array.from({ length: 10 }).map((_, index) => (
                <tr key={index}>
                  <td>{index % 3 === 0 ? 'Flights' : 'Hotel'}</td>
                  <td>Bryan Fury</td>
                  <td>{index % 2 === 0 ? 'Completed' : 'Pending'}</td>
                  <td>8/04/2025, 10.00PM</td>
                  <td>${(index + 1) * 100}</td>
                  <td>{index % 3 === 0 ? 'Paid' : 'Unpaid'}</td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Col>
      </Row>

      {/* Entries Info and Pagination below the table */}
      <Row className="mt-2 align-items-center">
        <Col className="text-muted" md={6}>
          <small>Showing {startItem} to {endItem} of {totalItems} entries</small>
        </Col>
        <Col className="d-flex justify-content-end" md={6}>
        {/* Right: Pagination */}
        <div className="col-md-6 justify-content-end">
          <div className="d-flex justify-content-end m-3">
            <Pagination
              activePage={currentPage}
              itemsCountPerPage={10}
              totalItemsCount={totalItems}
              pageRangeDisplayed={5}
              onChange={handlePgeChange}
              itemClass="page-item bg-dark"
              linkClass="page-link"
            />
          </div>
        </div>
        </Col>
      </Row>
    </Card>
  );
};

export default Profile;