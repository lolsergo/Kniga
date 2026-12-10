import { Notebook } from "@/components/notebook";
import { hints } from "@/content/hints";

export default function Home() {
  return <Notebook hints={hints} />;
}
