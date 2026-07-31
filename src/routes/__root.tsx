import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { type ReactNode } from "react";

import { CartProvider } from "@/context/cart-context";
import { CartDrawer } from "@/components/cart/CartDrawer";
import appCss from "../styles.css?url";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-6">
      <div className="max-w-md text-center">
        <p className="eyebrow">Error 404</p>
        <h1 className="font-editorial mt-6 text-5xl text-foreground">Nothing here.</h1>
        <p className="mt-4 text-sm text-muted-foreground">
          The page you're looking for has quietly stepped away.
        </p>
        <div className="mt-10">
          <Link to="/" className="btn-ghost">
            Return home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-6">
      <div className="max-w-md text-center">
        <p className="eyebrow">Something interrupted</p>
        <h1 className="font-editorial mt-6 text-4xl text-foreground">This page didn't load.</h1>
        <p className="mt-4 text-sm text-muted-foreground">
          A brief pause. Try again, or find your way home.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-6">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="btn-ghost"
          >
            Try again
          </button>
          <a href="/" className="btn-ghost">
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "IMPLANTS — Ceramic Planters & Objects for Living" },
      {
        name: "description",
        content:
          "Premium ceramic planters and quiet objects for considered homes. Packed with care in Bareilly, India.",
      },
      { name: "author", content: "IMPLANTS" },
      { property: "og:title", content: "IMPLANTS — Ceramic Planters & Objects for Living" },
      {
        property: "og:description",
        content:
          "Ceramic planters & objects for living. Packed in Bareilly, shipped across India. All prices inclusive of GST.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "IMPLANTS — Ceramic Planters & Objects for Living" },
      {
        name: "twitter:description",
        content:
          "Premium ceramic planters for considered homes. Packed in Bareilly, shipped across India.",
      },
      {
        property: "og:image",
        content: "https://implants-vert.vercel.app/products/arka-urn/arka-urn-space-living.png",
      },
      {
        name: "twitter:image",
        content: "https://implants-vert.vercel.app/products/arka-urn/arka-urn-space-living.png",
      },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.svg?v=2", type: "image/svg+xml" },
      { rel: "icon", href: "/favicon.ico?v=2", sizes: "any" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png?v=2" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,300;9..144,400;9..144,500&family=Inter:wght@300;400;500;600&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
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
      <CartProvider>
        <Outlet />
        <CartDrawer />
      </CartProvider>
    </QueryClientProvider>
  );
}
