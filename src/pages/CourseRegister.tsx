import { useLocation, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';

type Course = {
  courseid: number;
  coursename: string;
  coursecode: string;
  facultyid: number;
  maxstudents: number;
};

// Mock existing student IDs for demonstration
const mockStudentIds = [1001, 1002, 1003];

const getNextStudentId = () => {
  const maxId = Math.max(...mockStudentIds);
  return (maxId + 1).toString();
};

const CourseRegister = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { courseid, courseids, roll } = location.state || {};
  const [courses, setCourses] = useState<Course[]>([]);
  const [studentId, setStudentId] = useState('');
  const [error, setError] = useState('');
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(true);
    const mockCourses: Course[] = [
      { courseid: 1, coursename: 'Math', coursecode: 'MATH101', facultyid: 101, maxstudents: 30 },
      { courseid: 2, coursename: 'Physics', coursecode: 'PHY101', facultyid: 102, maxstudents: 25 },
    ];

    let selectedCourses: Course[] = [];
    if (Array.isArray(courseids) && courseids.length > 0) {
      selectedCourses = mockCourses.filter(c => courseids.includes(c.courseid));
    } else if (typeof courseid === 'number') {
      const found = mockCourses.find(c => c.courseid === courseid);
      if (found) selectedCourses = [found];
    }
    setCourses(selectedCourses);

    // Set studentId: use roll if present, else generate next
    if (roll && /^\d+$/.test(roll)) {
      setStudentId(roll);
    } else {
      setStudentId(getNextStudentId());
    }
  }, [courseid, courseids, roll]);

  const handleConfirm = async () => {
    if (!studentId.trim()) {
      setError('Student ID is required.');
      return;
    }

    if (!/^\d+$/.test(studentId)) {
      setError('Student ID must be a number.');
      return;
    }

    setError('');
    if (courses.length === 0) {
      setError('No courses selected.');
      return;
    }
    try {
      const res = await fetch('https://localhost:7183/api/registration', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          studentId,
          courseIds: courses.map(c => c.courseid)
        })
      });
      if (!res.ok) throw new Error('Registration failed');
      alert(
        `Student ${studentId} registered for course(s): ${courses
          .map(c => c.coursename)
          .join(', ')}`
      );
      navigate('/');
    } catch (err) {
      setError('Registration failed');
    }
  };

  if (!courses.length) {
    return <p>No courses selected or courses not found.</p>;
  }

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
      <form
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
        onSubmit={e => { e.preventDefault(); handleConfirm(); }}
      >
        <h2 style={{ textAlign: 'center', marginBottom: '1.5rem', color: '#43c6ac' }}>
          Register for Course{courses.length > 1 ? 's' : ''}
        </h2>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {courses.map(course => (
            <li key={course.courseid} style={{ marginBottom: '1rem' }}>
              <strong>Name:</strong> {course.coursename} <br />
              <strong>Code:</strong> {course.coursecode} <br />
              <strong>Faculty ID:</strong> {course.facultyid} <br />
              <strong>Max Students:</strong> {course.maxstudents}
            </li>
          ))}
        </ul>
        <div style={{ marginTop: '1rem' }}>
          <label>
            Student ID:
            <input
              type="text"
              value={studentId}
              onChange={e => setStudentId(e.target.value)}
              style={{
                marginLeft: '0.5rem',
                padding: '0.5rem',
                borderRadius: '6px',
                border: '1px solid #bfc9d4',
                fontSize: '1rem',
                width: '60%'
              }}
            />
          </label>
          {error && <p style={{ color: 'red', margin: 0 }}>{error}</p>}
        </div>
        <button
          type="submit"
          style={{
            width: '100%',
            padding: '0.75rem',
            borderRadius: '6px',
            border: 'none',
            background: 'linear-gradient(90deg, #43c6ac 0%, #f8ffae 100%)',
            color: '#333',
            fontWeight: 'bold',
            fontSize: '1rem',
            cursor: 'pointer',
            boxShadow: '0 2px 8px rgba(67,198,172,0.08)',
            marginTop: '1rem',
            transition: 'background 0.3s'
          }}
        >
          Confirm Registration
        </button>
      </form>
    </div>
  );
};

export default CourseRegister;
