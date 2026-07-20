import { Card, CardContent } from "@/components/ui/card"

export default function Loading() {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-8">
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 py-12 editorial-gap:py-16">
        <div className="lg:col-span-7">
          <div className="h-5 w-24 bg-rule-light/30 rounded-sm mb-4 animate-pulse" />
          <div className="h-12 w-full bg-rule-light/30 rounded-sm mb-4 animate-pulse" />
          <div className="h-6 w-3/4 bg-rule-light/30 rounded-sm mb-2 animate-pulse" />
          <div className="h-6 w-1/2 bg-rule-light/30 rounded-sm mb-6 animate-pulse" />
          <div className="h-4 w-32 bg-rule-light/30 rounded-sm animate-pulse" />
        </div>
        <div className="lg:col-span-5">
          <div className="aspect-[4/3] bg-rule-light/20 rounded-sm animate-pulse" />
        </div>
      </section>

      <section className="border-t-2 border-rule py-12 editorial-gap:py-16">
        <div className="h-8 w-48 bg-rule-light/30 rounded-sm mb-8 animate-pulse" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <Card key={i}>
              <div className="aspect-[16/9] bg-rule-light/20 animate-pulse" />
              <CardContent className="p-4 space-y-3">
                <div className="h-5 w-full bg-rule-light/30 rounded-sm animate-pulse" />
                <div className="h-5 w-3/4 bg-rule-light/30 rounded-sm animate-pulse" />
                <div className="h-4 w-full bg-rule-light/30 rounded-sm animate-pulse" />
                <div className="h-4 w-1/2 bg-rule-light/30 rounded-sm animate-pulse" />
                <div className="h-3 w-24 bg-rule-light/30 rounded-sm animate-pulse" />
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </div>
  )
}
