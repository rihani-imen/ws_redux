import React, { useState } from "react";

import { Button, Form, InputGroup } from "react-bootstrap";

import { useDispatch } from "react-redux";

import { v4 as uuidv4 } from "uuid";

import { addTask } from "../redux/tasksSlice";

const AddTask = () => {
  const [text, setText] = useState("");
  const dispatch = useDispatch();

  const handleAdd = () => {
    if (text.trim()) {
      dispatch(addTask({
        id: uuidv4(),
        description: text,
        isDone: false,
      }));
      setText("");
    }
  };

  return (
    <InputGroup className="mb-3">
      <Form.Control
        placeholder="Ajouter une tâche..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <Button onClick={handleAdd}>Ajouter</Button>
    </InputGroup>
  );
};

export default AddTask;

