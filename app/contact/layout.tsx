import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Contact | Caitlyne Corry",
  description:
    "Writing and editorial collaborations, speaking engagements, consulting, educational opportunities, and private engagements. Send Caitlyne a note.",
  path: "/contact",
});

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
