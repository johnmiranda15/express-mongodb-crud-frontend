import { render, screen } from "@testing-library/react";
import { TaskContext } from "../context/TaskContext";
import HomePage from "../pages/HomePage";

describe("HomePage Component", () => {
  test("muestra 'No tasks yet' cuando no hay tareas", () => {
    render(
      <TaskContext.Provider value={{ tasks: [] }}>
        <HomePage />
      </TaskContext.Provider>
    );

    expect(screen.getByText(/No tasks yet/i)).toBeInTheDocument();
  });

  test("renderiza las tareas cuando existen", () => {
    const mockTasks = [
      { _id: "1", title: "Tarea 1", description: "Desc 1", done: false },
      { _id: "2", title: "Tarea 2", description: "Desc 2", done: true },
    ];

    render(
      <TaskContext.Provider value={{ tasks: mockTasks }}>
        <HomePage />
      </TaskContext.Provider>
    );

    expect(screen.getByText("Tarea 1")).toBeInTheDocument();
    expect(screen.getByText("Tarea 2")).toBeInTheDocument();
  });

  test("renderiza el formulario TaskForm", () => {
    render(
      <TaskContext.Provider value={{ tasks: [] }}>
        <HomePage />
      </TaskContext.Provider>
    );

    expect(screen.getByText(/Add a Task/i)).toBeInTheDocument();
  });
});
