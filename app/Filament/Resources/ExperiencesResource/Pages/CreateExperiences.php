<?php

namespace App\Filament\Resources\ExperiencesResource\Pages;

use App\Filament\Resources\ExperiencesResource;
use Filament\Actions;
use Filament\Resources\Pages\CreateRecord;

class CreateExperiences extends CreateRecord
{
    protected static string $resource = ExperiencesResource::class;

    protected function getRedirectUrl(): string{
        return $this->getResource()::getUrl('index');
    }
}
