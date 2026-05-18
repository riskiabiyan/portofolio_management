<?php

namespace App\Filament\Resources;

use App\Filament\Resources\UserResource\Pages;
use App\Filament\Resources\UserResource\RelationManagers;
use App\Models\User;
use Filament\Forms;
use Filament\Forms\Components\FileUpload;
use Filament\Forms\Form;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Table;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\SoftDeletingScope;

class UserResource extends Resource
{
    protected static ?string $model = User::class;

    protected static ?string $navigationIcon = 'heroicon-o-rectangle-stack';

    public static function form(Form $form): Form
    {
        return $form
            ->schema([
                Forms\Components\TextInput::make('name')
                    ->required()
                    ->maxLength(255),
                Forms\Components\TextInput::make('email')
                    ->email()
                    ->required()
                    ->maxLength(255),
                Forms\Components\Textarea::make('description')
                    ->columnSpanFull(),
                Forms\Components\TextInput::make('link_whatsapp')
                    ->maxLength(255)
                    ->default(null),
                Forms\Components\TextInput::make('link_github')
                    ->maxLength(255)
                    ->default(null),
                Forms\Components\TextInput::make('link_linkedin')
                    ->maxLength(255)
                    ->default(null),
                Forms\Components\TextInput::make('link_instagram')
                    ->maxLength(255)
                    ->default(null),
                FileUpload::make('picture')
                    ->label('Picture')
                    ->image()
                    ->directory('avatars')
                    ->maxSize(3024),
            ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->columns([
                Tables\Columns\TextColumn::make('name')
                    ->label('Username')
                    ->badge()
                    ->searchable(),
                Tables\Columns\TextColumn::make('email')
                    ->searchable(),
                Tables\Columns\TextColumn::make('link_whatsapp')
                    ->placeholder('Empty Link')
                    ->icon('heroicon-o-arrow-top-right-on-square')
                    ->color('primary')
                    ->limit(20)
                    ->url(fn ($record) => $record->link_whatsapp)
                    ->openUrlInNewTab()
                    ->searchable(),
                Tables\Columns\TextColumn::make('link_github')
                    ->placeholder('Empty Link')
                    ->icon('heroicon-o-arrow-top-right-on-square')
                    ->color('primary')
                    ->limit(20)
                    ->url(fn ($record) => $record->link_whatsapp)
                    ->openUrlInNewTab()
                    ->searchable(),
                Tables\Columns\TextColumn::make('link_linkedin')
                    ->placeholder('Empty Link')
                    ->icon('heroicon-o-arrow-top-right-on-square')
                    ->color('primary')
                    ->limit(20)
                    ->url(fn ($record) => $record->link_whatsapp)
                    ->openUrlInNewTab()
                    ->searchable(),
                Tables\Columns\TextColumn::make('link_instagram')
                    ->placeholder('Empty Link')
                    ->icon('heroicon-o-arrow-top-right-on-square')
                    ->color('primary')
                    ->limit(20)
                    ->url(fn ($record) => $record->link_whatsapp)
                    ->openUrlInNewTab()
                    ->searchable(),
               
            ])
            ->filters([
                //
            ])
            ->actions([
                Tables\Actions\EditAction::make(),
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
            'index' => Pages\ListUsers::route('/'),
            'create' => Pages\CreateUser::route('/create'),
            'edit' => Pages\EditUser::route('/{record}/edit'),
        ];
    }
}
