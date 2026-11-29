import rss from "@astrojs/rss";
import { getNewsletterFeedItems } from "../../utils/feed-items";

export async function GET(context: { site: URL | undefined }) {
  return rss({
    title: "Dan Ferg | Newsletters",
    description:
      "Archived 2022 newsletters from the projects and experiments Dan Ferg built in public.",
    site: context.site || new URL("https://danferg.com"),
    items: await getNewsletterFeedItems(),
    customData: "<language>en-AU</language>",
    trailingSlash: false,
  });
}
