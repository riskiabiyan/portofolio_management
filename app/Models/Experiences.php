<?php

namespace App\Models;

use Carbon\Carbon;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Experiences extends Model
{
    use HasFactory;

    protected $table = 'experiences';

    protected $fillable = [
        'company_name',
        'position',
        'start_date',
        'end_date',
        'is_current',
        'description',
    ];

    public function getDurationAttribute(){
        if (!$this->start_date) return '-';

        $start = Carbon::parse($this->start_date);
        $end = $this->is_current ? Carbon::now() : Carbon::parse($this->end_date);

        $diff = $start->diff($end);
        $years = $diff->y;
        $months = $diff->m;

        $text = [];
        if ($years > 0){
            $text[] = "{$years} Years";
        }

        if ($months > 0){
            $text[] = "{$months} Months";
        }

        if (empty($text)){
            return "Less than 1 Month";
        }

        return implode(' ', $text);

    }

    protected $appends = ['duration'];
}
