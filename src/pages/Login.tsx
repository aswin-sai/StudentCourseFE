import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const navigate = useNavigate();
    const [roll, setRoll] = useState('');
    const [visible, setVisible] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        setVisible(true);
    }, []);

    const handleLogin = async () => {
        setError('');
        try {
            const trimmedId = roll.trim();
            if (!trimmedId) {
                setError('Please enter your Student ID.');
                return;
            }
            console.log('Trying login with student ID:', trimmedId); // Debug log
            const res = await fetch(`https://localhost:7183/api/students/login/id/${trimmedId}`);
            if (!res) {
                setError('No response from backend. Is the API running?');
                return;
            }
            if (res.status === 404) {
                setError(`Student ID "${trimmedId}" not found. Please check and try again.`);
                return;
            }
            if (!res.ok) throw new Error('Login failed');
            const student = await res.json();
            navigate('/details', { state: { roll: student.roll, name: student.name, dept: student.dept, studentid: student.id } });
        } catch (err: any) {
            setError('Could not connect to backend. Check if the API is running and CORS is enabled.');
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
                onSubmit={e => { e.preventDefault(); handleLogin(); }}
            >
                <h2 style={{ textAlign: 'center', marginBottom: '1.5rem', color: '#43c6ac' }}>Login</h2>
                <input
                    type="text"
                    placeholder="Enter your Student ID"
                    value={roll}
                    onChange={e => setRoll(e.target.value)}
                    style={{
                        width: '100%',
                        padding: '0.75rem',
                        marginBottom: '1.5rem',
                        borderRadius: '6px',
                        border: '1px solid #bfc9d4',
                        fontSize: '1rem'
                    }}
                />
                {error && <p style={{ color: 'red', textAlign: 'center' }}>{error}</p>}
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
                        transition: 'background 0.3s'
                    }}
                >
                    Login
                </button>
            </form>
        </div>
    );
};

export default Login;