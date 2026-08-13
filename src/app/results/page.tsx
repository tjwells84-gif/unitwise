import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

const mockResults = [
  {
    id: 1,
    title: "Huggies Little Movers Diapers, Size 4, 144 Count",
    retailer: "Amazon",
    totalPrice: 34.98,
    unitPrice: 0.243,
    unit: "per diaper",
    quantity: "144 diapers",
    rating: 4.8,
    isBest: true,
  },
  {
    id: 2,
    title: "Huggies Little Movers Diapers Size 4, 132 Count",
    retailer: "Walmart",
    totalPrice: 32.97,
    unitPrice: 0.25,
    unit: "per diaper",
    quantity: "132 diapers",
    rating: 4.7,
    isBest: false,
  },
  {
    id: 3,
    title: "Pampers Swaddlers Diapers Size 4, 150 Count",
    retailer: "Amazon",
    totalPrice: 39.98,
    unitPrice: 0.267,
    unit: "per diaper",
    quantity: "150 diapers",
    rating: 4.8,
    isBest: false,
  },
  {
    id: 4,
    title: "Parent's Choice Diapers Size 4, 160 Count",
    retailer: "Walmart",
    totalPrice: 29.88,
    unitPrice: 0.187,
    unit: "per diaper",
    quantity: "160 diapers",
    rating: 4.5,
    isBest: false,
  },
];

export default function ResultsPage() {
  // Sort by unit price (best first)
  const sorted = [...mockResults].sort((a, b) => a.unitPrice - b.unitPrice);

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-10">
        <div className="max-w-3xl mx-auto px-4 py-3 flex items-center gap-3">
          <Link href="/">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <div>
            <div className="font-medium">Results for “Huggies size 4”</div>
            <div className="text-sm text-muted-foreground">
              Sorted by unit price
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-3xl mx-auto px-4 py-6 space-y-4">
        {sorted.map((product, index) => (
          <Card
            key={product.id}
            className={
              index === 0
                ? "border-2 border-green-500 shadow-md"
                : "border"
            }
          >
            <CardContent className="p-4">
              <div className="flex gap-4">
                {/* Placeholder image */}
                <div className="w-20 h-20 bg-gray-100 rounded-md flex-shrink-0 flex items-center justify-center text-xs text-muted-foreground">
                  Image
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h2 className="font-medium text-sm leading-snug">
                      {product.title}
                    </h2>
                    {index === 0 && (
                      <Badge className="bg-green-600 hover:bg-green-600 shrink-0">
                        Best unit price
                      </Badge>
                    )}
                  </div>

                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="text-2xl font-bold tracking-tight">
                      ${product.unitPrice.toFixed(3)}
                    </span>
                    <span className="text-sm text-muted-foreground">
                      {product.unit}
                    </span>
                  </div>

                  <div className="mt-1 text-sm text-muted-foreground">
                    ${product.totalPrice.toFixed(2)} total · {product.quantity}
                  </div>

                  <div className="mt-3 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Badge variant="outline">{product.retailer}</Badge>
                      <span className="text-sm text-muted-foreground">
                        ★ {product.rating}
                      </span>
                    </div>

                    <Button size="sm">
                      View on {product.retailer}
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </main>
  );
}