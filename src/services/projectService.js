import API from "./api";

export const getProjects = async () => {
    const res = await API.get("/project/get-projects");
    return res.data;
};

export const createProjects = async (data) => {
    const res = await API.post("/project/create-project", data);
    return res.data;
};

export const updateProjects = async (id, data) => {
    const res = await API.put(`/project/update-project/${id}`, data);
    return res.data;
};

export const deleteProject = async (id) => {
  const res = await API.delete(`/project/delete/${id}`);
  return res.data;
};

export const updateProjectStatus = async (id, status) => {
  const res = await API.patch(`/project/status/${id}`, { status });
  return res.data;
};