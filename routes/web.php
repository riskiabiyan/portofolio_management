<?php

use App\Http\Controllers\ProfileController;
use App\Models\Certificates;
use App\Models\Educations;
use App\Models\Experiences;
use App\Models\Projects;
use App\Models\Services;
use App\Models\TechStack;
use App\Models\User;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| contains the "web" middleware group. Now create something great!
|
*/

Route::get('/welcome', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});

Route::get('/', function () {
    $user = User::first();
    $services = Services::all();
    $educations = Educations::orderBy('start_date', 'desc')->get();
    $experiences = Experiences::orderBy('start_date', 'desc')->get(); 
    $projects = Projects::with(['tech_stacks', 'project_images'])->latest()->take(5)->get();
    $certificates = Certificates::orderBy('date_event', 'desc')->get();

    return Inertia::render('Home', [
        'user' => $user,
        'services' => $services,
        'educations' => $educations,
        'experiences' => $experiences,
        'projects' => $projects,
        'certificates' => $certificates,
    ]);
});

Route::get('/all-projects', function () {
    $projects   = Projects::with(['tech_stacks', 'project_images'])->latest()->get();
    $techStacks = TechStack::orderBy('name')->get();

    return Inertia::render('Project', [
        'projects'   => $projects,
        'techStacks' => $techStacks,
    ]);
});

Route::get('/dashboard', function () {
    return Inertia::render('Dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__.'/auth.php';
