"use client";

import { useState, useMemo } from "react";
import { Shuffle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FilterSheet, defaultFilters, type Filters } from "@/components/FilterSheet";
import { RestaurantCard } from "@/components/RestaurantCard";
import { curatedRestaurants, type Restaurant } from "@/data/restaurants";

function applyFilters(restaurants: Restaurant[], filters: Filters): Restaurant[] {
  return restaurants.filter((r) => {
    if (filters.patioOnly && !r.patio) return false;
    if (filters.prices.length && !filters.prices.includes(r.price)) return false;
    if (filters.vibes.length && !filters.vibes.some((v) => r.vibes.includes(v))) return false;
    if (filters.cuisines.length && !filters.cuisines.some((c) => r.cuisine.includes(c))) return false;
    if (filters.neighborhoods.length && !filters.neighborhoods.includes(r.neighborhood)) return false;
    return true;
  });
}

export function RestaurantPicker() {
  const [filters, setFilters] = useState<Filters>(defaultFilters);
  const [picked, setPicked] = useState<Restaurant | null>(null);

  const results = useMemo(() => applyFilters(curatedRestaurants, filters), [filters]);

  function pickRandom() {
    if (!results.length) return;
    const r = results[Math.floor(Math.random() * results.length)];
    setPicked(r);
    setTimeout(() => {
      document.getElementById("picked-result")?.scrollIntoView({ behavior: "smooth" });
    }, 50);
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-background/80 backdrop-blur border-b px-4 py-3 flex items-center justify-between gap-3">
        <div>
          <h1 className="font-bold text-lg leading-none">OKC Food 🌮</h1>
          <p className="text-xs text-muted-foreground">Terry &amp; Robin's picks</p>
        </div>
        <div className="flex items-center gap-2">
          <FilterSheet filters={filters} onChange={setFilters} />
          <Button size="sm" onClick={pickRandom} disabled={!results.length} className="gap-2">
            <Shuffle className="w-4 h-4" />
            Pick one
          </Button>
        </div>
      </header>

      <main className="px-4 py-4 space-y-4 max-w-md mx-auto">
        {/* Random pick result */}
        {picked && (
          <div id="picked-result" className="space-y-2">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">🎲 Tonight's pick</p>
            <div className="ring-2 ring-foreground rounded-xl">
              <RestaurantCard restaurant={picked} />
            </div>
            <button
              onClick={() => setPicked(null)}
              className="text-xs text-muted-foreground underline underline-offset-2"
            >
              dismiss
            </button>
          </div>
        )}

        {/* Results count */}
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            {results.length} {results.length === 1 ? "spot" : "spots"}
          </p>
          {results.length === 0 && (
            <button
              onClick={() => setFilters(defaultFilters)}
              className="text-sm text-foreground underline underline-offset-2"
            >
              Clear filters
            </button>
          )}
        </div>

        {/* Restaurant list */}
        {results.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground">
            <p className="text-4xl mb-3">🤷</p>
            <p className="font-medium">No restaurants match your filters</p>
            <p className="text-sm mt-1">Try loosening the filters</p>
          </div>
        ) : (
          <div className="space-y-3">
            {results.map((r) => (
              <RestaurantCard key={r.id} restaurant={r} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
