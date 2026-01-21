import React from "react";

import { Container, Card } from "react-bootstrap";

import AddTask from "./components/AddTask";
import ListTask from "./components/ListTask";

function App() {
  return (
    <Container className="mt-5">
      <Card className="p-4 shadow">
        <h2 className="text-center mb-4">Redux ToDo App</h2>
        <AddTask />
        <ListTask />
      </Card>
    </Container>
  );
}

export default App;
