// src/App.jsx
import React from 'react';
import Card from './components/Card';

const App = () => {
  return (
    <div>
      <Card>
        <h2>Card Title</h2>
        <p>This is some content inside the card.</p>
      </Card>

      <Card>
        <img src="" alt="placeholder" />
        <p>Image inside the card.</p>
      </Card>

      <Card>
        <button onClick={() => alert('Button inside card clicked!')}>Click Me</button>
      </Card>
    </div>
  );
};

export default App;
