<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Storage;

class Certificates extends Model
{
    use HasFactory;

    protected $table = 'certificates';

    protected $fillable = [
        'title',
        'source',
        'file',
        'date_event',
    ];

    public function getFileUrlAttribute(){
        return $this->file ? asset(Storage::url($this->file)) : null;
    }

    protected $appends = ['file_url'];
}
