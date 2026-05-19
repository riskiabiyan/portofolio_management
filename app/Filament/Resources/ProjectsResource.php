<?php

namespace App\Filament\Resources;

use App\Filament\Resources\ProjectsResource\Pages;
use App\Filament\Resources\ProjectsResource\RelationManagers;
use App\Models\Projects;
use Filament\Actions\ActionGroup;
use Filament\Forms;
use Filament\Forms\Components\FileUpload;
use Filament\Forms\Components\Select;
use Filament\Forms\Form;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Columns\ImageColumn;
use Filament\Tables\Columns\TextColumn;
use Filament\Tables\Table;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\SoftDeletingScope;
use Str;

class ProjectsResource extends Resource
{
    protected static ?string $model = Projects::class;

    protected static ?string $navigationIcon = 'heroicon-o-rectangle-stack';

    public static function form(Form $form): Form
    {
        return $form
            ->schema([
                Forms\Components\TextInput::make('title')
                    ->required()
                    ->columnSpanFull()
                    ->maxLength(255)
                    ->live(onBlur: true)
                    ->afterStateUpdated(fn (string $operation, $state, Forms\Set $set) =>
                        $operation === 'create' ? $set('slug', Str::slug($state)) : null
                    ),
                Forms\Components\Hidden::make('slug')
                    ->required(),
                Forms\Components\Textarea::make('description')
                    ->required()
                    ->columnSpanFull(),
                FileUpload::make('thumbnail')
                    ->required()
                    ->image()
                    ->columnSpanFull()
                    ->directory('thumbnails'),
                Forms\Components\TextInput::make('project_url')
                    ->maxLength(255)
                    ->default(null),
                Forms\Components\TextInput::make('repository_url')
                    ->maxLength(255)
                    ->default(null),
                Select::make('tech_stacks')
                    ->label('Tech Stack Used')
                    ->relationship('tech_stacks', 'name')
                    ->multiple()
                    ->searchable()
                    ->columnSpanFull()
                    ->preload()
                    ->required(),

                Forms\Components\Repeater::make('project_images') 
                    ->relationship() 
                    ->schema([
                        FileUpload::make('images') 
                            ->required()
                            ->image()
                            ->directory('projects/gallery') 
                            ->label('Image'),
                    ])
                    ->label('Project Gallery')
                    ->addActionLabel('Add New Image')
                    ->columnSpanFull()
                    
                    ->collapsible(),
            ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->columns([
                Tables\Columns\TextColumn::make('title')
                    ->label('Title')
                    ->searchable(),
    
                ImageColumn::make('thumbnail')
                    ->label('Thumbnail')
                    ->circular(),

                Tables\Columns\TextColumn::make('project_url')
                    ->label('Demo Project')
                    ->placeholder('Empty Link')
                    ->icon('heroicon-o-arrow-top-right-on-square')
                    ->color('primary')
                    ->limit(20)
                    ->url(fn ($record) => $record->project_url)
                    ->openUrlInNewTab()
                    ->searchable(),
                    
                Tables\Columns\TextColumn::make('repository_url')
                    ->label('Link Repository')
                    ->placeholder('Empty Link')
                    ->icon('heroicon-o-arrow-top-right-on-square')
                    ->color('primary')
                    ->limit(20)
                    ->url(fn ($record) => $record->repository_url)
                    ->openUrlInNewTab()
                    ->searchable(),

                TextColumn::make('tech_stacks.name')
                    ->label('Tech Stack Used')
                    ->badge()
                    ->color('danger'),

                Tables\Columns\TextColumn::make('created_at')
                    ->dateTime()
                    ->sortable()
                    ->toggleable(isToggledHiddenByDefault: true),
                Tables\Columns\TextColumn::make('updated_at')
                    ->dateTime()
                    ->sortable()
                    ->toggleable(isToggledHiddenByDefault: true),
            ])
            ->filters([
                //
            ])
            ->actions([
                Tables\Actions\ActionGroup::make([
                    Tables\Actions\EditAction::make()
                        ->color('warning'),

                    Tables\Actions\DeleteAction::make(),
                ]),
                
            ])
            ->bulkActions([
                Tables\Actions\BulkActionGroup::make([
                    Tables\Actions\DeleteBulkAction::make(),
                ]),
            ]);
    }

    public static function getRelations(): array
    {
        return [
            //
        ];
    }

    public static function getPages(): array
    {
        return [
            'index' => Pages\ListProjects::route('/'),
            'create' => Pages\CreateProjects::route('/create'),
            'edit' => Pages\EditProjects::route('/{record}/edit'),
        ];
    }
}
