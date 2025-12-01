import api from "./api";

const parseCompleted = (v) =>
  v === true || v === "true" || v === 1 || v === "1";

const fallbackTasks = [
  {
    id: "1",
    title: "Susun backlog mingguan",
    description: "Prioritaskan fitur dan bug untuk sprint berikutnya.",
    completed: false,
    category: "Planning",
    dueDate: "2024-12-18",
  },
  {
    id: "2",
    title: "Review UI Dashboard",
    description: "Cek konsistensi warna dan tipografi.",
    completed: true,
    category: "Design",
    dueDate: "2024-12-20",
  },
];

export async function getTasks(token) {
  try {
    const { data } = await api.get("/tasks", {
      headers: { Authorization: `Bearer ${token}` },
    });
    const list = data.tasks || data || [];
    return list.map((item) => ({
      id: item._id || item.id,
      title: item.title,
      description: item.description,
      completed: parseCompleted(item.completed),
      category: item.category,
      dueDate: item.dueDate || item.due_date || null,
    }));
  } catch (error) {
    console.error("getTasks error:", error);
    return fallbackTasks;
  }
}

export async function createTask(payload, token) {
  try {
    // normalize payload to include backend-friendly keys
    const body = {
      ...payload,
      // include snake_case for servers expecting `due_date`
      due_date: payload.dueDate || payload.due_date || null,
    };
    const { data } = await api.post("/tasks", body, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const task = data.task || data;
    return {
      id: task._id || task.id,
      title: task.title,
      description: task.description,
      completed: parseCompleted(task.completed),
      category: task.category,
      dueDate: task.dueDate || task.due_date || null,
    };
  } catch (error) {
    console.error("createTask error:", error);
    // Surface error to caller so UI can handle persistence failures explicitly
    throw error;
  }
}

export async function updateTask(id, payload, token) {
  try {
    const body = {
      ...payload,
      due_date: payload.dueDate || payload.due_date || null,
    };
    const { data } = await api.put(`/tasks/${id}`, body, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const task = data.task || data;
    return {
      id: task._id || task.id,
      title: task.title,
      description: task.description,
      completed: parseCompleted(task.completed),
      category: task.category,
      dueDate: task.dueDate || task.due_date || null,
    };
  } catch (error) {
    console.error("updateTask error:", error);
    return {
      id,
      title: payload.title,
      description: payload.description,
      completed: parseCompleted(payload.completed) ?? false,
      category: payload.category,
      dueDate: payload.dueDate,
    };
  }
}

export async function deleteTask(id, token) {
  try {
    await api.delete(`/tasks/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return true;
  } catch (error) {
    console.error("deleteTask error:", error);
    return true;
  }
}
