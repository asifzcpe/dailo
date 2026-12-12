<?php

namespace App\Support;

use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class StaffPhoto
{
    /**
     * Store a small square JPEG (256px) so staff cards stay light on slow connections.
     */
    public static function enabled(): bool
    {
        return (bool) config('app.photos');
    }

    /**
     * Returns null when photos are switched off, so saving the staff member still works.
     */
    public static function store(UploadedFile $file, int $businessId): ?string
    {
        if (! self::enabled()) {
            return null;
        }

        $disk = Storage::disk(config('app.photo_disk'));
        $path = "staff-photos/{$businessId}/".Str::random(20).'.jpg';
        $source = ! function_exists('imagecreatefromstring') ? false : @imagecreatefromstring((string) file_get_contents($file->getRealPath()));

        if ($source === false) {
            $disk->putFileAs(dirname($path), $file, basename($path));

            return $path;
        }

        $w = imagesx($source);
        $h = imagesy($source);
        $side = min($w, $h);
        $target = imagecreatetruecolor(256, 256);
        imagecopyresampled($target, $source, 0, 0, intdiv($w - $side, 2), intdiv($h - $side, 2), 256, 256, $side, $side);

        ob_start();
        imagejpeg($target, null, 80);
        $disk->put($path, (string) ob_get_clean());

        return $path;
    }
}
