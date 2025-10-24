import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { UserList, UserForm } from './pages/user';
import { StudentList, StudentForm } from './pages/student';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import ProtectedRoute from './routes/ProtectedRoute';

function App() {
  return (
    <Router>
      <Routes>

        {/* Public routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* User CRUD */}
        <Route path="/users" element={
          <ProtectedRoute roles={['admin', 'user']}>
            <UserList />
          </ProtectedRoute>
        } />
        <Route path="/users/create" element={
          <ProtectedRoute roles={['admin']}>
            <UserForm />
          </ProtectedRoute>
        } />
        <Route path="/users/edit/:id" element={
          <ProtectedRoute roles={['admin']}>
            <UserForm />
          </ProtectedRoute>
        } />

        {/* Student CRUD (can reuse same pattern) */}
        <Route path="/students" element={
          <ProtectedRoute roles={['admin', 'user']}>
            <StudentList />
          </ProtectedRoute>
        } />
        <Route path="/students/create" element={
          <ProtectedRoute roles={['admin']}>
            <StudentForm />
          </ProtectedRoute>
        } />
        <Route path="/students/edit/:id" element={
          <ProtectedRoute roles={['admin']}>
            <StudentForm />
          </ProtectedRoute>
        } />

        {/* Default route */}
        <Route path="*" element={<Login />} />

      </Routes>
    </Router>
  );
}

export default App;
