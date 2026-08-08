// Ticket/token id generation. Format: <DEPT PREFIX>-<3 digit sequence>, e.g. OPD-014.
export function generateTokenId(deptShortName, sequence) {
  const prefix = deptShortName.slice(0, 3).toUpperCase();
  const seq = String(sequence).padStart(3, "0");
  return `${prefix}-${seq}`;
}
