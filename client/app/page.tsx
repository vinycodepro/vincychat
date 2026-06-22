export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <h1 className="text-3xl font-bold">Welcome to Vincy</h1>
        <p className="mt-3 text-2xl">Your powerful chat experience.</p>
        <p className="mt-3 text-lg text-gray-500">Start a conversation and share the love worldwide.</p>
      </main>
    </div>
  );
}