<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->text('description')->nullable()->after('password');
            $table->string('link_whatsapp')->nullable()->after('description');
            $table->string('link_github')->nullable()->after('link_whatsapp');
            $table->string('link_linkedin')->nullable()->after('link_github');
            $table->string('link_instagram')->nullable()->after('link_linkedin');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropColumn(['description', 'link_whatsapp', 'link_github', 'link_linkedin', 'link_instagram']);
        });
    }
};
