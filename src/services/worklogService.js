import API from "./api";

export const getWorklogs = async () => {
  const res = await API.get("/worklog/list");
  return res.data.logs;
};

export const createWorklog = async (formData) => {
  const res = await API.post("/worklogs/create", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return res.data;
};

export const updateWorklog = async (id, formData) => {
  const res = await API.put(`/worklogs/edit/${id}`, formData);
  return res.data;
};

export const deleteWorklog = async (id) => {
  const res = await API.delete(`/worklogs/delete/${id}`);
  return res.data;
};
