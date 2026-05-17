<?php

namespace App\Models;

use Attribute;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Storage;

class TechStack extends Model
{
    use HasFactory;

    protected $table = 'tech_stack';

    protected $fillable = [
        'name',
        'icon',
    ];

    public function getIconUrlAttribute(){
        return $this->icon ? asset(Storage::url($this->icon)) : null;
    }

    protected $appends = ['icon_url'];
}
