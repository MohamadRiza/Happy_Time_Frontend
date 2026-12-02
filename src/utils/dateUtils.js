// src/utils/dateUtils.js
// Snowfall active from Dec 1st (12:01 AM) until Jan 3rd (11:59:59 PM)
export const isChristmasSeason = (now = new Date()) => {
  const year = now.getFullYear();

  // Dec 1 (12:01:00 AM) to Dec 31 (11:59:59.999 PM)
  const startDec = new Date(year, 11, 1, 0, 1, 0, 0); // Month is 0-indexed (11 = December)
  const endDec = new Date(year, 11, 31, 23, 59, 59, 999);

  // Jan 1 (12:00:00 AM) to Jan 3 (11:59:59.999 PM)
  const startJan = new Date(year, 0, 1, 0, 0, 0, 0); // 0 = January
  const endJan = new Date(year, 0, 3, 23, 59, 59, 999);

  const inDecRange = now >= startDec && now <= endDec;
  const inJanRange = now >= startJan && now <= endJan;

  return inDecRange || inJanRange;
};