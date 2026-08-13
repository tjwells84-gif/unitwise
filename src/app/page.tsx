import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Search } from "lucide-react";
import Link from "next/link";

const categories = [
  "Diapers",
  "Paper Towels",
  "Laundry Detergent",
  "Toilet Paper",
  "Baby Wipes",
  "Trash Bags",
  "Coffee",
  "Protein Powder",
];

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b">
        <div className="max-w-3xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="text-xl font-semibold tracking-tight">
            True Unit Price
          </div>
          <div className="text-sm text-muted-foreground">Compare smarter</div>
        </div>
      </header>

      {/* Hero + Search */}
      <section className="max-w-3xl mx-auto px-4 pt-16 pb-10 text-center">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-900 mb-3">
          Find the real cheapest option
        </h1>
        <p className="text-lg text-muted-foreground mb-8">
          Compare unit prices across Amazon and Walmart instantly
        </p>

        <div className="flex gap-2 max-w-xl mx-auto">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search products (e.g. Huggies size 4, Bounty paper towels)"
              className="pl-10 h-12 text-base"
            />
          </div>
          <Link href="/results?category=Diapers">
            <Button size="lg" className="h-12 px-6">
              Search
            </Button>
          </Link>
        </div>
      </section>

      {/* Category chips */}
      <section className="max-w-3xl mx-auto px-4 pb-16">
        <p className="text-sm font-medium text-muted-foreground mb-3 text-center">
          Popular categories
        </p>
        <div className="flex flex-wrap justify-center gap-2">
          {categories.map((category) => (
            <Link
              key={category}
              href={`/results?category=${encodeURIComponent(category)}`}
            >
              <Badge
                variant="secondary"
                className="px-4 py-2 text-sm cursor-pointer hover:bg-secondary/80"
              >
                {category}
              </Badge>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}