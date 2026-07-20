<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;

class AdminUserSeeder extends Seeder
{
    public function run(): void
    {
        User::create([
            'email' => env('ADMIN_EMAIL', 'admin@simplecms.com'),
            'password' => bcrypt(env('ADMIN_PASSWORD', 'password')),
            'role' => 'admin',
        ]);
    }
}
