import React, { useState, useEffect, Fragment } from "react";
import { Table, Container, Row, Col, Form } from "react-bootstrap";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { axiosPrivate } from "../api/axios";
import useAuth from "../hooks/useAuth";

const Doctor_patients = () => {
  const { auth } = useAuth();

  const [data, setData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    if (auth?.accessToken) {
      getPatientData();
    }
  }, [auth]);

  const getPatientData = async () => {
    try {
      const response = await axiosPrivate(auth.accessToken).get("/Patient/GetAllPatients");
      setData(response.data);
      setFilteredData(response.data);
    } catch (err) {
      console.error(err);
      toast.error("Failed to fetch patients");
    }
  };

  // Live search as typing
  useEffect(() => {
    const filtered = data.filter(
      (item) =>
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.surname.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.username.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredData(filtered);
  }, [searchTerm, data]);

  return (
    <Fragment>
      <ToastContainer />
      <Container fluid style={{ minHeight: "100vh", paddingTop: "20px" }}>
        {/* Search Row */}
        <Row className="mb-3">
          <Col md={8}>
            <Form.Control
              placeholder="Search by name, surname, or username"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </Col>
        </Row>

        {/* Responsive Table */}
        <div className="table-responsive">
          <Table striped bordered hover style={{ width: "100%" }}>
            <thead>
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Surname</th>
                <th>Username</th>
                <th>Home Address</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Medical Aid Company</th>
                <th>Gender</th>
              </tr>
            </thead>
            <tbody>
              {filteredData.length > 0 ? (
                filteredData.map((item, index) => (
                  <tr key={item.id}>
                    <td>{index + 1}</td>
                    <td>{item.name}</td>
                    <td>{item.surname}</td>
                    <td>{item.username}</td>
                    <td>{item.homeAddress}</td>
                    <td>{item.email}</td>
                    <td>{item.phone}</td>
                    <td>{item.medicalAidCompanyName || "-"}</td>
                    <td>{item.gender ? "Male" : "Female"}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="9">No patients found</td>
                </tr>
              )}
            </tbody>
          </Table>
        </div>
      </Container>
    </Fragment>
  );
};

export default Doctor_patients;