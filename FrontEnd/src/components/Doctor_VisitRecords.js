import React, { useState, useEffect, Fragment } from "react";
import { Table, Button, Modal, Container, Row, Col, Form } from 'react-bootstrap';
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { axiosPrivate } from "../api/axios";
import useAuth from "../hooks/useAuth";

const DoctorVisitRecords = () => {
  const { auth } = useAuth();

  const [records, setRecords] = useState([]);
  const [patients, setPatients] = useState([]);

  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);

  const [date, setDate] = useState('');
  const [diagnosis, setDiagnosis] = useState('');
  const [treatment, setTreatment] = useState('');
  const [patientId, setPatientId] = useState('');

  const [editId, setEditId] = useState('');
  const [editDate, setEditDate] = useState('');
  const [editDiagnosis, setEditDiagnosis] = useState('');
  const [editTreatment, setEditTreatment] = useState('');
  const [editPatientId, setEditPatientId] = useState('');

  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (auth?.accessToken) {
      getAllPatients();
    }
  }, [auth]);

  // Live search effect
  useEffect(() => {
    if (auth?.accessToken) {
      const delayDebounce = setTimeout(() => {
        if (!searchQuery.trim()) {
          getAllRecords();
        } else {
          searchRecords();
        }
      }, 300); // 300ms debounce

      return () => clearTimeout(delayDebounce); // cleanup
    }
  }, [searchQuery, auth]);

  const getAllRecords = async () => {
    try {
      const response = await axiosPrivate(auth.accessToken).get('/VisitRecord');
      setRecords(response.data);
    } catch (err) {
      console.error(err);
      toast.error('Failed to fetch visit records.');
    }
  };

  const getAllPatients = async () => {
    try {
      const response = await axiosPrivate(auth.accessToken).get('/Patient/GetAllPatients');
      setPatients(response.data);
      getAllRecords();
    } catch (err) {
      console.error(err);
      toast.error('Failed to fetch patients.');
    }
  };

  const searchRecords = async () => {
    try {
      const response = await axiosPrivate(auth.accessToken).get(`/VisitRecord/search?query=${encodeURIComponent(searchQuery)}`);
      setRecords(response.data);
    } catch (err) {
      console.error(err);
      toast.error('Failed to search records.');
    }
  };

  const clearFields = () => {
    setDate(''); setDiagnosis(''); setTreatment(''); setPatientId('');
    setEditId(''); setEditDate(''); setEditDiagnosis(''); setEditTreatment(''); setEditPatientId('');
  };

  const handleSave = async () => {
    if (!date || !diagnosis || !treatment || !patientId) {
      toast.error('Please fill all fields.');
      return;
    }
    try {
      await axiosPrivate(auth.accessToken).post('/VisitRecord', { date, diagnosis, treatment, patientId });
      toast.success('Visit record added successfully!');
      getAllRecords();
      clearFields();
      setShowAddModal(false);
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data || 'Failed to add visit record.');
    }
  };

  const handleEdit = async (id) => {
    try {
      const response = await axiosPrivate(auth.accessToken).get(`/VisitRecord/${id}`);
      const record = response.data;
      setEditId(id);
      setEditDate(record.date.substring(0, 16));
      setEditDiagnosis(record.diagnosis);
      setEditTreatment(record.treatment);
      setEditPatientId(record.patientId);
      setShowEditModal(true);
    } catch (err) {
      console.error(err);
      toast.error('Failed to fetch record details.');
    }
  };

  const handleUpdate = async () => {
    if (!editDate || !editDiagnosis || !editTreatment || !editPatientId) {
      toast.error('Please fill all fields.');
      return;
    }
    try {
      await axiosPrivate(auth.accessToken).put(`/VisitRecord/${editId}`, {
        date: editDate,
        diagnosis: editDiagnosis,
        treatment: editTreatment,
        patientId: editPatientId
      });
      toast.success('Visit record updated successfully!');
      getAllRecords();
      setShowEditModal(false);
      clearFields();
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data || 'Failed to update visit record.');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this record?')) return;
    try {
      await axiosPrivate(auth.accessToken).delete(`/VisitRecord/${id}`);
      toast.success('Visit record deleted successfully');
      getAllRecords();
    } catch (err) {
      console.error(err);
      toast.error('Failed to delete visit record.');
    }
  };

  return (
    <Fragment>
      <ToastContainer />
      <Container className="mt-4">

        {/* Search Row */}
        <Row className="mb-3">
          <Col md={6}>
            <Form.Control
              placeholder="Search by patient name, surname, username, or number"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
            />
          </Col>
          <Col md="auto">
            <Button variant="success" onClick={() => setShowAddModal(true)}>+ Add Record</Button>
          </Col>
        </Row>

        {/* Records Table */}
        <Table striped bordered hover responsive>
          <thead>
            <tr>
              <th>#</th>
              <th>Date & Time</th>
              <th>Diagnosis</th>
              <th>Treatment</th>
              <th>Doctor</th>
              <th>Patient</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {records.length > 0 ? records.map((r, index) => (
              <tr key={r.id}>
                <td>{index + 1}</td>
                <td>{new Date(r.date).toLocaleString()}</td>
                <td>{r.diagnosis}</td>
                <td>{r.treatment}</td>
                <td>{r.doctorName}</td>
                <td>{r.patientName}</td>
                <td>
                  <div className="d-flex gap-2">
                    <Button size="sm" variant="primary" onClick={() => handleEdit(r.id)}>Edit</Button>
                    <Button size="sm" variant="danger" onClick={() => handleDelete(r.id)}>Delete</Button>
                  </div>
                </td>
              </tr>
            )) : <tr><td colSpan="7">No visit records found</td></tr>}
          </tbody>
        </Table>
      </Container>

      {/* Add Record Modal */}
      <Modal show={showAddModal} onHide={() => setShowAddModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Add Visit Record</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form.Group className="mb-2">
            <Form.Label>Date & Time</Form.Label>
            <Form.Control type="datetime-local" value={date} onChange={e => setDate(e.target.value)} />
          </Form.Group>
          <Form.Group className="mb-2">
            <Form.Label>Diagnosis</Form.Label>
            <Form.Control value={diagnosis} onChange={e => setDiagnosis(e.target.value)} />
          </Form.Group>
          <Form.Group className="mb-2">
            <Form.Label>Treatment</Form.Label>
            <Form.Control value={treatment} onChange={e => setTreatment(e.target.value)} />
          </Form.Group>
          <Form.Group className="mb-2">
            <Form.Label>Patient</Form.Label>
            <Form.Select value={patientId} onChange={e => setPatientId(e.target.value)}>
              <option value="">Select Patient</option>
              {patients.map(p => <option key={p.id} value={p.id}>{p.name} {p.surname}</option>)}
            </Form.Select>
          </Form.Group>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowAddModal(false)}>Close</Button>
          <Button variant="primary" onClick={handleSave}>Save</Button>
        </Modal.Footer>
      </Modal>

      {/* Edit Record Modal */}
      <Modal show={showEditModal} onHide={() => setShowEditModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Edit Visit Record</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form.Group className="mb-2">
            <Form.Label>Date & Time</Form.Label>
            <Form.Control type="datetime-local" value={editDate} onChange={e => setEditDate(e.target.value)} />
          </Form.Group>
          <Form.Group className="mb-2">
            <Form.Label>Diagnosis</Form.Label>
            <Form.Control value={editDiagnosis} onChange={e => setEditDiagnosis(e.target.value)} />
          </Form.Group>
          <Form.Group className="mb-2">
            <Form.Label>Treatment</Form.Label>
            <Form.Control value={editTreatment} onChange={e => setEditTreatment(e.target.value)} />
          </Form.Group>
          <Form.Group className="mb-2">
            <Form.Label>Patient</Form.Label>
            <Form.Select value={editPatientId} onChange={e => setEditPatientId(e.target.value)}>
              <option value="">Select Patient</option>
              {patients.map(p => <option key={p.id} value={p.id}>{p.name} {p.surname}</option>)}
            </Form.Select>
          </Form.Group>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowEditModal(false)}>Close</Button>
          <Button variant="primary" onClick={handleUpdate}>Save Changes</Button>
        </Modal.Footer>
      </Modal>
    </Fragment>
  );
};

export default DoctorVisitRecords;