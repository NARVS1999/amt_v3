<?php

namespace Database\Seeders;

use App\Enums\Role;
use App\Models\User;
use Illuminate\Database\Seeder;

class AdminUserSeeder extends Seeder
{
    public function run(): void
    {
        User::create([
            'email' => 'admin@simplecms.com',
            'password' => bcrypt('password'),
            'role' => Role::Admin,
        ]);
    }
}
