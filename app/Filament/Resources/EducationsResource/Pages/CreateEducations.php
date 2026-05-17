<?php

namespace App\Filament\Resources\EducationsResource\Pages;

use App\Filament\Resources\EducationsResource;
use Filament\Actions;
use Filament\Resources\Pages\CreateRecord;

class CreateEducations extends CreateRecord
{
    protected static string $resource = EducationsResource::class;

     protected function getRedirectUrl(): string{
        return $this->getResource()::getUrl('index');
    }
}
