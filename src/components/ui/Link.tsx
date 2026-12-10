import type { ComponentProps } from "react";

/** Plain anchor. Kept as a component so call sites read the same as before. */
export default function Link(props: ComponentProps<"a">) {
  return <a {...props} />;
}
