import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Outlet, createRootRouteWithContext, HeadContent, Scripts } from "@tanstack/react-router";
import { type ReactNode } from "react";
import { Toaster } from "sonner";
import appCss from "../styles.css?url";
import { SITE, SITE_LINK } from "@/data/site";
import logo from "@/assets/logos";
import { NotFoundComponent, ErrorComponent } from "@/components/errors";

const ADSENSE_CLIENT = "ca-pub-9682293308540812";

function getSeo() {
  const tool = SITE?.tool ?? "Arcade";
  const name = SITE?.name ?? "STAF PRINT CENTER";
  const manager = SITE?.manager ?? name;
  const url = SITE_LINK?.arcadeUrl ?? "https://arcade.stafprint.com";
  const image = logo?.meta ?? "";

  return {
    tool,
    name,
    manager,
    url,
    image,
    title: `${tool} | Jeux Interactifs & Défis Design, Web et Prépresse - ${name}`,
    desc: `Plateforme de mini-jeux et défis technico-créatifs pour tester vos compétences en graphisme, prépresse, retouche d'image et création web avec ${name}.`,
  };
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => {
    const s = getSeo();

    return {
      meta: [
        { charSet: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1, maximum-scale=5" },
        { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" },
        { title: s.title },
        { name: "description", content: s.desc },
        { name: "author", content: s.manager },
        { name: "theme-color", content: "#F05020" },

        /* Open Graph / Facebook / WhatsApp */
        { property: "og:title", content: s.title },
        { property: "og:description", content: s.desc },
        { property: "og:type", content: "website" },
        { property: "og:site_name", content: `${s.tool} - ${s.name}` },
        { property: "og:logo", content: `${logo.mc}` },
        { property: "og:image", content: s.image },
        { property: "og:image:width", content: "1200" },
        { property: "og:image:height", content: "630" },
        { property: "og:image:alt", content: `${s.tool} - Hub de jeux et défis créatifs de ${s.name}` },
        { property: "og:url", content: s.url },
        { property: "og:locale", content: "fr_BJ" },

        /* Twitter / X */
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:image", content: s.image },
        { name: "twitter:title", content: s.title },
        { name: "twitter:description", content: s.desc },
        { name: "twitter:site", content: "@StafPrintCenter" },

        /* Google */
        { name: "google-site-verification", content: "OdKxHpVkBSxk0mj4vD4OTmZPdVi5pWzyCu4QPIMHy9A" },
        { name: "google-adsense-account", content: ADSENSE_CLIENT },
      ],
      links: [
        { rel: "canonical", href: s.url },
        { rel: "stylesheet", href: appCss },
        { rel: "preconnect", href: "https://fonts.googleapis.com" },
        { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
        {
          rel: "stylesheet",
          href: "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@300;400;500;600;700&display=swap",
        },
        { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
        { rel: "sitemap", type: "application/xml", href: "/sitemap.xml" },
      ],
      scripts: [
        /* Schéma WebApplication (GameApplication) */
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebApplication",
            "@id": `${s.url}/#webapp`,
            url: s.url,
            name: `${s.tool} - Hub Gamification`,
            applicationCategory: "GameApplication",
            operatingSystem: "All",
            description: s.desc,
            inLanguage: "fr-BJ",
            publisher: {
              "@type": "Organization",
              name: s.name,
              logo: { "@type": "ImageObject", url: s.image },
            },
          }),
        },
        {
          src: `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`,
          async: true,
          crossOrigin: "anonymous",
        },
      ],
    };
  },
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `window.adsbygoogle=window.adsbygoogle||[];window.adBreak=window.adConfig=function(o){window.adsbygoogle.push(o);};`,
          }}
        />
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
      <Toaster richColors position="top-right" closeButton />
    </QueryClientProvider>
  );
}
