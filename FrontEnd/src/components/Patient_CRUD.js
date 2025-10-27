import React, { useState, useEffect, Fragment } from "react";
import { Table, Button, Modal, Container, Row, Col, Form, InputGroup } from 'react-bootstrap';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { axiosPrivate } from "../api/axios";
import useAuth from "../hooks/useAuth";

const Admin_PatientCRUD = () => {
  const { auth } = useAuth();

  const [patients, setPatients] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const [name, setName] = useState('');
  const [surname, setSurname] = useState('');
  const [username, setUsername] = useState('');
  const [homeAddress, setHomeAddress] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [medicalAid, setMedicalAid] = useState('');
  const [medicalAidId, setMedicalAidId] = useState('');

  const handleClose = () => setShowModal(false);
  const handleShow = () => setShowModal(true);

  useEffect(() => {
    if (auth?.accessToken) getAllPatients();
  }, [auth]);

  const getAllPatients = async () => {
    try {
      const response = await axiosPrivate(auth.accessToken).get('/Patient');
      setPatients(response.data);
    } catch (err) {
      console.error('Failed to fetch patients:', err);
      toast.error('Failed to fetch patients.');
    }
  };

  const filteredPatients = patients.filter(p =>
    p.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.surname?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.username?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.phone?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleEdit = (patient) => {
    setIsEditing(true);
    setEditId(patient.id);
    setName(patient.name);
    setSurname(patient.surname);
    setUsername(patient.username);
    setHomeAddress(patient.homeAddress);
    setEmail(patient.email);
    setPhone(patient.phone);
    setMedicalAid(patient.medicalAid);
    setMedicalAidId(patient.medicalAidId);
    handleShow();
  };

  return (
    <Fragment>
      <ToastContainer />
      <Container className="mt-4">
        <Row className="mb-3 align-items-center">
          <Col md={8}>
            <InputGroup>
              <Form.Control
                placeholder="Search Patient..."
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
              />
            </InputGroup>
          </Col>
        </Row>

        <Table striped bordered hover responsive>
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Surname</th>
              <th>Username</th>
              <th>Home Address</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Medical Aid</th>
              <th>Medical Aid ID</th>
            </tr>
          </thead>
          <tbody>
            {filteredPatients.length > 0 ? (
              filteredPatients.map((p, index) => (
                <tr key={p.id}>
                  <td>{index + 1}</td>
                  <td>{p.name}</td>
                  <td>{p.surname}</td>
                  <td>{p.username}</td>
                  <td>{p.homeAddress}</td>
                  <td>{p.email}</td>
                  <td>{p.phone}</td>
                  <td>{p.medicalAid}</td>
                  <td>{p.medicalAidId}</td>
                </tr>
              ))
            ) : (
              <tr><td colSpan="10">No patients found</td></tr>
            )}
          </tbody>
        </Table>
      </Container>
    </Fragment>
  );
};

export default Admin_PatientCRUD;
