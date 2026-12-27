import { Heading, TextCarousel } from "@noahwright/design";
import { COPY } from "../content/copy";

const items = COPY.home.headingItems.text.split("\n");

/** The home page's big heading: a crossfading list of what the site has, then the fixed end. */
export default function HomeHeading() {
  return (
    <Heading level={1} align="center">
      <TextCarousel items={items} animation="crossfade" /> {COPY.home.headingSuffix.text}
    </Heading>
  );
}
