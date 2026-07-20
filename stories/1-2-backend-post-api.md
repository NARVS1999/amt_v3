## Parent

Epic 1 — Public Content Discovery (docs/epics.md#L146-L163)

## What to build

Build the Post model, public API endpoints, and database seeder that enable public-facing post pages. Create `Post` model, `PostController` with `index` (paginated list, 10 per page, newest first, published only) and `show` (single post by slug) actions, a `PostResource` for response formatting with pagination metadata per AD-4, and a `PostSeeder` that creates 5-10 sample published posts for development. Include PHPUnit feature tests covering pagination, ordering, 404 for drafts/missing slugs, and response shape.

## Acceptance criteria

- [ ] `GET /api/posts` returns paginated published posts (10 per page, newest first) with JSON structure matching AD-4
- [ ] `GET /api/posts/{slug}` returns a single published post by slug; returns 404 for drafts and non-existent slugs
- [ ] `PostSeeder` creates 5-10 sample published posts when seeded
- [ ] PHPUnit feature tests pass for both endpoints covering pagination, ordering, 404, and response shape

## Blocked by

None — scaffolding (story 1-1) is complete and migrations exist.
