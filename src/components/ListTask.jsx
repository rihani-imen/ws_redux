import React from "react";

import { useDispatch, useSelector } from "react-redux";

import { ButtonGroup, Button } from "react-bootstrap";

import { setFilter } from "../redux/tasksSlice";

import Task from "./Task";

const ListTask = () => {
  const dispatch = useDispatch();
  const { tasks, filter } = useSelector(state => state.tasksState);

  const filteredTasks = tasks.filter(task => {
    if (filter === "done") return task.isDone;
    if (filter === "notDone") return !task.isDone;
    return true;
  });

  return (
    <>
      <ButtonGroup className="mb-3">
        <Button onClick={() => dispatch(setFilter("all"))}>Tous</Button>
        <Button onClick={() => dispatch(setFilter("done"))}>Faits</Button>
        <Button onClick={() => dispatch(setFilter("notDone"))}>Non faits</Button>
      </ButtonGroup>

      {filteredTasks.map(task => (
        <Task key={task.id} task={task} />
      ))}
    </>
  );
};

export default ListTask;
