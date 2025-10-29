export const formatDate = (isoDate) => {
  if (!isoDate) return "";

  const date = new Date(isoDate);
  if (isNaN(date)) return "";

  const options = {
    year: "numeric",
    month: "short", // "Oct"
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  };

  return date.toLocaleString("en-US", options);
};
