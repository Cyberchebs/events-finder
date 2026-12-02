"use client";

import { useMemo, useState } from "react";
import { LoaderCircle } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { BottomTabBar } from "@/components/layout/BottomTabBar";
import { EventCard } from "@/components/discover/EventCard";
import { CompactResultRow } from "@/components/discover/CompactResultRow";
import { DiscoverSearchBar } from "@/components/discover/DiscoverSearchBar";
import { CategoryChips } from "@/components/discover/CategoryChips";
import { CategorySidebar } from "@/components/discover/CategorySidebar";
import { EmptyState } from "@/components/discover/EmptyState";
import { DiscoverLoadingState } from "@/components/discover/DiscoverLoadingState";
import { usePublishedEvents } from "@/components/discover/usePublishedEvents";
import { EVENT_CATEGORIES } from "@/lib/constants";
import { getEventCardData } from "@/lib/event-display";
import type { PublicEventFeed } from "@/types/events";

type Props = {
  initialFeed: PublicEventFeed | null;
};

const CATEGORY_NAMES = ["All", ...EVENT_CATEGORIES];

export function DiscoverPageClient({ initialFeed }: Props) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [locationQuery, setLocationQuery] = useState("");
  const { data, error, isFetching, isPending, refetch } = usePublishedEvents(initialFeed);

  const filteredEvents = useMemo(() => {
    if (!data) {
      return [];
    }
    const query = searchQuery.trim().toLocaleLowerCase();
    const location = locationQuery.trim().toLocaleLowerCase();

    return data.events
      .filter((event) => {
        if (
          location &&
          ![event.venue_address ?? "", event.city ?? ""].some((field) =>
            field.toLocaleLowerCase().includes(location),
          )
        ) {
          return false;
        }
        if (selectedCategory !== "All" && event.category !== selectedCategory) {
          return false;
        }
        if (!query) {
          return true;
        }

        return [
          event.title,
          event.description ?? "",
          event.venue_address ?? "",
          event.city ?? "",
          event.category,
        ].some((field) => field.toLocaleLowerCase().includes(query));
      })
      .map((event) => getEventCardData(event, data.serverNow));
  }, [data, searchQuery, locationQuery, selectedCategory]);

  const handleCategorySelection = (category: string) => {
    if (category !== selectedCategory) {
      setSelectedCategory(category);
    }
  };

  const handleResetFilters = () => {
    setLocationQuery("");
    handleCategorySelection("All");
    setSearchQuery("");
  };

  const isSearchActive =
    searchQuery.trim().length > 0 || locationQuery.trim().length > 0;

  return (
    <div className="flex min-h-screen flex-col bg-background text-ink">
      <Navbar currentPath="/" />

      <main className="mx-auto w-full max-w-[1240px] flex-1 px-4 py-5 pb-24 sm:px-6 md:py-8 md:pb-12">
        <header className="mb-5">
          <p className="text-[9px] font-extrabold uppercase tracking-[0.16em] text-ink-3 md:text-[10px]">
            Built for the good times
          </p>
          <h1 className="mt-1 text-[22px] font-extrabold tracking-tight text-ink md:text-[24px]">
            <span className="md:hidden">Discover</span>
            <span className="hidden md:inline">Discover your next good time.</span>
          </h1>
          <p className="mt-1 text-[12px] font-medium text-ink-2 md:text-[13px]">
            Discover unforgettable experiences across Nigeria.
          </p>
        </header>

        <div className="mb-5">
          <DiscoverSearchBar
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            locationQuery={locationQuery}
            onLocationChange={setLocationQuery}
          />
        </div>

        <div className="md:flex md:gap-8">
          <div className="hidden md:block">
            <CategorySidebar
              selectedCategory={selectedCategory}
              onSelectCategory={handleCategorySelection}
            />
          </div>

          <div className="min-w-0 flex-1">
            <div className="mb-3 md:hidden">
              <CategoryChips
                categories={CATEGORY_NAMES}
                selectedCategory={selectedCategory}
                onSelectCategory={handleCategorySelection}
              />
            </div>

            <section>
              {!isSearchActive && !isPending && !error ? (
                <div className="mb-3 flex items-center justify-between gap-3">
                  <h2 className="text-[16px] font-extrabold tracking-tight text-ink md:text-[19px]">
                    Events across Nigeria
                  </h2>
                  <span className="text-[11px] font-bold text-brand">
                    {filteredEvents.length} {filteredEvents.length === 1 ? "event" : "events"}
                  </span>
                </div>
              ) : null}

              {isPending ? (
                <DiscoverLoadingState />
              ) : error ? (
                <div className="flex min-h-[300px] flex-col items-center justify-center gap-3 text-center">
                  <p className="text-[13px] font-semibold text-ink-2" role="alert">
                    Events could not be loaded. Check your connection and try again.
                  </p>
                  <button
                    aria-busy={isFetching}
                    className="inline-flex items-center gap-2 rounded-lg border border-line-2 bg-surface px-4 py-2 text-[12px] font-bold text-ink transition-colors hover:bg-surface-2 disabled:cursor-wait disabled:opacity-60"
                    disabled={isFetching}
                    onClick={() => void refetch()}
                    type="button"
                  >
                    {isFetching ? (
                      <>
                        <LoaderCircle aria-hidden="true" className="h-4 w-4 animate-spin" />
                        Trying again…
                      </>
                    ) : "Try again"}
                  </button>
                </div>
              ) : filteredEvents.length === 0 ? (
                <EmptyState
                  cityName={locationQuery.trim() || "Nigeria"}
                  onReset={handleResetFilters}
                />
              ) : isSearchActive ? (
                <>
                  <p className="mb-3 text-[11.5px] font-semibold text-ink-3">
                    {filteredEvents.length} result
                    {filteredEvents.length === 1 ? "" : "s"}
                    {locationQuery.trim() ? ` in ${locationQuery.trim()}` : " across Nigeria"}
                  </p>
                  <div className="max-w-3xl space-y-2.5">
                    {filteredEvents.map((event) => (
                      <CompactResultRow event={event} key={event.id} />
                    ))}
                  </div>
                </>
              ) : (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {filteredEvents.map((event) => (
                    <EventCard event={event} key={event.id} />
                  ))}
                </div>
              )}
            </section>
          </div>
        </div>
      </main>

      <BottomTabBar currentTab="discover" />
    </div>
  );
}
