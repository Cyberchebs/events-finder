import { BottomTabBar } from "@/components/layout/BottomTabBar";
import { Navbar } from "@/components/layout/Navbar";

export default function Loading() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar currentPath="/e/loading" />
      <main className="mx-auto w-full max-w-[1000px] flex-1 px-4 py-5 pb-24 sm:px-6 md:py-8 md:pb-12">
        <div className="mb-4 h-4 w-32 animate-pulse rounded-full bg-sunken" />
        <div className="overflow-hidden rounded-2xl border border-border bg-surface">
          <div className="h-48 animate-pulse bg-sunken sm:h-64 md:h-80" />
          <div className="grid gap-7 p-4 md:grid-cols-[minmax(0,1fr)_320px] md:p-7">
            <div className="space-y-4">
              <div className="h-3 w-24 animate-pulse rounded-full bg-sunken" />
              <div className="h-8 w-4/5 animate-pulse rounded-md bg-sunken" />
              <div className="h-4 w-3/5 animate-pulse rounded-full bg-sunken" />
              <div className="h-4 w-2/5 animate-pulse rounded-full bg-sunken" />
              <div className="mt-7 border-t border-border pt-5">
                <div className="h-5 w-32 animate-pulse rounded-md bg-sunken" />
                <div className="mt-3 aspect-[16/9] animate-pulse rounded-xl bg-sunken" />
              </div>
            </div>
            <div className="h-fit rounded-xl border border-border bg-surface-2 p-4">
              <div className="h-5 w-20 animate-pulse rounded-md bg-sunken" />
              <div className="mt-3 space-y-2.5">
                {[0, 1, 2].map((item) => (
                  <div className="h-[58px] animate-pulse rounded-lg border border-border bg-sunken" key={item} />
                ))}
              </div>
              <div className="mt-4 h-11 animate-pulse rounded-md bg-sunken" />
            </div>
          </div>
        </div>
      </main>
      <BottomTabBar currentTab="discover" />
    </div>
  );
}
