<?php

namespace App\Http\Controllers;

use App\Services\ReceiptService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\View;
use Intervention\Image\Facades\Image;
use Illuminate\Support\Str;
use Spatie\Browsershot\Browsershot;

class ReceiptController extends Controller
{
    protected $receiptService;

    public function __construct(ReceiptService $receiptService)
    {
        $this->receiptService = $receiptService;
    }

    public function generateReceipt_v1(Request $request)
    {
        $validated = $request->validate([
            'date' => 'required|date',
            'time' => 'required|date_format:H:i',
            'type' => 'required|in:debit,credit',
            'currency' => 'required|string|size:3',
            'amount' => 'required|numeric',
            'sender_account' => 'required|string',
            'receiver_account' => 'required|string',
            'receiver_name' => 'required|string',
            'receiver_bank' => 'required|string',
            'reference' => 'required|string',
            'description' => 'nullable|string',
        ]);

        try {
            $receiptUrl = $this->receiptService->generateReceiptImage([
                'transaction' => $validated
            ]);

            return response()->json([
                'success' => true,
                'receipt_url' => $receiptUrl,
                'message' => 'Receipt generated successfully'
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to generate receipt: ' . $e->getMessage()
            ], 500);
        }
    }
    public function generateReceipt(Request $request)
    {
        // Validate the request
        $validated = $request->validate([
            'date' => 'required|date',
            'time' => 'required|date_format:H:i',
            'type' => 'required|in:debit,credit',
            'currency' => 'required|string|size:3',
            'amount' => 'required|numeric',
            'sender_account' => 'required|string',
            'receiver_account' => 'required|string',
            'receiver_name' => 'required|string',
            'receiver_bank' => 'required|string',
            'reference' => 'required|string',
            'description' => 'nullable|string',
        ]);

        // // Calculate totals
        // $subtotal = 0;
        // foreach ($validated['items'] as $item) {
        //     $subtotal += $item['quantity'] * $item['price'];
        // }

        // $taxRate = $validated['tax_rate'] ?? 10;
        // $tax = $subtotal * ($taxRate / 100);
        // $total = $subtotal + $tax;

        // Prepare data for view
        $data = [
            'date' => $validated['date'],
            'time' => $validated['time'],
            'type' => $validated['type'],
            'currency' => $validated['currency'],
            'amount' => $validated['amount'],
            'sender_account' => $validated['sender_account'],
            'receiver_account' => $validated['receiver_account'],
            'receiver_name' => $validated['receiver_name'],
            'receiver_bank' => $validated['receiver_bank'],
            'reference' => $validated['reference'],
            'description' => $validated['description'],
        ];

        // Generate filename
        $format = $validated['format'] ?? 'png';
        $filename = 'receipt_' . Str::slug($validated['receiver_name']) . '.' . $format;
        $path = storage_path('app/public/receipts/' . $filename);

        // Ensure directory exists
        if (!file_exists(dirname($path))) {
            mkdir(dirname($path), 0777, true);
        }

        // Generate the image from HTML
        Browsershot::html(View::make('receipts.default', $data)->render())
            ->setOption('args', ['--disable-web-security'])
            ->windowSize(420, 600)
            ->waitUntilNetworkIdle()
            ->setScreenshotType($format === 'pdf' ? 'pdf' : 'jpeg', 100)
            ->save($path);

        // Return the file
        return response()->file($path)->deleteFileAfterSend(false);
    }
}
