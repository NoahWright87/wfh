import { Footer, Text } from "@noahwright/design";
import { COPY } from "../content/copy";

const YEAR = new Date().getFullYear();

export default function SiteFooter() {
  return (
    <Footer
      bottom={<Text tone="muted">© {YEAR} WFH Activities. {COPY.site.footerTagline.text}</Text>}
    />
  );
}
