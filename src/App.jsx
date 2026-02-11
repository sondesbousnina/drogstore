import React from 'react';
import { Card, Container } from 'react-bootstrap';
import Name from './Name';
import Price from './Price';
import Description from './Description';
import Image from './Image';

// Define your name here
const firstName = "Alex"; // Change to "" or null to test the fallback

function App() {
  return (
    <Container className="mt-5 d-flex flex-column align-items-center">
      {/* Product Card */}
      <Card style={{ width: '18rem', boxShadow: '0 10px 20px rgba(0,0,0,0.15)', border: 'none' }}>
        <Card.Body>
          <Image />
          <div className="mt-3">
            <Name />
            <Price />
            <Description />
          </div>
        </Card.Body>
      </Card>

      {/* Greeting Section */}
      <div className="mt-4 text-center">
        <h3>
          {firstName ? `Hello, ${firstName}!` : "Hello, there!"}
        </h3>
        
        {/* Conditional Rendering of Image */}
        {firstName && (
          <img 
            src="https://via.placeholder.com/50" 
            alt="Avatar" 
            className="rounded-circle mt-2"
          />
        )}
      </div>
    </Container>
  );
}

export default App;