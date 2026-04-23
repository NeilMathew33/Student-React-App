import logo from './logo.svg';
import './App.css';
import AddStudent from './components/AddStudent';
import SearchStudent from './components/SearchStudent';
import DeleteStudent from './components/DeleteStudent';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import ViewAllStudents from './components/ViewAllStudents';
import Login from './components/Login';
import SignUp from './components/Signup';

function App() {
  return (
    <BrowserRouter>
    <Routes>
      <Route path="/Add" element={<AddStudent/>}/>
      <Route path="/search" element={<SearchStudent/>}/>
      <Route path="/delete" element={<DeleteStudent/>}/>
      <Route path="/ViewAll" element={<ViewAllStudents/>}/>
      <Route path="/" element={<Login/>}/>
      <Route path="/signup" element={<SignUp/>}/>
    </Routes>
    </BrowserRouter>
  );
}

export default App;
