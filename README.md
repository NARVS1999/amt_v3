# SimpleCMS

A content management system built with Laravel 11 (backend) and Next.js 16 (frontend) in a monorepo structure.

## Project Structure

```
amt_v3/
├── backend/          # Laravel 11 API (PHP 8.2+)
│   ├── app/
│   │   ├── Http/
│   │   │   ├── Controllers/
│   │   │   ├── Middleware/
│   │   │   └── Requests/
│   │   └── Models/
│   ├── database/
│   │   ├── migrations/
│   │   └── seeders/
│   ├── routes/
│   └── storage/
├── frontend/         # Next.js 16 App Router (React 19)
│   ├── app/
│   │   ├── (public)/
│   │   ├── (auth)/
│   │   └── admin/
│   ├── components/
│   │   └── ui/
│   └── lib/
```

## Quick Start

### Backend

```bash
cd backend
cp .env.example .env  # configure database connection
composer install
php artisan key:generate
php artisan migrate --seed
php artisan serve
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

## Tech Stack

- **Backend:** Laravel 11, Laravel Sanctum, MySQL 8
- **Frontend:** Next.js 16, React 19, shadcn/ui, Tailwind CSS v4, next-themes
