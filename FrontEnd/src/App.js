import { Routes, Route, Navigate } from 'react-router-dom';
import RequireAuth from './components/RequireAuth';
import Layout from './components/Layout';
import Home from './components/Home';
import Login from './components/Login';
import Register from './components/Register';
import Unauthorized from './components/Unauthorized';
import Missing from './components/Missing';
import Doctor from './components/Doctor';
import Admin from './components/Admin';
import Assistant from './components/Assistant';
import LinkPage from './components/LinkPage';

const ROLES = { Assistant: "Assistant", Doctor: "Doctor", Admin: "Admin", User: "User" };

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        {/* default redirect */}
        <Route index element={<Navigate to="/login" replace />} />
      
        {/* public routes */}
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
        <Route path="linkpage" element={<LinkPage />} />
        <Route path="unauthorized" element={<Unauthorized />} />

        {/* protected routes */}
        <Route element={<RequireAuth allowedRoles={[ROLES.Admin, ROLES.Assistant, ROLES.Doctor]} />}>
          <Route path="/home" element={<Home />} />
        </Route>
        <Route element={<RequireAuth allowedRoles={[ROLES.Assistant]} />}>
          <Route path="assistant" element={<Assistant />} />
        </Route>
        <Route element={<RequireAuth allowedRoles={[ROLES.Admin]} />}>
          <Route path="admin" element={<Admin />} />
        </Route>
        <Route element={<RequireAuth allowedRoles={[ROLES.Doctor]} />}>
          <Route path="doctor" element={<Doctor />} />
        </Route>

        {/* catch all */}
        <Route path="*" element={<Missing />} />
      </Route>
    </Routes>
  );
}

export default App;