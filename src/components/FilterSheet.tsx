"use client";

import { useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetFooter,
} from "@/components/ui/sheet";
import { CUISINES, VIBES, NEIGHBORHOODS, type Cuisine, type Vibe, type Neighborhood, type PriceRange } from "@/data/restaurants";

export interface Filters {
  cuisines: Cuisine[];
  vibes: Vibe[];
  neighborhoods: Neighborhood[];
  prices: PriceRange[];
  patioOnly: boolean;
}

export const defaultFilters: Filters = {
  cuisines: [],
  vibes: [],
  neighborhoods: [],
  prices: [],
  patioOnly: false,
};

const PRICES: PriceRange[] = ["$", "$$", "$$$", "$$$$"];

interface Props {
  filters: Filters;
  onChange: (f: Filters) => void;
}

function toggle<T>(arr: T[], val: T): T[] {
  return arr.includes(val) ? arr.filter((x) => x !== val) : [...arr, val];
}

export function FilterSheet({ filters, onChange }: Props) {
  const [draft, setDraft] = useState<Filters>(filters);
  const [open, setOpen] = useState(false);

  const activeCount =
    filters.cuisines.length +
    filters.vibes.length +
    filters.neighborhoods.length +
    filters.prices.length +
    (filters.patioOnly ? 1 : 0);

  function apply() {
    onChange(draft);
    setOpen(false);
  }

  function reset() {
    setDraft(defaultFilters);
  }

  return (
    <Sheet open={open} onOpenChange={(v) => { setOpen(v); if (v) setDraft(filters); }}>
      <SheetTrigger
        render={
          <Button variant="outline" size="sm" className="relative gap-2">
            <SlidersHorizontal className="w-4 h-4" />
            Filters
            {activeCount > 0 && (
              <Badge className="ml-1 h-5 w-5 p-0 flex items-center justify-center text-xs rounded-full">
                {activeCount}
              </Badge>
            )}
          </Button>
        }
      />
      <SheetContent side="bottom" className="max-h-[85vh] overflow-y-auto rounded-t-2xl">
        <SheetHeader>
          <SheetTitle>Filter Restaurants</SheetTitle>
        </SheetHeader>

        <div className="space-y-6 py-4">
          {/* Patio */}
          <div>
            <label className="flex items-center gap-3 cursor-pointer">
              <Checkbox
                checked={draft.patioOnly}
                onCheckedChange={(v) => setDraft({ ...draft, patioOnly: !!v })}
              />
              <span className="font-medium">Patio seating only 🌿</span>
            </label>
          </div>

          {/* Price */}
          <div>
            <p className="text-sm font-semibold text-muted-foreground mb-2">Price</p>
            <div className="flex gap-2 flex-wrap">
              {PRICES.map((p) => (
                <button
                  key={p}
                  onClick={() => setDraft({ ...draft, prices: toggle(draft.prices, p) })}
                  className={`px-3 py-1.5 rounded-full border text-sm font-medium transition-colors ${
                    draft.prices.includes(p)
                      ? "bg-foreground text-background border-foreground"
                      : "border-border hover:border-foreground"
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          {/* Vibe */}
          <div>
            <p className="text-sm font-semibold text-muted-foreground mb-2">Vibe</p>
            <div className="flex gap-2 flex-wrap">
              {VIBES.map((v) => (
                <button
                  key={v.value}
                  onClick={() => setDraft({ ...draft, vibes: toggle(draft.vibes, v.value) })}
                  className={`px-3 py-1.5 rounded-full border text-sm font-medium transition-colors ${
                    draft.vibes.includes(v.value)
                      ? "bg-foreground text-background border-foreground"
                      : "border-border hover:border-foreground"
                  }`}
                >
                  {v.emoji} {v.label}
                </button>
              ))}
            </div>
          </div>

          {/* Cuisine */}
          <div>
            <p className="text-sm font-semibold text-muted-foreground mb-2">Cuisine</p>
            <div className="flex gap-2 flex-wrap">
              {CUISINES.map((c) => (
                <button
                  key={c.value}
                  onClick={() => setDraft({ ...draft, cuisines: toggle(draft.cuisines, c.value) })}
                  className={`px-3 py-1.5 rounded-full border text-sm font-medium transition-colors ${
                    draft.cuisines.includes(c.value)
                      ? "bg-foreground text-background border-foreground"
                      : "border-border hover:border-foreground"
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          {/* Neighborhood */}
          <div>
            <p className="text-sm font-semibold text-muted-foreground mb-2">Neighborhood</p>
            <div className="flex gap-2 flex-wrap">
              {NEIGHBORHOODS.map((n) => (
                <button
                  key={n.value}
                  onClick={() => setDraft({ ...draft, neighborhoods: toggle(draft.neighborhoods, n.value) })}
                  className={`px-3 py-1.5 rounded-full border text-sm font-medium transition-colors ${
                    draft.neighborhoods.includes(n.value)
                      ? "bg-foreground text-background border-foreground"
                      : "border-border hover:border-foreground"
                  }`}
                >
                  {n.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <SheetFooter className="flex flex-row gap-3 pt-2 pb-4">
          <Button variant="outline" className="flex-1" onClick={reset}>
            Reset
          </Button>
          <Button className="flex-1" onClick={apply}>
            Show results
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}
