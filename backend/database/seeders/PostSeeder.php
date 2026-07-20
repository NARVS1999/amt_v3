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
                'title' => 'Welcome to SimpleCMS',
                'slug' => 'welcome-to-simplecms',
                'body' => "We're thrilled to announce the launch of SimpleCMS — a lightweight, modern content management system built with Laravel and Next.js.\n\nThis platform is designed to make content publishing simple and enjoyable. Stay tuned for more updates!",
                'status' => 'published',
                'featured_image' => null,
                'created_at' => now()->subDays(7),
            ],
            [
                'title' => 'Getting Started with Laravel 11',
                'slug' => 'getting-started-with-laravel-11',
                'body' => "Laravel 11 introduces a leaner application skeleton, streamlined API development with Sanctum, and improved performance out of the box.\n\nIn this post, we explore the key features that make Laravel 11 a great choice for your next project.",
                'status' => 'published',
                'featured_image' => null,
                'created_at' => now()->subDays(6),
            ],
            [
                'title' => 'Why Next.js 16 is a Game Changer',
                'slug' => 'why-nextjs-16-is-a-game-changer',
                'body' => "Next.js 16 brings improved server components, enhanced routing, and better performance optimizations.\n\nLearn how these features can help you build faster, more dynamic web applications.",
                'status' => 'published',
                'featured_image' => null,
                'created_at' => now()->subDays(5),
            ],
            [
                'title' => 'Building RESTful APIs with Laravel',
                'slug' => 'building-restful-apis-with-laravel',
                'body' => "Laravel makes API development a breeze with its resource controllers, Eloquent ORM, and powerful query building capabilities.\n\nThis guide covers best practices for designing clean, maintainable RESTful APIs.",
                'status' => 'published',
                'featured_image' => null,
                'created_at' => now()->subDays(4),
            ],
            [
                'title' => 'Introduction to Tailwind CSS',
                'slug' => 'introduction-to-tailwind-css',
                'body' => "Tailwind CSS is a utility-first CSS framework that enables rapid UI development.\n\nDiscover how to use Tailwind to create beautiful, responsive designs without leaving your HTML.",
                'status' => 'published',
                'featured_image' => null,
                'created_at' => now()->subDays(3),
            ],
            [
                'title' => 'Database Design Best Practices',
                'slug' => 'database-design-best-practices',
                'body' => "Good database design is crucial for application performance and maintainability.\n\nThis post covers normalization, indexing strategies, and common pitfalls to avoid.",
                'status' => 'published',
                'featured_image' => null,
                'created_at' => now()->subDays(2),
            ],
            [
                'title' => 'Testing Laravel Applications',
                'slug' => 'testing-laravel-applications',
                'body' => "Testing is an essential part of any serious Laravel project. PHPUnit provides a robust testing framework out of the box.\n\nLearn how to write feature tests, unit tests, and browser tests for your Laravel application.",
                'status' => 'published',
                'featured_image' => null,
                'created_at' => now()->subDay(),
            ],
            [
                'title' => 'The Power of Eloquent ORM',
                'slug' => 'the-power-of-eloquent-orm',
                'body' => "Eloquent ORM makes database interactions intuitive and expressive.\n\nFrom simple queries to complex relationships, discover how Eloquent can simplify your data layer.",
                'status' => 'published',
                'featured_image' => null,
                'created_at' => now(),
            ],
        ];

        foreach ($posts as $post) {
            Post::create($post);
        }
    }
}
