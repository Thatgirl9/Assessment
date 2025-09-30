export const CapitalandLowerCase = (s: string) => {
  return s.charAt(0).toUpperCase() + s.slice(1).toLowerCase();
}

export const AddComma = (n: string) => {
  return n.split(',', 2).join();
}

export const formatDate = (date: Date) => {
   const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = date.getFullYear();
  return `${year}-${month}-${day}`;
}