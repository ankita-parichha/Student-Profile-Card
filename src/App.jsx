import "./App.css";

function App() {
  return (
    <div className="container">
      <h1>Student Profile Cards</h1>

      <div className="card">
        <img
          src="https://via.placeholder.com/120"
          alt="student"
        />
        <h2>John Doe</h2>
        <p>Roll No: 101</p>
        <p>Course: React</p>
        <p>Email: john@gmail.com</p>
      </div>

      <div className="card">
        <img
          src="https://via.placeholder.com/120"
          alt="student"
        />
        <h2>Ankita Parichha</h2>
        <p>Roll No: 102</p>
        <p>Course: Angular</p>
        <p>Email: ankita@gmail.com</p>
      </div>

      <div className="card">
        <img
          src="https://via.placeholder.com/120"
          alt="student"
        />
        <h2>Rahul Kumar</h2>
        <p>Roll No: 103</p>
        <p>Course: JavaScript</p>
        <p>Email: rahul@gmail.com</p>
      </div>
    </div>
  );
}

export default App;