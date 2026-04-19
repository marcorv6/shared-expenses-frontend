"use client";

import { Auth0Provider } from "@auth0/auth0-react";
import { ThemeProvider } from "next-themes";
import { getAuth0ClientConfig } from "@/lib/auth0-env";

export function AppProviders({ children }: { children: React.ReactNode }) {
  const auth0 = getAuth0ClientConfig();

  const themed = (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      {children}
    </ThemeProvider>
  );

  if (!auth0) {
    return themed;
  }

  return (
    <Auth0Provider
      domain={auth0.domain}
      clientId={auth0.clientId}
      authorizationParams={{
        redirect_uri: auth0.appBaseUrl,
      }}
      useRefreshTokens
      cacheLocation="localstorage"
    >
      {themed}
    </Auth0Provider>
  );
}
