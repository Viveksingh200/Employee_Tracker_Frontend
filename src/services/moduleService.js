import API from "./api";

export const getModules = async() => {
const res = await API.get("/module/get-modules");
return res.data;
};

export const createModule = async (data) => {
    const res = await API.post("/module/create", data);
    return res.data;
};

export const updateModule = async (id, data) =>{
    const res = await API.put(`/module/update/${id}`, data);
    return res.data;
};

export const deleteModule = async (id) => {
    const res = await API.delete(`/module/delete/${id}`);
    return res.data;
};