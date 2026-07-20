<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdateUserRoleRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'role' => ['required', 'string', 'in:admin,viewer'],
        ];
    }

    public function messages(): array
    {
        return [
            'role.in' => 'The selected role is invalid. Allowed roles: admin, viewer.',
        ];
    }
}
