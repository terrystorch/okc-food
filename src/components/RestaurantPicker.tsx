"use client";

import { useState, useMemo } from "react";
import { Shuffle, TreePine } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { RestaurantCard } from "@/components/RestaurantCard";
import { curatedRestaurants, CUISINES, VIBES, NEIGHBORHOODS, type Restaurant, type Cuisine, type Vibe, type Neighborhood, type PriceRange } from "@/data/restaurants";

interface Filters {
  cuisines: Cuisine[];
  vibes: Vibe[];
  neighborhoods: Neighborhood[];
  prices: PriceRange[];
  patioOnly: boolean;
}

const defaultFilters: Filters = {
  cuisines: [],
  vibes: [],
  neighborhoods: [],
  prices: [],
  patioOnly: false,
};

const PRICES: { value: PriceRange; label: string }[] = [
  { value: "$", label: "$" },
  { value: "$$", label: "$$" },
  { value: "$$$", label: "$$$" },
  { value: "$$$$", label: "$$$$" },
];

function toggle<T>(arr: T[], val: T): T[] {
  return arr.includes(val) ? arr.filter((x) => x !== val) : [...arr, val];
}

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

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={`px-3 py-2 rounded-full border text-sm font-medium transition-all ${
        active
          ? "bg-foreground text-background border-foreground"
          : "border-border bg-background hover:border-foreground/40"
      }`}
    >
      {children}
    </button>
  );
}

export function RestaurantPicker() {
  const [filters, setFilters] = useState<Filters>(defaultFilters);
  const [picked, setPicked] = useState<Restaurant | null>(null);

  const results = useMemo(() => applyFilters(curatedRestaurants, filters), [filters]);

  const hasFilters =
    filters.cuisines.length > 0 ||
    filters.vibes.length > 0 ||
    filters.neighborhoods.length > 0 ||
    filters.prices.length > 0 ||
    filters.patioOnly;

  function pickRandom() {
    if (!results.length) return;
    const r = results[Math.floor(Math.random() * results.length)];
    setPicked(r);
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="px-4 pt-8 pb-2 max-w-md mx-auto">
        <h1 className="font-bold text-2xl">OKC Food 🌮</h1>
        <p className="text-sm text-muted-foreground">Terry &amp; Robin's picks</p>
      </header>

      <main className="px-4 pb-12 max-w-md mx-auto space-y-6">

        {/* Filter card */}
        <div className="rounded-2xl border bg-card p-4 space-y-5 shadow-sm">

          {/* Vibe */}
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Vibe</p>
            <div className="flex flex-wrap gap-2">
              {VIBES.map((v) => (
                <Chip
                  key={v.value}
                  active={filters.vibes.includes(v.value)}
                  onClick={() => setFilters({ ...filters, vibes: toggle(filters.vibes, v.value) })}
                >
                  {v.emoji} {v.label}
                </Chip>
              ))}
            </div>
          </div>

          {/* Price */}
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Price</p>
            <div className="flex flex-wrap gap-2">
              {PRICES.map((p) => (
                <Chip
                  key={p.value}
                  active={filters.prices.includes(p.value)}
                  onClick={() => setFilters({ ...filters, prices: toggle(filters.prices, p.value) })}
                >
                  {p.label}
                </Chip>
              ))}
            </div>
          </div>

          {/* Cuisine */}
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Cuisine</p>
            <div className="flex flex-wrap gap-2">
              {CUISINES.map((c) => (
                <Chip
                  key={c.value}
                  active={filters.cuisines.includes(c.value)}
                  onClick={() => setFilters({ ...filters, cuisines: toggle(filters.cuisines, c.value) })}
                >
                  {c.label}
                </Chip>
              ))}
            </div>
          </div>

          {/* Neighborhood */}
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Neighborhood</p>
            <div className="flex flex-wrap gap-2">
              {NEIGHBORHOODS.map((n) => (
                <Chip
                  key={n.value}
                  active={filters.neighborhoods.includes(n.value)}
                  onClick={() => setFilters({ ...filters, neighborhoods: toggle(filters.neighborhoods, n.value) })}
                >
                  {n.label}
                </Chip>
              ))}
            </div>
          </div>

          {/* Patio */}
          <button
            onClick={() => setFilters({ ...filters, patioOnly: !filters.patioOnly })}
            className={`flex items-center gap-2 px-3 py-2 rounded-full border text-sm font-medium transition-all ${
              filters.patioOnly
                ? "bg-foreground text-background border-foreground"
                : "border-border bg-background hover:border-foreground/40"
            }`}
          >
            <TreePine className="w-4 h-4" />
            Patio only
          </button>

          {/* Actions */}
          <div className="flex gap-2 pt-1">
            <Button className="flex-1 gap-2" onClick={pickRandom} disabled={!results.length}>
              <Shuffle className="w-4 h-4" />
              Pick one for me
            </Button>
            {hasFilters && (
              <Button variant="outline" onClick={() => { setFilters(defaultFilters); setPicked(null); }}>
                Clear
              </Button>
            )}
          </div>
        </div>

        {/* Random pick */}
        {picked && (
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">🎲 Tonight's pick</p>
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

        {/* Results */}
        <div className="space-y-3">
          <p className="text-sm text-muted-foreground">
            {results.length} {results.length === 1 ? "spot" : "spots"}
            {hasFilters ? " match your filters" : ""}
          </p>

          {results.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              <p className="text-4xl mb-3">🤷</p>
              <p className="font-medium">No restaurants match</p>
              <p className="text-sm mt-1">Try loosening the filters</p>
            </div>
          ) : (
            results.map((r) => <RestaurantCard key={r.id} restaurant={r} />)
          )}
        </div>
      </main>
    </div>
  );
}
