/**
 * Formats a number into Indian Rupee currency format (e.g. ₹499)
 * @param {number} amount
 * @returns {string}
 */
export const formatCurrency = (amount) => {
  if (isNaN(amount) || amount === null || amount === undefined) return "₹0";
  return `₹${Math.round(amount).toLocaleString("en-IN")}`;
};

/**
 * Formats a date string or timestamp into readable format (e.g., "29 Aug 2026, 08:30 PM")
 * @param {string | Date} dateInput
 * @returns {string}
 */
export const formatDate = (dateInput) => {
  if (!dateInput) return "";
  const date = new Date(dateInput);
  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });
};

/**
 * Returns estimated delivery arrival time range (e.g., "30-40 mins")
 * @param {number} mins
 * @returns {string}
 */
export const formatDeliveryTime = (mins = 30) => {
  return `${mins} mins`;
};

/**
 * Generates a clean random Order ID (e.g. "TK-84920")
 * @returns {string}
 */
export const generateOrderId = () => {
  const randomNum = Math.floor(10000 + Math.random() * 90000);
  return `TK-${randomNum}`;
};
