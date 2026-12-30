import { notFound } from "next/navigation";

/** Any unknown path inside a language shows the not-found page. */
export default function CatchAll() {
  notFound();
}
