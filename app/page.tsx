import { AuthHomeSection } from "@/components/auth/auth-home-section";

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8">
      <div className="max-w-4xl text-center">
        <h1 className="mb-6 text-5xl font-bold md:text-7xl">Shared Expenses</h1>
        <p className="mb-4 text-lg text-muted-foreground md:text-xl">
          Groups, fair splits, balances, and settlements — starting with sign-in.
        </p>
        <AuthHomeSection />
      </div>
    </main>
  );
}
