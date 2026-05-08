import API from "@/services/api";

export const getWeeklyReport = async ({ employeeId, weekStart }) => {

  const response = await API.get(
    `/reports/weekly/${employeeId}?weekStart=${weekStart}`
  );

  return response.data;

};
