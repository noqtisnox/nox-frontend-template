import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<h1>Welcome to Hangout of Shame</h1>} />
      </Routes>
    </Router>
  );
}

export default App;
