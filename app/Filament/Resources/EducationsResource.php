<?php

namespace App\Filament\Resources;

use App\Filament\Resources\EducationsResource\Pages;
use App\Filament\Resources\EducationsResource\RelationManagers;
use App\Models\Educations;
use Filament\Forms;
use Filament\Forms\Form;
use Filament\Forms\Get;
use Filament\Resources\Resource;
use Filament\Tables;
use Filament\Tables\Table;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\SoftDeletingScope;

class EducationsResource extends Resource
{
    protected static ?string $model = Educations::class;

    protected static ?string $navigationIcon = 'heroicon-o-rectangle-stack';

    public static function form(Form $form): Form
    {
        return $form
            ->schema([
                Forms\Components\TextInput::make('name')
                    ->label('School Name')
                    ->required()
                    ->maxLength(255),
                Forms\Components\TextInput::make('city')
                    ->required()
                    ->maxLength(255),
                Forms\Components\TextInput::make('country')
                    ->required()
                    ->maxLength(255),
                Forms\Components\DatePicker::make('start_date')
                    ->label('Month & Year Start')
                    ->native(false)
                    ->format('Y-m-d')
                    ->displayFormat('F Y')
                    ->required(),
                Forms\Components\DatePicker::make('end_date')
                    ->label('Month & Year End')
                    ->native(false)
                    ->format('Y-m-d')
                    ->displayFormat('F Y')
                    ->disabled(fn (Get $get) => $get('is_current') === true)
                    ->required(fn (Get $get) => $get('is_current') === false),
                 Forms\Components\Toggle::make('is_current')
                    ->label('Still Study Here?')
                    ->live()
                    ->afterStateUpdated(function ($state, Forms\Set $set){
                        if ($state === true){
                            $set('end_date', null);
                        }
                    }),
            ]);
    }

    public static function table(Table $table): Table
    {
        return $table
            ->columns([
                Tables\Columns\TextColumn::make('name')
                    ->searchable(),
                Tables\Columns\TextColumn::make('city')
                    ->searchable(),
                Tables\Columns\TextColumn::make('country')
                    ->searchable(),
                Tables\Columns\TextColumn::make('start_date')
                    ->date('F Y')
                    ->sortable(),
                Tables\Columns\TextColumn::make('end_date')
                    ->date('F Y')
                    ->placeholder('Still Here')
                    ->sortable(),
                Tables\Columns\TextColumn::make('duration')
                    ->label('Duration')
                    ->badge()
                    ->color('info'),
               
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
            'index' => Pages\ListEducations::route('/'),
            'create' => Pages\CreateEducations::route('/create'),
            'edit' => Pages\EditEducations::route('/{record}/edit'),
        ];
    }
}
