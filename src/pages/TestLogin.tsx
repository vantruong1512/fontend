import React from 'react';

const TestLogin: React.FC = () => {
  const handleTestLogin = async () => {
    try {
      console.log('Testing login API...');
      const response = await fetch('http://localhost:8080/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: 'admin@ecinema.com',
          password: 'admin123'
        }),
      });

      console.log('Response status:', response.status);
      const data = await response.text();
      console.log('Response data:', data);
      
      if (response.ok) {
        alert('Login successful!');
      } else {
        alert(`Login failed: ${response.status} - ${data}`);
      }
    } catch (error) {
      console.error('Error:', error);
      alert(`Network error: ${error}`);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center">
      <div className="bg-gray-800 p-8 rounded-lg">
        <h1 className="text-white text-2xl mb-4">Test Login API</h1>
        <button
          onClick={handleTestLogin}
          className="bg-yellow-400 text-gray-900 px-4 py-2 rounded hover:bg-yellow-500"
        >
          Test Admin Login
        </button>
        <div className="mt-4 text-gray-400 text-sm">
          <p>Check browser console for details</p>
          <p>Admin: admin@ecinema.com / admin123</p>
        </div>
      </div>
    </div>
  );
};

export default TestLogin;