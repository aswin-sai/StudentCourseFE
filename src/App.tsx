import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import StudentDetails from "./pages/StudentDetails";
import CourseList from "./pages/CourseList";
import CourseRegister from "./pages/CourseRegister";
function App(){
  return(
    <Router>
      <Routes>
        <Route path="/" element={<Login/>}/>
        <Route path="/details" element={<StudentDetails/>}/>
        <Route path="/courses" element={<CourseList/>}/>
        <Route path="/register" element={<CourseRegister />} />
      </Routes>
    </Router>
  );
}
export default App;