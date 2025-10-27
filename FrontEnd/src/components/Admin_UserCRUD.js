import React, { useState, useEffect, Fragment } from "react";
import { Table, Button, Modal, Container, Row, Col, Form, InputGroup } from 'react-bootstrap';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { axiosPrivate } from "../api/axios";
import useAuth from "../hooks/useAuth";


const Admin_UserCRUD = () => {
  const { auth } = useAuth();

  const [users, setUsers] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  const [searchTerm, setSearchTerm] = useState('');

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('');

  const [editId, setEditId] = useState('');

  const handleClose = () => setShowModal(false);
  const handleShow = () => setShowModal(true);

  useEffect(() => {
    if (auth?.accessToken) getAllUsers();
  }, [auth]);

  const getAllUsers = async () => {
    try {
      const response = await axiosPrivate(auth.accessToken).get('/User/with-roles');
      setUsers(response.data);
    } catch (err) {
      console.error('Failed to fetch users:', err);
      toast.error('Failed to fetch users.');
    }
  };

  const filteredUsers = users.filter(u =>
    u.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    u.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    u.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
    u.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Add or Update user
  const handleSaveOrUpdate = async () => {
    if (!firstName || !lastName || !username || !email || !role) {
      toast.error('Please fill all fields.');
      return;
    }

    const payload = { firstName, lastName, username, email, role };

    try {
      if (isEditing) {
        await axiosPrivate(auth.accessToken).put(`/User/${editId}`, payload);
        toast.success('User updated successfully!');
      } else {
        const response = await axiosPrivate(auth.accessToken).post('/User/add-user', payload);
        const defaultPassword = response.data?.DefaultPassword || 'InitialPassword123!';
        toast.success(`User added! Default password: ${defaultPassword}`);
      }

      getAllUsers();
      clearFields();
      handleClose();
    } catch (err) {
      if (err.response) {
        let messages = '';
        if (Array.isArray(err.response.data)) {
          messages = err.response.data.map(e => e.description || JSON.stringify(e)).join(' | ');
        } else if (err.response.data.errors) {
          messages = Object.keys(err.response.data.errors)
            .map(key => `${key}: ${err.response.data.errors[key].join(', ')}`)
            .join(' | ');
        } else if (err.response.data.title) {
          messages = err.response.data.title;
        } else if (err.response.data?.message) {
          messages = err.response.data.message;
        } else {
          messages = JSON.stringify(err.response.data);
        }
        toast.error('Operation failed: ' + messages);
      } else {
        toast.error('Operation failed.');
      }
    }
  };

  const handleEdit = (user) => {
    setIsEditing(true);
    setEditId(user.id);
    setFirstName(user.firstName);
    setLastName(user.lastName);
    setUsername(user.username);
    setEmail(user.email);
    setRole(user.roles && user.roles.length > 0 ? user.roles[0] : '');
    handleShow();
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;

    try {
      await axiosPrivate(auth.accessToken).delete(`/User/${id}`);
      toast.success('User successfully deleted');
      getAllUsers();
    } catch (err) {
      console.error(err);
      toast.error('Failed to delete user.');
    }
  };

  const clearFields = () => {
    setFirstName('');
    setLastName('');
    setUsername('');
    setEmail('');
    setRole('');
    setEditId('');
    setIsEditing(false);
  };

  return (
    
    <Fragment>
      
      <ToastContainer />
      
      <Container className="mt-4">
        
        <Row className="mb-3 align-items-center">
          <Col md={8}>
            <InputGroup>
              <Form.Control
                placeholder="Search User.."
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
              />
            </InputGroup>
          </Col>
          <Col md={4} className="text-end">
            <Button onClick={() => { clearFields(); handleShow(); }} variant="primary">
              + Add User
            </Button>
          </Col>
        </Row>

        <Table striped bordered hover responsive>
          <thead>
            <tr>
              <th>#</th>
              <th>First Name</th>
              <th>Last Name</th>
              <th>Username</th>
              <th>Email</th>
              <th>Role</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.length > 0 ? (
              filteredUsers.map((u, index) => (
                <tr key={u.id}>
                  <td>{index + 1}</td>
                  <td>{u.firstName}</td>
                  <td>{u.lastName}</td>
                  <td>{u.username}</td>
                  <td>{u.email}</td>
                  <td>{Array.isArray(u.roles) ? u.roles.join(', ') : '-'}</td>
                  <td>
                    <div className="d-flex gap-2">
                      <Button size="sm" onClick={() => handleEdit(u)}>Edit</Button>
                      <Button size="sm" variant="danger" onClick={() => handleDelete(u.id)}>Delete</Button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr><td colSpan="7">No users found</td></tr>
            )}
          </tbody>
        </Table>
      </Container>

      {/* Add/Edit Modal */}
      <Modal show={showModal} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>{isEditing ? "Edit User" : "Add User"}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form.Group className="mb-2">
            <Form.Label>First Name</Form.Label>
            <Form.Control value={firstName} onChange={e => setFirstName(e.target.value)} />
          </Form.Group>
          <Form.Group className="mb-2">
            <Form.Label>Last Name</Form.Label>
            <Form.Control value={lastName} onChange={e => setLastName(e.target.value)} />
          </Form.Group>
          <Form.Group className="mb-2">
            <Form.Label>Username</Form.Label>
            <Form.Control value={username} onChange={e => setUsername(e.target.value)} />
          </Form.Group>
          <Form.Group className="mb-2">
            <Form.Label>Email</Form.Label>
            <Form.Control type="email" value={email} onChange={e => setEmail(e.target.value)} />
          </Form.Group>
          <Form.Group className="mb-2">
            <Form.Label>Role</Form.Label>
            <Form.Select value={role} onChange={e => setRole(e.target.value)}>
              <option value="">Select Role</option>
              <option value="Admin">Admin</option>
              <option value="Doctor">Doctor</option>
              <option value="Assistant">Assistant</option>
            </Form.Select>
          </Form.Group>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>Close</Button>
          <Button variant="primary" onClick={handleSaveOrUpdate}>
            {isEditing ? "Save Changes" : "Add User"}
          </Button>
        </Modal.Footer>
      </Modal>
    </Fragment>
  );
};

export default Admin_UserCRUD;