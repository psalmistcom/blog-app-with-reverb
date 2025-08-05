<?php

namespace App\Services;

use CloudinaryLabs\CloudinaryLaravel\Facades\Cloudinary;
use Intervention\Image\Facades\Image;
use Illuminate\Support\Facades\View;
use Spatie\Browsershot\Browsershot;

class ReceiptService
{

    public function generateReceiptImage(array $transactionData)
    {
        $html = View::make('receipt', $transactionData)->render();

        // Save HTML to temporary file
        $tempHtmlPath = tempnam(sys_get_temp_dir(), 'receipt') . '.html';
        file_put_contents($tempHtmlPath, $html);

        // Convert to image
        $tempImagePath = tempnam(sys_get_temp_dir(), 'receipt') . '.png';

        Browsershot::html($html)
            ->windowSize(600, 800)
            ->save($tempImagePath);

        // Upload to Cloudinary
        $upload = Cloudinary::upload($tempImagePath, [
            'folder' => 'receipts',
            'public_id' => 'receipt_' . time()
        ]);

        // Clean up
        unlink($tempHtmlPath);
        unlink($tempImagePath);

        return $upload->getSecurePath();
    }
    public function generateReceiptImage_v1(array $transactionData)
    {
        // Render the receipt view with transaction data
        // $html = View::make('receipt', $transactionData)->render();

        // // Create an image from the HTML (using intervention image)
        // $image = Image::canvas(600, 800, '#ffffff');
        // $image->text($html, 300, 400, function ($font) {
        //     $font->file(public_path('fonts/arial.ttf')); // Make sure you have a font file
        //     $font->size(12);
        //     $font->color('#000000');
        //     $font->align('center');
        //     $font->valign('center');
        // });

        // // Save temporarily
        // $tempPath = tempnam(sys_get_temp_dir(), 'receipt') . '.png';
        // $image->save($tempPath);

        // // Upload to Cloudinary
        // $upload = Cloudinary::upload($tempPath, [
        //     'folder' => 'transaction_receipts',
        //     'public_id' => 'receipt_' . time()
        // ]);

        // // Delete temporary file
        // unlink($tempPath);

        // return $upload->getSecurePath();
    }
}
