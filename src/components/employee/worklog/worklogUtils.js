// Used to control Edit button visibility 
// and will not aloow employee to add worklog after 5:30 PM


// isBefore530PM --> Controls Add Worklog button
export function isBefore530PM() {
  const now = new Date();

  const limit = new Date();
  limit.setHours(17, 30, 0);

  return now < limit;
}

// canEditWorklog --> Controls Edit button visibility
export function canEditWorklog(status) {
  const now = new Date();

  const limit = new Date();
  limit.setHours(17, 30, 0);

  // edit allowed only before 5:30 AND if status is Pending
  return now < limit && status === "Pending";
}