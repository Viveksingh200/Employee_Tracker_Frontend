import API from "./api";

/* ================================
   GET USERS
================================ */
export const getUsers = async () => {
  const res = await API.get("/users/get-users");
  return res.data.users;
};

/* ================================
   CREATE USER (ADMIN)
================================ */
export const createUser = async (data) => {
  const res = await API.post("/users/create-user", data);
  return res.data;
};

/* ================================
   UPDATE OWN PROFILE (SETTINGS)
================================ */
export const updateProfile = async (data) => {
  const res = await API.put("/users/update-profile", data);
  return res.data;
};

/* ================================
   ADMIN UPDATE ANY USER
================================ */
export const updateUserByAdmin = async (id, data) => {
  const res = await API.put(`/users/update-user/${id}`, data);
  return res.data;
};

/* ================================
   DELETE USER (ADMIN)
================================ */
export const deleteUser = async (id) => {
  const res = await API.delete(`/users/delete-user/${id}`);
  return res.data;
};