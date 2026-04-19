"use client";

import { useAuth0 } from "@auth0/auth0-react";
import { getAuth0ClientConfig, hasAuth0ClientConfig } from "@/lib/auth0-env";

function Auth0SetupHint() {
  return (
    <section
      className="mt-10 w-full max-w-lg rounded-lg border border-amber-500/40 bg-amber-500/10 p-6 text-left text-sm"
      aria-labelledby="auth0-setup-title"
    >
      <h2 id="auth0-setup-title" className="mb-2 font-semibold text-foreground">
        Auth0 is not configured in this build
      </h2>
      <p className="text-muted-foreground mb-3">
        Add the following to{" "}
        <code className="rounded bg-muted px-1.5 py-0.5 text-foreground">
          .env.local
        </code>{" "}
        (then restart <code className="rounded bg-muted px-1 py-0.5">npm run dev</code>
        ):
      </p>
      <pre className="overflow-x-auto rounded-md bg-muted p-3 text-xs leading-relaxed">
        {`NEXT_PUBLIC_AUTH0_DOMAIN=dev-8w0ififr11a2qku8.us.auth0.com
NEXT_PUBLIC_AUTH0_CLIENT_ID=your_spa_client_id
NEXT_PUBLIC_APP_BASE_URL=http://localhost:3000`}
      </pre>
      <p className="mt-3 text-muted-foreground">
        In the Auth0 dashboard, set <strong>Allowed Callback URLs</strong>,{" "}
        <strong>Allowed Logout URLs</strong>, and <strong>Allowed Web Origins</strong>{" "}
        to the same value as <code className="rounded bg-muted px-1">NEXT_PUBLIC_APP_BASE_URL</code>{" "}
        (for local dev, typically <code className="rounded bg-muted px-1">http://localhost:3000</code>
        ).
      </p>
    </section>
  );
}

function AuthControls() {
  const {
    isLoading,
    isAuthenticated,
    error,
    loginWithRedirect,
    logout,
    user,
  } = useAuth0();

  const appBaseUrl = getAuth0ClientConfig()?.appBaseUrl;

  const login = () => loginWithRedirect();

  const signup = () =>
    loginWithRedirect({
      authorizationParams: { screen_hint: "signup" },
    });

  const handleLogout = () => {
    if (!appBaseUrl) return;
    logout({ logoutParams: { returnTo: appBaseUrl } });
  };

  if (isLoading) {
    return (
      <p className="mt-8 text-muted-foreground" role="status">
        Checking session…
      </p>
    );
  }

  if (isAuthenticated && user) {
    return (
      <div className="mt-10 w-full max-w-lg text-left">
        <p className="mb-2 text-sm text-muted-foreground">
          Signed in as{" "}
          <span className="font-medium text-foreground">
            {user.email ?? user.name ?? user.sub}
          </span>
        </p>
        <h2 className="mb-2 text-lg font-semibold">User profile</h2>
        <pre className="mb-4 max-h-64 overflow-auto rounded-md border bg-muted p-3 text-xs">
          {JSON.stringify(user, null, 2)}
        </pre>
        <button
          type="button"
          onClick={handleLogout}
          className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90"
        >
          Log out
        </button>
      </div>
    );
  }

  return (
    <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
      {error ? (
        <p className="w-full text-sm text-destructive" role="alert">
          {error.message}
        </p>
      ) : null}
      <button
        type="button"
        onClick={signup}
        className="rounded-md border border-input bg-background px-4 py-2 text-sm font-medium hover:bg-accent"
      >
        Sign up
      </button>
      <button
        type="button"
        onClick={login}
        className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90"
      >
        Log in
      </button>
    </div>
  );
}

export function AuthHomeSection() {
  if (!hasAuth0ClientConfig()) {
    return <Auth0SetupHint />;
  }

  return <AuthControls />;
}
