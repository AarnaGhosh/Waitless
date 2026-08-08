import FlipDigit from "./FlipDigit";

// Renders a token id like "OPD-014" with each character as an individual
// flip digit, so the whole token animates character-by-character on change.
export default function FlipToken({ tokenId, className = "" }) {
  return (
    <span className={`font-mono font-bold tabular-nums inline-flex ${className}`}>
      {tokenId.split("").map((ch, i) => (
        <FlipDigit key={i} digit={ch} />
      ))}
    </span>
  );
}
