import { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

type Course = {
  courseid: number;
  coursename: string;
  coursecode: string;
  facultyid: number;
  maxstudents: number;
};

const CourseList = () => {
  const [courses, setCourses] = useState<Course[]>([]);
  const [selected, setSelected] = useState<number[]>([]);
  const [visible, setVisible] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const student = location.state || {};

  useEffect(() => {
    setVisible(true);
    // Fetch courses from backend API (Swagger base URL)
    fetch('https://localhost:7183/api/courses')
      .then(res => res.json())
      .then(data => setCourses(data))
      .catch(() => setCourses([]));
  }, []);

  const handleCheckboxChange = (courseid: number) => {
    setSelected(prev =>
      prev.includes(courseid)
        ? prev.filter(id => id !== courseid)
        : [...prev, courseid]
    );
  };

  const handleRegisterSelected = () => {
    navigate('/register', { state: { courseids: selected, ...student } });
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #f8ffae 0%, #43c6ac 100%)'
      }}
    >
      <div
        style={{
          background: '#fff',
          padding: '2rem',
          borderRadius: '12px',
          boxShadow: '0 4px 24px rgba(0,0,0,0.08)',
          minWidth: '340px',
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateY(0)' : 'translateY(40px)',
          transition: 'opacity 0.6s, transform 0.6s'
        }}
      >
        <h2 style={{ textAlign: 'center', marginBottom: '1.5rem', color: '#43c6ac' }}>Available Courses</h2>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {courses.map(course => (
            <li key={course.courseid} style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center' }}>
              <input
                type="checkbox"
                checked={selected.includes(course.courseid)}
                onChange={() => handleCheckboxChange(course.courseid)}
                style={{ marginRight: '0.75rem' }}
              />
              <span style={{ flex: 1 }}>
                <strong>{course.coursename}</strong> ({course.coursecode})<br />
                <span style={{ fontSize: '0.95rem', color: '#888' }}>Max Students: {course.maxstudents}</span>
              </span>
            </li>
          ))}
        </ul>
        <button
          onClick={handleRegisterSelected}
          disabled={selected.length === 0}
          style={{
            width: '100%',
            padding: '0.75rem',
            borderRadius: '6px',
            border: 'none',
            background: selected.length === 0
              ? '#ccc'
              : 'linear-gradient(90deg, #43c6ac 0%, #f8ffae 100%)',
            color: '#333',
            fontWeight: 'bold',
            fontSize: '1rem',
            cursor: selected.length === 0 ? 'not-allowed' : 'pointer',
            boxShadow: '0 2px 8px rgba(67,198,172,0.08)',
            marginTop: '1rem',
            transition: 'background 0.3s'
          }}
        >
          Register Selected
        </button>
      </div>
    </div>
  );
};

export default CourseList;