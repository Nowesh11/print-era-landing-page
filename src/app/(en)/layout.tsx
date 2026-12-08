import {
  localeMetadata,
  RootDocument,
  viewport as rootViewport,
} from "@/components/root-document";

export const metadata = localeMetadata("en");
export const viewport = rootViewport;

export default function EnglishLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <RootDocument locale="en">{children}</RootDocument>;
}
