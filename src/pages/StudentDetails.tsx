import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const StudentDetails = () => {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [roll, setRoll] = useState('');
  const [dept, setDept] = useState('');
  const [errors, setErrors] = useState<{ name?: string; roll?: string; dept?: string }>({});
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(true);
  }, []);

  const validate = () => {
    const newErrors: typeof errors = {};

    if (!name.trim()) {
      newErrors.name = "Name is required.";
    }

    if (!roll.trim()) {
      newErrors.roll = "Roll number is required.";
    } else if (!/^\d+$/.test(roll)) {
      newErrors.roll = "Roll number must be numeric.";
    }

    if (!dept.trim()) {
      newErrors.dept = "Department is required.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;

    try {
      const res = await fetch('https://localhost:7183/api/students', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, roll, dept })
      });
      if (!res.ok) throw new Error('Failed to save student');
      navigate('/courses', {
        state: { name, roll, dept }
      });
    } catch (err) {
      alert('Error saving student details');
    }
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
      <form
        style={{
          background: '#fff',
          padding: '2rem',
          borderRadius: '12px',
          boxShadow: '0 4px 24px rgba(0,0,0,0.08)',
          minWidth: '320px',
          opacity: visible ? 1 : 0,
          transform: visible ? 'translateY(0)' : 'translateY(40px)',
          transition: 'opacity 0.6s, transform 0.6s'
        }}
        onSubmit={e => { e.preventDefault(); handleSubmit(); }}
      >
        <h2 style={{ textAlign: 'center', marginBottom: '1.5rem', color: '#43c6ac' }}>Student Details</h2>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={e => setName(e.target.value)}
          style={{
            width: '100%',
            padding: '0.75rem',
            marginBottom: '0.5rem',
            borderRadius: '6px',
            border: '1px solid #bfc9d4',
            fontSize: '1rem'
          }}
        />
        {errors.name && <p style={{ color: 'red', margin: 0 }}>{errors.name}</p>}
        <input
          type="text"
          placeholder="Roll"
          value={roll}
          onChange={e => setRoll(e.target.value)}
          style={{
            width: '100%',
            padding: '0.75rem',
            marginBottom: '0.5rem',
            borderRadius: '6px',
            border: '1px solid #bfc9d4',
            fontSize: '1rem'
          }}
        />
        {errors.roll && <p style={{ color: 'red', margin: 0 }}>{errors.roll}</p>}
        <input
          type="text"
          placeholder="Dept"
          value={dept}
          onChange={e => setDept(e.target.value)}
          style={{
            width: '100%',
            padding: '0.75rem',
            marginBottom: '0.5rem',
            borderRadius: '6px',
            border: '1px solid #bfc9d4',
            fontSize: '1rem'
          }}
        />
        {errors.dept && <p style={{ color: 'red', margin: 0 }}>{errors.dept}</p>}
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
          Submit
        </button>
      </form>
    </div>
  );
};

export default StudentDetails;