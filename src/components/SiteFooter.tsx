import { Footer, Link, Text } from "@noahwright/design";

export default function SiteFooter() {
  return (
    <Footer
      bottom={
        <Text tone="muted">
          © <Link href="https://noahwright.dev">Noah Wright</Link>
        </Text>
      }
    />
  );
}
