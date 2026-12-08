import {
  localeMetadata,
  RootDocument,
  viewport as rootViewport,
} from "@/components/root-document";

export const metadata = localeMetadata("ms");
export const viewport = rootViewport;

export default function MalayLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <RootDocument locale="ms">{children}</RootDocument>;
}
