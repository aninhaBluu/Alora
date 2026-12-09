import path from "path";
import { buildConfig } from "payload";
import { postgresAdapter } from "@payloadcms/db-postgres";
import { mcpPlugin } from "@payloadcms/plugin-mcp";
import { pt as adminLanguage } from "@payloadcms/translations/languages/pt";
import { fileURLToPath } from "url";
import { Admins } from "./collections/Admins";
import { Media } from "./collections/Media";
import { Folders } from "./collections/Folders";
import { Tags } from "./collections/Tags";
import { Users } from "./collections/Users";
import { FeedMedia } from "./collections/FeedMedia";
import { FeedPosts } from "./collections/FeedPosts";
import { FeedComments } from "./collections/FeedComments";
import { FeedReactions } from "./collections/FeedReactions";
import { Orders } from "./collections/Orders";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

export default buildConfig({
  secret: process.env.PAYLOAD_SECRET as string,

  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URL as string,
    },
  }),

  admin: {
    user: Admins.slug,
    constrainWidth: true,
    dashboard: {
      widgets: [],
      defaultLayout: [
        { widgetSlug: "activity", width: "full" },
        { widgetSlug: "collections", width: "full" },
      ],
    },
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  i18n: {
    fallbackLanguage: "pt",
    supportedLanguages: { pt: adminLanguage },
  },
  collections: [
    Admins,
    Media,
    Folders,
    Tags,
    Users,
    FeedMedia,
    FeedPosts,
    FeedComments,
    FeedReactions,
    Orders,
  ],
  typescript: {
    outputFile: path.resolve(dirname, "payload-types.ts"),
  },
  localization: {
    locales: [{ code: "en", label: "English" }],
    fallback: true,
    defaultLocale: "en",
  },
  plugins: [mcpPlugin({})],
});
