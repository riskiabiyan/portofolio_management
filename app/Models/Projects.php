<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Support\Facades\Storage;

class Projects extends Model
{
    use HasFactory;

    protected $table = 'projects';

    protected $fillable = [
        'title',
        'slug',
        'description',
        'thumbnail',
        'project_url',
        'repository_url',
    ];

    public function project_images()
    {
        return $this->hasMany(ProjectImages::class, 'project_id');
    }

    public function getThumbnailUrlAttribute(){
        return $this->thumbnail ? asset(Storage::url($this->thumbnail)) : null;
    }

    public function tech_stacks(): BelongsToMany{
        return $this->belongsToMany(TechStack::class, 'project_tech_stack', 'project_id', 'tech_stack_id');
    }

    protected $appends = ['thumbnail_url'];
}
