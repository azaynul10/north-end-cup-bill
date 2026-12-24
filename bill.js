function bill(guests) {
  if (!Number.isSafeInteger(guests) || guests < 0) throw new RangeError("Invalid count");
  return guests <= 20 ? 0 : (guests - 20) * 250;
}
if (typeof module !== "undefined") module.exports = bill;
