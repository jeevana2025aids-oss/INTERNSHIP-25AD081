import { useState } from 'react';

export default function App() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [age, setAge] = useState('');
  const [course, setCourse] = useState('');
  const [submitted, setSubmitted] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted({ name, email, age, course });
    setName('');
    setEmail('');
    setAge('');
    setCourse('');
  };

  return (
    <div className="container">
      <h2>Student Input Form</h2>

      <form onSubmit={handleSubmit}>
        <label>
          Name
          <input
            type="text"
            placeholder="Enter student name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </label>

        <label>
          Email
          <input
            type="email"
            placeholder="Enter student email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </label>

        <label>
          Age
          <input
            type="number"
            placeholder="Enter student age"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            min="1"
            required
          />
        </label>

        <label>
          Course
          <input
            type="text"
            placeholder="Enter course"
            value={course}
            onChange={(e) => setCourse(e.target.value)}
            required
          />
        </label>

        <button type="submit">Submit</button>
      </form>

      {submitted && (
        <div className="result">
          <h3>Submitted Student</h3>
          <p><strong>Name:</strong> {submitted.name}</p>
          <p><strong>Email:</strong> {submitted.email}</p>
          <p><strong>Age:</strong> {submitted.age}</p>
          <p><strong>Course:</strong> {submitted.course}</p>
        </div>
      )}
    </div>
  );
}
