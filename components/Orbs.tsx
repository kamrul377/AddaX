/** Brand mark: two strangers as overlapping circles. They drift while searching. */
export default function Orbs({ searching = false, size = "h-16 w-16" }) {
  return (
    <span aria-hidden className="inline-flex">
      <span className={`orb bg-violet ${size} ${searching ? "seek-a" : ""}`} />
      <span className={`orb -ml-[25%] bg-blue ${size} ${searching ? "seek-b" : ""}`} />
    </span>
  );
}
