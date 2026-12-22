import { connection } from "next/server";

export async function CurrentDate() {
  await connection();
  const date = new Intl.DateTimeFormat("en-IN", {
    dateStyle: "full",
    timeZone: "Asia/Kolkata",
  }).format(new Date());

  return <time>{date}</time>;
}
