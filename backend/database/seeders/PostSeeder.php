<?php

namespace Database\Seeders;

use App\Models\Post;
use Illuminate\Database\Seeder;

class PostSeeder extends Seeder
{
    public function run(): void
    {
        $posts = [
            [
                'title' => 'The Art of Building Simple Things That Last',
                'slug' => 'the-art-of-building-simple-things-that-last',
                'body' => "<p>In an age of endless complexity, there is a quiet revolution taking place. Developers around the world are rediscovering the beauty of simplicity — choosing straightforward architecture, minimal dependencies, and code that any developer can understand at a glance.</p><p>This isn't about being lazy or cutting corners. It's about respecting the people who will maintain your code long after you've moved on to the next project. It's about building systems that can survive personnel changes, technology shifts, and the relentless march of time.</p><p>The most impactful software I've encountered shared a common trait: they did one thing well. They didn't try to be everything to everyone. They had clear boundaries, consistent patterns, and a philosophy that valued clarity over cleverness.</p><p>Simplicity is not about building less. It's about building what matters, and building it so well that it doesn't need to be rebuilt every two years. It's the hardest skill to master because it requires you to understand the problem deeply enough to know what can be left out.</p>",
                'status' => 'published',
                'featured_image' => null,
                'created_at' => now()->subDays(7),
            ],
            [
                'title' => 'Why We Chose Laravel Over the Alternatives',
                'slug' => 'why-we-chose-laravel-over-the-alternatives',
                'body' => "<p>When we sat down to choose a backend framework for SimpleCMS, we evaluated half a dozen options. Django, Rails, Express, FastAPI, Spring Boot — each has passionate advocates and legitimate strengths. But Laravel kept winning every round.</p><p>What tipped the scales was not any single feature, but the combination of rapid development velocity, built-in authentication via Sanctum, elegant ORM, and a mature ecosystem. Laravel 11's leaner skeleton meant we spent less time deleting boilerplate and more time building features.</p><p>The Eloquent ORM deserves special mention. After years of writing raw SQL and query builders in other frameworks, Eloquent feels like a breath of fresh air. Relationships are intuitive, eager loading is straightforward, and the query builder provides an escape hatch when you need raw power.</p><p>We don't regret the choice for a second. Laravel has been a reliable partner in bringing SimpleCMS to life.</p>",
                'status' => 'published',
                'featured_image' => null,
                'created_at' => now()->subDays(6),
            ],
            [
                'title' => 'Next.js 16: What\'s New and Why It Matters',
                'slug' => 'nextjs-16-whats-new-and-why-it-matters',
                'body' => "<p>Next.js 16 represents a significant leap forward for React-based web development. With improved server components, faster compilation via Turbopack, and enhanced image optimization, it's never been easier to build performant web applications.</p><p>The App Router, now mature and stable, provides intuitive file-based routing with nested layouts, loading states, and error boundaries. Server Components allow us to fetch data directly in the component without client-side waterfalls, dramatically improving perceived performance.</p><p>Image optimization deserves particular attention. The next/image component automatically serves WebP and AVIF formats, resizes images responsively, and lazy loads below-the-fold content. This translates to faster page loads and better Core Web Vitals scores.</p><p>For SimpleCMS, Next.js 16 provides the perfect foundation for our public pages, combining SEO-friendly server rendering with the developer experience of React.</p>",
                'status' => 'published',
                'featured_image' => null,
                'created_at' => now()->subDays(5),
            ],
            [
                'title' => 'Designing a Retro Newspaper Aesthetic for the Web',
                'slug' => 'designing-a-retro-newspaper-aesthetic-for-the-web',
                'body' => "<p>The visual identity of SimpleCMS draws inspiration from mid-century Japanese newspapers — a deliberate fusion of editorial density and disciplined restraint. The cream paper background, vermillion accent stamps, and strong horizontal rules create a reading experience that feels tactile and grounded.</p><p>Typography was the first decision we made. Playfair Display for headlines brings the authoritative weight of a newspaper masthead. Noto Serif for body text ensures comfortable reading during long sessions. Inter for UI elements provides a clean counterpoint to the editorial serifs.</p><p>The vermillion accent — inspired by traditional Japanese hanko seals — is used sparingly. It marks what matters: published badges, active navigation, hover states. Never more than 10% of the visual surface. This restraint is what gives the accent its power.</p><p>Dark mode presented an interesting challenge. Rather than inverting colors, we reinterpreted the palette with warm charcoal tones that preserve the cozy, editorial feel. The paper texture and seigaiha wave patterns carry over seamlessly.</p>",
                'status' => 'published',
                'featured_image' => null,
                'created_at' => now()->subDays(4),
            ],
            [
                'title' => 'RESTful API Design: Lessons from the Trenches',
                'slug' => 'restful-api-design-lessons-from-the-trenches',
                'body' => "<p>Designing a good API is harder than it looks. After building dozens of APIs over the years, we've settled on a set of principles that guide every endpoint we create. These aren't theoretical — they're scars from mistakes we've made and learned from.</p><p>Consistency is king. Every endpoint follows the same patterns: plural nouns for resources, consistent error formats, predictable pagination. When every endpoint behaves the way developers expect, your API becomes intuitive rather than something teams need to memorize.</p><p>Error responses deserve as much attention as success responses. A well-structured error message — with a clear message, field-level details, and a machine-readable code — can save hours of debugging. We follow the JSON:API error format because it's comprehensive without being verbose.</p><p>Versioning is a necessary evil. While we deferred API versioning for v1 (single frontend consumer), we designed our route structure to make versioning straightforward when the time comes. Prefixing with /api/v1/ is a small investment that prevents painful migrations later.</p>",
                'status' => 'published',
                'featured_image' => null,
                'created_at' => now()->subDays(3),
            ],
            [
                'title' => 'The Case for Session-Based Authentication',
                'slug' => 'the-case-for-session-based-authentication',
                'body' => "<p>In a world obsessed with JWTs and token-based auth, we chose Laravel Sanctum's session-based authentication for SimpleCMS. It was a deliberate decision that runs counter to modern trends, but it's the right choice for our use case.</p><p>Session-based auth is simpler. No token refresh logic, no storage decisions (localStorage vs cookies vs memory), no expiration management. The browser handles all of this transparently via httpOnly cookies. CSRF protection is built into Laravel's framework.</p><p>Security is another consideration. httpOnly cookies are inaccessible to JavaScript, eliminating an entire class of XSS-based token theft. Sanctum's session driver uses encrypted cookies that are resistant to replay attacks.</p><p>For a monolithic application where the frontend and backend share the same domain, sessions are the pragmatic choice. JWTs shine in distributed systems with multiple consumers — not in a focused CMS with a single web frontend.</p>",
                'status' => 'published',
                'featured_image' => null,
                'created_at' => now()->subDays(2),
            ],
            [
                'title' => 'Testing Strategies for Laravel and Next.js Projects',
                'slug' => 'testing-strategies-for-laravel-and-nextjs-projects',
                'body' => "<p>A good test suite is like a safety net — you hope you never need it, but you're glad it's there when things go wrong. For SimpleCMS, we adopted a pragmatic testing strategy that balances coverage with development velocity.</p><p>On the Laravel side, PHPUnit feature tests cover our API endpoints comprehensively. Each endpoint has tests for success cases, validation errors, authentication checks, and edge cases. We use model factories to generate test data and database transactions to keep tests isolated.</p><p>For the Next.js frontend, Vitest with Testing Library provides fast component tests that validate rendering behavior. We mock API calls at the fetch level and focus on what the user sees and interacts with. The goal is not 100% coverage, but confidence that critical paths work correctly.</p><p>The key insight is that tests should test behavior, not implementation. We don't test that a specific CSS class is applied — we test that the user sees the right content when the page loads. This makes tests resilient to refactoring and valuable as living documentation.</p>",
                'status' => 'published',
                'featured_image' => null,
                'created_at' => now()->subDay(),
            ],
            [
                'title' => 'The Power of Eloquent ORM in Laravel 11',
                'slug' => 'the-power-of-eloquent-orm-in-laravel-11',
                'body' => "<p>Eloquent ORM is Laravel's crown jewel — a beautifully expressive ActiveRecord implementation that makes database interactions feel like natural PHP. After years of working with various ORMs, Eloquent stands out for its developer experience and thoughtful design.</p><p>Relationships are where Eloquent truly shines. Defining a one-to-many relationship takes a single line of code. Eager loading with constraints, nested eager loading, and lazy eager loading are all supported with intuitive syntax. The query builder provides a seamless escape hatch for complex queries.</p><p>Accessors and mutators allow you to transform attributes on the fly. Casts handle type conversion automatically. Global scopes provide a clean way to apply constraints across all queries for a model. These features reduce boilerplate and keep your code focused on business logic.</p><p>For SimpleCMS, Eloquent handles everything from simple CRUD operations to the paginated post listing with grace. It's one of those tools that fades into the background, letting you focus on what matters.</p>",
                'status' => 'published',
                'featured_image' => null,
                'created_at' => now(),
            ],
            [
                'title' => 'Draft Post — Not Yet Published',
                'slug' => 'draft-post-not-yet-published',
                'body' => "<p>This is a draft post that has not been published yet. It should return a 404 when accessed via the public API.</p><p>This post is used for testing the 404 behavior for draft posts on the public post detail page.</p>",
                'status' => 'draft',
                'featured_image' => null,
                'created_at' => now()->subHours(6),
            ],
        ];

        foreach ($posts as $post) {
            Post::create($post);
        }
    }
}
