import React, { useState, useEffect, Fragment } from "react";
import { Table, Button, Modal, Container, Row, Col, Form } from "react-bootstrap";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { axiosPrivate } from "../api/axios";
import useAuth from "../hooks/useAuth";
import { FaPlus } from "react-icons/fa";

const HospitalSystemCRUD = () => {
  const { auth } = useAuth();

  // Modal states
  const [showModal, setShowModal] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);

  const handleClose = () => setShowModal(false);
  const handleShow = () => setShowModal(true);
  const handleCloseAdd = () => setShowAddModal(false);
  const handleShowAdd = () => setShowAddModal(true);

  const [data, setData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [medicalAids, setMedicalAids] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  // Add patient fields
  const [name, setName] = useState("");
  const [surname, setSurname] = useState("");
  const [username, setUsername] = useState("");
  const [gender, setGender] = useState(""); // New gender field
  const [homeAddress, setHomeAddress] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [medicalAid, setMedicalAid] = useState("");
  const [medicalAidId, setMedicalAidId] = useState("");

  // Edit patient fields
  const [editId, setEditId] = useState("");
  const [editName, setEditName] = useState("");
  const [editSurname, setEditSurname] = useState("");
  const [editUsername, setEditUsername] = useState("");
  const [editGender, setEditGender] = useState(""); // New gender field
  const [editHomeAddress, setEditHomeAddress] = useState("");
  const [editEmail, setEditEmail] = useState("");
  const [editPhone, setEditPhone] = useState("");
  const [editMedicalAid, setEditMedicalAid] = useState("");
  const [editMedicalAidId, setEditMedicalAidId] = useState("");

  useEffect(() => {
    if (auth?.accessToken) {
      getPatientData();
      getMedicalAids();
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

  const getMedicalAids = async () => {
    try {
      const response = await axiosPrivate(auth.accessToken).get("/MedicalAidCompany/GetAllMedicalAidCompanies");
      setMedicalAids(response.data);
    } catch (err) {
      console.error(err);
    }
  };

  const clearForm = () => {
    setName("");
    setSurname("");
    setUsername("");
    setGender("");
    setHomeAddress("");
    setEmail("");
    setPhone("");
    setMedicalAid("");
    setMedicalAidId("");
    setEditId("");
    setEditName("");
    setEditSurname("");
    setEditUsername("");
    setEditGender("");
    setEditHomeAddress("");
    setEditEmail("");
    setEditPhone("");
    setEditMedicalAid("");
    setEditMedicalAidId("");
  };

  // Add Patient
  const handleSave = async () => {
    if (!name || !surname || !username || !email || !phone || gender === "") {
      toast.error("Please fill all fields");
      return;
    }
    try {
      await axiosPrivate(auth.accessToken).post("/Patient/AddPatient", {
        name,
        surname,
        username,
        gender: gender === "male", // convert string to bool
        homeAddress,
        email,
        phone,
        medicalAid: medicalAid === "true",
        medicalAidId: medicalAid === "true" && medicalAidId ? medicalAidId : null,
      });
      toast.success("Patient Successfully Added");
      getPatientData();
      clearForm();
      handleCloseAdd();
    } catch (err) {
      console.error(err);
      toast.error("Failed to add patient");
    }
  };

  // Edit Patient
  const handleEdit = async (id) => {
    try {
      const response = await axiosPrivate(auth.accessToken).get(`/Patient/${id}`);
      const patient = response.data;
      setEditId(id);
      setEditName(patient.name);
      setEditSurname(patient.surname);
      setEditUsername(patient.username);
      setEditGender(patient.gender ? "male" : "female"); // populate gender
      setEditHomeAddress(patient.homeAddress);
      setEditEmail(patient.email);
      setEditPhone(patient.phone);
      setEditMedicalAid(patient.medicalAid ? "true" : "false");
      setEditMedicalAidId(patient.medicalAidId || "");
      handleShow();
    } catch (err) {
      console.error(err);
      toast.error("Failed to fetch patient details");
    }
  };

  const handleUpdate = async () => {
    if (editGender === "") {
      toast.error("Please select gender");
      return;
    }
    try {
      await axiosPrivate(auth.accessToken).put(`/Patient/${editId}`, {
        id: editId,
        name: editName,
        surname: editSurname,
        username: editUsername,
        gender: editGender === "male",
        homeAddress: editHomeAddress,
        email: editEmail,
        phone: editPhone,
        medicalAid: editMedicalAid === "true",
        medicalAidId: editMedicalAid === "true" && editMedicalAidId ? editMedicalAidId : null,
      });
      toast.success("Patient Successfully Updated");
      getPatientData();
      clearForm();
      handleClose();
    } catch (err) {
      console.error(err);
      toast.error("Failed to update patient");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this patient?")) return;
    try {
      await axiosPrivate(auth.accessToken).delete(`/Patient/${id}`);
      toast.success("Patient Successfully Deleted");
      getPatientData();
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete patient");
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
        {/* Top Row: Search + Add button */}
        <Row className="mb-3">
          <Col md={8}>
            <Form.Control
              placeholder="Search by name, surname, or username"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </Col>
          <Col md={4} className="text-end mt-2 mt-md-0">
            <Button variant="success" onClick={handleShowAdd}>
              <FaPlus /> Add Patient
            </Button>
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
                <th>Gender</th> {/* new column */}
                <th>Home Address</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Medical Aid Company</th>
                <th>Actions</th>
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
                    <td>{item.gender ? "Male" : "Female"}</td> {/* display gender */}
                    <td>{item.homeAddress}</td>
                    <td>{item.email}</td>
                    <td>{item.phone}</td>
                    <td>{item.medicalAidCompanyName || "-"}</td>
                    <td>
                      <div className="d-flex flex-wrap gap-2">
                        <Button size="sm" variant="primary" onClick={() => handleEdit(item.id)}>
                          Edit
                        </Button>
                        <Button size="sm" variant="danger" onClick={() => handleDelete(item.id)}>
                          Delete
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="10">No patients found</td>
                </tr>
              )}
            </tbody>
          </Table>
        </div>
      </Container>

      {/* Add Patient Modal */}
      <Modal show={showAddModal} onHide={handleCloseAdd} centered>
        <Modal.Header closeButton>
          <Modal.Title>Add Patient</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Row className="mb-3">
              <Col>
                <Form.Label>Name</Form.Label>
                <Form.Control value={name} onChange={(e) => setName(e.target.value)} />
              </Col>
              <Col>
                <Form.Label>Surname</Form.Label>
                <Form.Control value={surname} onChange={(e) => setSurname(e.target.value)} />
              </Col>
            </Row>
            <Row className="mb-3">
              <Col>
                <Form.Label>Username</Form.Label>
                <Form.Control value={username} onChange={(e) => setUsername(e.target.value)} />
              </Col>
              <Col>
                <Form.Label>Email</Form.Label>
                <Form.Control type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
              </Col>
            </Row>
            <Row className="mb-3">
              <Col>
                <Form.Label>Gender</Form.Label>
                <Form.Select value={gender} onChange={(e) => setGender(e.target.value)}>
                  <option value="">Select Gender</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                </Form.Select>
              </Col>
              <Col>
                <Form.Label>Phone</Form.Label>
                <Form.Control value={phone} onChange={(e) => setPhone(e.target.value)} />
              </Col>
            </Row>
            <Row className="mb-3">
              <Col>
                <Form.Label>Home Address</Form.Label>
                <Form.Control value={homeAddress} onChange={(e) => setHomeAddress(e.target.value)} />
              </Col>
              <Col>
                <Form.Label>Has Medical Aid?</Form.Label>
                <Form.Select value={medicalAid} onChange={(e) => setMedicalAid(e.target.value)}>
                  <option value="">Select</option>
                  <option value="true">Yes</option>
                  <option value="false">No</option>
                </Form.Select>
              </Col>
              {medicalAid === "true" && (
                <Col>
                  <Form.Label>Medical Aid Company</Form.Label>
                  <Form.Select value={medicalAidId} onChange={(e) => setMedicalAidId(e.target.value)}>
                    <option value="">Select Medical Aid</option>
                    {medicalAids.map((aid) => (
                      <option key={aid.id} value={aid.id}>
                        {aid.name}
                      </option>
                    ))}
                  </Form.Select>
                </Col>
              )}
            </Row>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleCloseAdd}>
            Close
          </Button>
          <Button variant="success" onClick={handleSave}>
            Save
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Edit Patient Modal */}
      <Modal show={showModal} onHide={handleClose} centered>
        <Modal.Header closeButton>
          <Modal.Title>Edit Patient</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Row className="mb-3">
              <Col>
                <Form.Label>Name</Form.Label>
                <Form.Control value={editName} onChange={(e) => setEditName(e.target.value)} />
              </Col>
              <Col>
                <Form.Label>Surname</Form.Label>
                <Form.Control value={editSurname} onChange={(e) => setEditSurname(e.target.value)} />
              </Col>
            </Row>
            <Row className="mb-3">
              <Col>
                <Form.Label>Username</Form.Label>
                <Form.Control value={editUsername} onChange={(e) => setEditUsername(e.target.value)} />
              </Col>
              <Col>
                <Form.Label>Email</Form.Label>
                <Form.Control value={editEmail} onChange={(e) => setEditEmail(e.target.value)} />
              </Col>
            </Row>
            <Row className="mb-3">
              <Col>
                <Form.Label>Gender</Form.Label>
                <Form.Select value={editGender} onChange={(e) => setEditGender(e.target.value)}>
                  <option value="">Select Gender</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                </Form.Select>
              </Col>
              <Col>
                <Form.Label>Phone</Form.Label>
                <Form.Control value={editPhone} onChange={(e) => setEditPhone(e.target.value)} />
              </Col>
            </Row>
            <Row className="mb-3">
              <Col>
                <Form.Label>Home Address</Form.Label>
                <Form.Control value={editHomeAddress} onChange={(e) => setEditHomeAddress(e.target.value)} />
              </Col>
              <Col>
                <Form.Label>Has Medical Aid?</Form.Label>
                <Form.Select value={editMedicalAid} onChange={(e) => setEditMedicalAid(e.target.value)}>
                  <option value="">Select</option>
                  <option value="true">Yes</option>
                  <option value="false">No</option>
                </Form.Select>
              </Col>
              {editMedicalAid === "true" && (
                <Col>
                  <Form.Label>Medical Aid Company</Form.Label>
                  <Form.Select value={editMedicalAidId} onChange={(e) => setEditMedicalAidId(e.target.value)}>
                    <option value="">Select Medical Aid</option>
                    {medicalAids.map((aid) => (
                      <option key={aid.id} value={aid.id}>
                        {aid.name}
                      </option>
                    ))}
                  </Form.Select>
                </Col>
              )}
            </Row>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="primary" onClick={handleUpdate}>
            Update
          </Button>
        </Modal.Footer>
      </Modal>
    </Fragment>
  );
};

export default HospitalSystemCRUD;