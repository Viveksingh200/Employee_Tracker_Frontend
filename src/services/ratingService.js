import API from "./api";

//  Get all ratings
export const getRatings = async () => {
  const res = await API.get("/ratings");
  return res.data;
};

//  Create rating
export const createRating = async (data) => {
  const res = await API.post("/ratings/create", data);
  return res.data;
};

//  Update rating
export const updateRating = async (id, data) => {
  const res = await API.put(`/ratings/update/${id}`, data);
  return res.data;
};

// Delete rating
export const deleteRating = async (id) => {
  const res = await API.delete(`/ratings/delete/${id}`);
  return res.data;
};

export const reviewModule = async (id, data) => {
  const res = await API.post(`/module/review/${id}`, data);
  return res.data;
};