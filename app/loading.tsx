import { DiscoverLoadingState } from "@/components/discover/DiscoverLoadingState";
import { Navbar } from "@/components/layout/Navbar";
import { BottomTabBar } from "@/components/layout/BottomTabBar";

export default function Loading() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-ink">
      <Navbar currentPath="/" />
      <main className="mx-auto w-full max-w-[1240px] flex-1 px-4 py-5 pb-24 sm:px-6 md:py-8 md:pb-12">
        <header className="mb-5">
          <div className="h-3 w-32 animate-pulse rounded-full bg-sunken" />
          <div className="mt-2 h-7 w-64 animate-pulse rounded-md bg-sunken md:h-8" />
          <div className="mt-2 h-4 w-72 max-w-full animate-pulse rounded-full bg-sunken" />
        </header>
        <div className="mb-5 grid grid-cols-1 gap-3 md:grid-cols-[minmax(0,1.35fr)_minmax(240px,0.9fr)]">
          <div className="order-2 h-10 animate-pulse rounded-lg border border-border bg-sunken md:order-1" />
          <div className="order-1 h-10 animate-pulse rounded-lg border border-border bg-sunken md:order-2" />
        </div>
        <div className="mb-5 flex gap-2 overflow-hidden md:hidden">
          {[0, 1, 2, 3, 4].map((item) => (
            <div className="h-8 w-20 shrink-0 animate-pulse rounded-full bg-sunken" key={item} />
          ))}
        </div>
        <div className="md:flex md:gap-8">
          <aside aria-hidden="true" className="hidden w-52 shrink-0 pr-4 pt-1 md:block">
            <div className="mb-3 h-3 w-32 animate-pulse rounded-full bg-sunken" />
            <div className="space-y-1">
              {Array.from({ length: 13 }, (_, item) => (
                <div className="h-9 animate-pulse rounded-lg bg-sunken" key={item} />
              ))}
            </div>
          </aside>
          <div className="min-w-0 flex-1">
            <DiscoverLoadingState />
          </div>
        </div>
      </main>
      <BottomTabBar currentTab="discover" />
    </div>
  );
}
