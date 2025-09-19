// import React from 'react'
import PageHeader from '../../components/PageHeader'
import Table from 'react-bootstrap/Table'
import Form from 'react-bootstrap/Form'
import Button from 'react-bootstrap/Button'
// import Pagination from 'react-bootstrap/Pagination'
import Pagination from "react-js-pagination";
// import React, { useState } from 'react';
import { useState } from 'react';

const dummyIpData = [
  {
    ip: '113.03.56.103',
    timeStamp: '8/04/2025',
    name: 'Name',
    country: 'Country',
    route:'Route',
  },
  {
    ip: '113.03.56.103',
    timeStamp: '8/04/2025',
    name: 'Name',
    country: 'Country',
    route:'Route',
  },
  {
    ip: '113.03.56.103',
    timeStamp: '8/04/2025',
    name: 'Name',
    country: 'Country',
    route:'Route',
  },
  {
    ip: '113.03.56.103',
    timeStamp: '8/04/2025',
    name: 'Name',
    country: 'Country',
    route:'Route',
  },
  {
    ip: '113.03.56.103',
    timeStamp: '8/04/2025',
    name: 'Name',
    country: 'Country',
    route:'Route',
  },
  {
    ip: '113.03.56.103',
    timeStamp: '8/04/2025',
    name: 'Name',
    country: 'Country',
    route:'Route',
  },
  {
    ip: '113.03.56.103',
    timeStamp: '8/04/2025',
    name: 'Name',
    country: 'Country',
    route:'Route',
  },
  {
    ip: '113.03.56.103',
    timeStamp: '8/04/2025',
    name: 'Name',
    country: 'Country',
    route:'Route',
  },
]

const IpLogs = () => {

  // 🔹 Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);

  // 🔹 Constants
  const totalItems = 10;
  // const totalPages = Math.ceil(totalItems / itemsPerPage);
  const handlePgeChange = (pageNum: any) => {
    setCurrentPage(pageNum)
  }
  const handleElementCountChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setItemsPerPage(Number(e.target.value))
  }
  // 🔹 Start/End Entry Calculation
  const startItem = (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(currentPage * itemsPerPage, totalItems);
  return (
    <>
      <PageHeader pageName="Ip Logs" link="/dashboard" />


      <div className="d-flex align-items-center gap-2 m-2">
        <span className="text-muted">Show</span>
        <Form.Select className="w-auto" aria-label="Sections" size="sm" style={{ minWidth: '50px' }} onChange={handleElementCountChange}>
          <option value="10">10</option>
          <option value="25">25</option>
          <option value="50">50</option>
        </Form.Select>
        <span className="text-muted">entries</span>
      </div>

      <Table striped bordered hover>
        <thead>
             <tr>
             <th>IP</th>
             <th>Timestamp</th>
             <th>Name</th>
             <th>Country</th>
             <th>Route</th>
             <th>Action</th>
           </tr>
        
       
        </thead>
        <tbody>
        {dummyIpData.map((ipdata, index)=>(
          <tr key={index}>
            <td>{ipdata.ip}</td>
            <td>{ipdata.timeStamp}</td>
            <td>{ipdata.name}</td>
            <td>{ipdata.country}</td>
            <td>{ipdata.route}</td>
            <td><Button variant="primary" size="sm" >View Details</Button></td>
          </tr>

        ))}
        </tbody>
      </Table>

      <div className="d-flex justify-content-between align-items-center mt-3">
        {/* Left: Showing entry range */}
        <div className="text-muted">
          Showing {startItem} to {endItem} of {totalItems} entries
        </div>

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
      </div>


    </>
  )
}

export default IpLogs