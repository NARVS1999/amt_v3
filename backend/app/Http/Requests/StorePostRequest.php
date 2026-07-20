<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StorePostRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'title' => ['required', 'string', 'max:255'],
            'body' => ['required', 'string'],
            'featured_image' => ['nullable', 'image', 'mimes:jpeg,png,gif,webp', 'max:5120'],
            'status' => ['sometimes', 'string', 'in:draft,published'],
        ];
    }

    public function messages(): array
    {
        return [
            'featured_image.image' => 'The featured image must be an image file (jpeg, png, gif, or webp).',
            'featured_image.mimes' => 'The featured image must be a file of type: jpeg, png, gif, webp.',
            'featured_image.max' => 'The featured image must not be larger than 5MB.',
        ];
    }
}
