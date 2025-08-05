<!DOCTYPE html>
<html>

<head>
    <style>
        body {
            font-family: Arial, sans-serif;
            width: 400px;
            padding: 20px;
            margin: 0;
        }

        .receipt {
            border: 1px dashed #ccc;
            padding: 20px;
        }

        .header {
            text-align: center;
            margin-bottom: 20px;
        }

        .logo {
            max-height: 80px;
            margin-bottom: 10px;
        }

        .title {
            font-size: 24px;
            font-weight: bold;
            margin: 10px 0;
        }

        .transaction-info {
            margin-bottom: 20px;
        }

        .items-table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 20px;
        }

        .items-table th {
            text-align: left;
            border-bottom: 1px solid #000;
            padding: 5px 0;
        }

        .items-table td {
            padding: 5px 0;
            border-bottom: 1px solid #eee;
        }

        .items-table .text-right {
            text-align: right;
        }

        .totals {
            text-align: right;
            margin-top: 20px;
        }

        .footer {
            margin-top: 30px;
            font-size: 12px;
            text-align: center;
            color: #666;
        }
    </style>
</head>

<body>
    <div class="receipt">
        <div class="header">
            @if (file_exists(public_path('logo.png')))
                <img width="200"
                    src="data:image/png;base64,{{ base64_encode(file_get_contents(public_path('logo.png'))) }}"
                    alt="Company Logo">
            @else
                <h2>Company Logo</h2>
            @endif

            {{-- @if ($company_logo)
                <img src="{{ $company_logo }}" class="logo" alt="Company Logo">
            @endif
            <div class="title">{{ $company_name ?? 'My Business' }}</div> --}}
            <div class="header">
                <h1>TRANSACTION RECEIPT</h1>
            </div>

        </div>
        <div class="transaction-details">
            <table>
                <tr>
                    <th colspan="2">Transaction Details</th>
                </tr>

                <tr>
                    <td>Date</td>
                    <td>{{ $date ?? 'N/A' }}</td>
                </tr>
                <tr>
                    <td>Time</td>
                    <td>{{ $time ?? 'N/A' }}</td>
                </tr>
                <tr>
                    <td>Type</td>
                    <td class="highlight">{{ strtoupper($type ?? 'N/A') }}</td>
                </tr>
                <tr>
                    <td>Amount</td>
                    <td class="amount">{{ $currency ?? '' }}
                        {{ isset($amount) ? number_format($amount, 2) : '0.00' }}</td>
                </tr>
                <tr>
                    <td>Sender Account</td>
                    <td>{{ $sender_account ?? 'N/A' }}</td>
                </tr>
                <tr>
                    <td>Receiver Account</td>
                    <td>{{ $receiver_account ?? 'N/A' }}</td>
                </tr>
                <tr>
                    <td>Receiver Name</td>
                    <td>{{ $receiver_name ?? 'N/A' }}</td>
                </tr>
                <tr>
                    <td>Receiver Bank</td>
                    <td>{{ $receiver_bank ?? 'N/A' }}</td>
                </tr>
                <tr>
                    <td>Reference</td>
                    <td>{{ $reference ?? 'N/A' }}</td>
                </tr>
                <tr>
                    <td>Description</td>
                    <td>{{ $description ?? 'No description provided' }}</td>
                </tr>
            </table>
        </div>

        <div class="footer">
            <p>DISCLAIMER: This is an automated transaction receipt. Please keep it for your records.
                If you have any questions, contact our support team at support@yourcompany.com</p>
        </div>
    </div>
</body>

</html>
