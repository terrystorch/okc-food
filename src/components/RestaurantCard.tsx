"use client";

import { MapPin, Phone, Globe, TreePine } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { type Restaurant, VIBES } from "@/data/restaurants";

interface Props {
  restaurant: Restaurant;
}

export function RestaurantCard({ restaurant: r }: Props) {
  const vibeLabels = r.vibes.map((v) => VIBES.find((x) => x.value === v)).filter(Boolean);

  return (
    <Card className="overflow-hidden active:scale-[0.98] transition-transform">
      <CardContent className="p-4 space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h2 className="font-bold text-lg leading-tight">{r.name}</h2>
            <p className="text-sm text-muted-foreground capitalize">
              {r.cuisine.join(" · ")}
            </p>
          </div>
          <span className="text-sm font-semibold shrink-0 mt-0.5">{r.price}</span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {vibeLabels.map((v) => (
            <Badge key={v!.value} variant="secondary" className="text-xs">
              {v!.emoji} {v!.label}
            </Badge>
          ))}
          {r.patio && (
            <Badge variant="secondary" className="text-xs gap-1">
              <TreePine className="w-3 h-3" />
              Patio
            </Badge>
          )}
        </div>

        <div className="space-y-1 text-sm text-muted-foreground">
          <div className="flex items-start gap-2">
            <MapPin className="w-4 h-4 shrink-0 mt-0.5" />
            <a
              href={`https://maps.apple.com/?q=${encodeURIComponent(r.address)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground underline-offset-2 hover:underline"
            >
              {r.address}
            </a>
          </div>
          {r.phone && (
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 shrink-0" />
              <a href={`tel:${r.phone}`} className="hover:text-foreground">{r.phone}</a>
            </div>
          )}
          {r.website && (
            <div className="flex items-center gap-2">
              <Globe className="w-4 h-4 shrink-0" />
              <a
                href={r.website}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-foreground underline-offset-2 hover:underline truncate"
              >
                {r.website.replace(/^https?:\/\//, "")}
              </a>
            </div>
          )}
        </div>

        {r.notes && (
          <p className="text-sm italic text-muted-foreground border-t pt-2">{r.notes}</p>
        )}
      </CardContent>
    </Card>
  );
}
