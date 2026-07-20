import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"

export default function Home() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-8">
      <section className="mb-12">
        <Badge variant="published" className="mb-4">Lead Story</Badge>
        <h1 className="font-heading text-display-lg font-black tracking-tight text-ink leading-none mb-4">
          The Woodblock Dispatch
        </h1>
        <p className="font-serif text-body-lg text-ink-light max-w-3xl">
          A modern press room for the digital age. Built with the spirit of
          old-world journalism and the precision of Japanese editorial design.
        </p>
      </section>

      <section className="mb-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Button Variants</CardTitle>
            <CardDescription>Primary, secondary, and danger styles</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-3">
            <Button variant="primary">Publish</Button>
            <Button variant="secondary">Save Draft</Button>
            <Button variant="danger">Delete</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Form Elements</CardTitle>
            <CardDescription>Input fields and controls</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Input placeholder="Search dispatches..." />
            <Input placeholder="Email address" type="email" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Badges</CardTitle>
            <CardDescription>Status indicators</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            <Badge variant="published">Published</Badge>
            <Badge variant="draft">Draft</Badge>
            <Badge variant="outline">Archived</Badge>
          </CardContent>
        </Card>
      </section>

      <section className="mb-12">
        <h2 className="font-heading text-display-md font-black tracking-tight text-ink mb-6">
          Recent Dispatches
        </h2>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Title</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Author</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell className="font-serif">The Future of Print</TableCell>
              <TableCell><Badge variant="published">Published</Badge></TableCell>
              <TableCell className="font-ui text-caption">Jul 20, 2026</TableCell>
              <TableCell className="font-ui text-caption">Editor</TableCell>
            </TableRow>
            <TableRow>
              <TableCell className="font-serif">Digital Horizons</TableCell>
              <TableCell><Badge variant="draft">Draft</Badge></TableCell>
              <TableCell className="font-ui text-caption">Jul 19, 2026</TableCell>
              <TableCell className="font-ui text-caption">Staff</TableCell>
            </TableRow>
            <TableRow>
              <TableCell className="font-serif">Type &amp; Temper</TableCell>
              <TableCell><Badge variant="published">Published</Badge></TableCell>
              <TableCell className="font-ui text-caption">Jul 18, 2026</TableCell>
              <TableCell className="font-ui text-caption">Reporter</TableCell>
            </TableRow>
          </TableBody>
        </Table>
        <div className="mt-6">
          <Pagination>
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious href="#" />
              </PaginationItem>
              <PaginationItem>
                <PaginationLink href="#" isActive>1</PaginationLink>
              </PaginationItem>
              <PaginationItem>
                <PaginationLink href="#">2</PaginationLink>
              </PaginationItem>
              <PaginationItem>
                <PaginationLink href="#">3</PaginationLink>
              </PaginationItem>
              <PaginationItem>
                <PaginationEllipsis />
              </PaginationItem>
              <PaginationItem>
                <PaginationNext href="#" />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </div>
      </section>
    </div>
  )
}
