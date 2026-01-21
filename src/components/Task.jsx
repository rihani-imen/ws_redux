import React, { useState } from "react";

import { Button, Card, Form } from "react-bootstrap";

import { useDispatch } from "react-redux";

import { FaCheck, FaEdit, FaSave } from "react-icons/fa";

import { toggleTask, editTask } from "../redux/tasksSlice";

const Task = ({ task }) => {
  const dispatch = useDispatch();
  const [edit, setEdit] = useState(false);
  const [text, setText] = useState(task.description);

  const saveEdit = () => {
    dispatch(editTask({ id: task.id, description: text }));
    setEdit(false);
  };

  return (
    <Card className="mb-2 shadow-sm">
      <Card.Body className="d-flex justify-content-between align-items-center">
        {edit ? (
          <Form.Control
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
        ) : (
          <span
            style={{
              textDecoration: task.isDone ? "line-through" : "none",
              fontWeight: "500"
            }}
          >
            {task.description}
          </span>
        )}

        <div className="d-flex gap-2">
          <Button
            variant={task.isDone ? "secondary" : "success"}
            size="sm"
            onClick={() => dispatch(toggleTask(task.id))}
          >
            <FaCheck />
          </Button>

          {edit ? (
            <Button variant="primary" size="sm" onClick={saveEdit}>
              <FaSave />
            </Button>
          ) : (
            <Button variant="warning" size="sm" onClick={() => setEdit(true)}>
              <FaEdit />
            </Button>
          )}
        </div>
      </Card.Body>
    </Card>
  );
};

export default Task;
