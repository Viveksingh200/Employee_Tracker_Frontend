import API from "./api";

export const getTasks = async () => {
    const res = await API.get("/tasks/get-tasks");
    return res.data;
};

export const createTask = async (data) => {
    const res = await API.post("/tasks/create-tasks",data);
    return res.data;
};

export const updateTask = async (id , data) => {
    const res = await API.put(`/tasks/update-task/${id}`, data);
    return res.data;
};

export const deleteTask = async (id) => {
    const res = await API.delete(`/tasks/delete-task/${id}`);
    return res.data;
}