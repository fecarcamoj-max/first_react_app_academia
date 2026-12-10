function TaskBoard() {
    const tasks = [
        { id: 1, title: "Aprender React", completed: true },
        { id: 2, title: "Practicar JSX", completed: false },
        { id: 3, title: "Crear componentes", completed: true },
        { id: 4, title: "Repasar props y state", completed: false },
    ];

    return (
        <>
            <hr />
            <h2>Task Board</h2>
            <ul>
                {tasks.map((task) => (
                    <li key={`task-${task.id}`}>
                        {task.title} -{" "}
                        {task.completed ? "Done" : "Pending"}
                    </li>
                ))}
            </ul>
            <hr />
        </>
    );
}

export default TaskBoard;
