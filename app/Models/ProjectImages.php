<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Storage;

class ProjectImages extends Model
{
    use HasFactory;

    protected $table = 'project_images';

    protected $fillable = [
        'project_id',
        'images',
    ];

    public function project(){
        return $this->belongsTo(Projects::class, 'project_id');
    }

    public function getImageUrlAttribute(){
        return $this->images ? asset(Storage::url($this->images)) : null;
    }

    protected $appends = ['image_url'];
}
