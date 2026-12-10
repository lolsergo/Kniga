export type StringSource = "literal" | "new" | "intern";

export function samePooledString(left: StringSource, right: StringSource) {
  return left !== "new" && right !== "new";
}
