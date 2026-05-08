import API from "./api";

export const loginUser = async (data) => {
  try {
    const response = await API.post("/auth/login", data);

    if (response.data.accessToken) {
      localStorage.setItem("accessToken", response.data.accessToken);
    }
    if(response.data.user){
      localStorage.setItem("user", JSON.stringify(response.data.user));
    }

    return response.data;
  } catch (error) {
    throw error.response?.data || { message: "Login failed" };
  }
};

export const logoutUser = async () => {
  try {
    await API.post("/auth/logout");
    localStorage.removeItem("accessToken");
  } catch (error) {
    throw error.response?.data || { message: "Logout failed" };
  }
};

export const refreshToken = async () => {
  try {
    const response = await API.post("/auth/refresh");
    return response.data;
  } catch (error) {
    throw error.response?.data || { message: "Refresh failed" };
  }
};