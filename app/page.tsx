import Site from "./site";
import { meta } from "./meta";
export const metadata = meta(0);
export default function Home() {
  return <Site i={0} />;
}
