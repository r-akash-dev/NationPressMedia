
import './App.css'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './Pages/Login';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import { useAppSelector } from './Store/hooks/useAppDispatch';
import type { JSX } from 'react';
import Dashboard from './Pages/Dashboard';
import BookCsv from './Pages/BookCsv';
import CsvManageTable from './Pages/CSV/CsvManageTable';
import ViewCsv from './Pages/CSV/ViewCsv';
import EditCsv from './Pages/CSV/EditCsv';



function App() {

  const PrivateRoute: React.FC<{ children: JSX.Element }> = ({ children }) => {
    const isLoggedIn = useAppSelector((state) => state.auth.isLoggedIn);
    console.log("isLoggedIn", isLoggedIn)
    return isLoggedIn ? children : <Navigate to="/login" />;
  };


  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route
          path="/"
          element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          }
        >

          <Route
            index
            element={
              <PrivateRoute>
                <CsvManageTable />
              </PrivateRoute>
            }
          />


          <Route path="/csv"
            element=
            {<PrivateRoute>
              <BookCsv />
            </PrivateRoute>} />
           

            <Route path="/csv/view/:fileName"
            element=
            {<PrivateRoute>
              <ViewCsv  />
            </PrivateRoute>} />

            
            <Route path="/csv/edit/:fileName"
            element=
            {<PrivateRoute>
              <EditCsv  />
            </PrivateRoute>} />

        
        </Route>


       
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  )
}

export default App
