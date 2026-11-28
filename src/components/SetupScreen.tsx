/** Shown instead of the site in a production build without Supabase settings. */
export default function SetupScreen() {
  return (
    <div className="grid min-h-screen place-items-center bg-ivory p-6">
      <div className="card-soft max-w-md p-8 text-center">
        <h1 className="font-display text-3xl text-espresso">
          This website isn't connected to its database yet.
        </h1>
        <p className="mt-3 text-sm text-mocha-600">
          Site owner: add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to your hosting
          environment variables, then redeploy.
        </p>
      </div>
    </div>
  );
}
