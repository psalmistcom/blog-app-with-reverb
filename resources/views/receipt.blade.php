<!DOCTYPE html>
<html>

<head>
    <style>
        /* Your existing styles remain the same */
    </style>
</head>

<body>
    <div class="logo">
        @if (file_exists(public_path('logo.png')))
            <img src="data:image/png;base64,{{ base64_encode(file_get_contents(public_path('logo.png'))) }}"
                alt="Company Logo">
        @else
            <h2>Company Logo</h2>
        @endif
    </div>

    <div class="header">
        <h1>TRANSACTION RECEIPT</h1>
    </div>

    <div class="transaction-details">
        <table>
            <tr>
                <th colspan="2">Transaction Details</th>
            </tr>
            <tr>
                <td>Date</td>
                <td>{{ $transaction['date'] ?? 'N/A' }}</td>
            </tr>
            <tr>
                <td>Time</td>
                <td>{{ $transaction['time'] ?? 'N/A' }}</td>
            </tr>
            <tr>
                <td>Type</td>
                <td class="highlight">{{ strtoupper($transaction['type'] ?? 'N/A') }}</td>
            </tr>
            <tr>
                <td>Amount</td>
                <td class="amount">{{ $transaction['currency'] ?? '' }}
                    {{ isset($transaction['amount']) ? number_format($transaction['amount'], 2) : '0.00' }}</td>
            </tr>
            <tr>
                <td>Sender Account</td>
                <td>{{ $transaction['sender_account'] ?? 'N/A' }}</td>
            </tr>
            <tr>
                <td>Receiver Account</td>
                <td>{{ $transaction['receiver_account'] ?? 'N/A' }}</td>
            </tr>
            <tr>
                <td>Receiver Name</td>
                <td>{{ $transaction['receiver_name'] ?? 'N/A' }}</td>
            </tr>
            <tr>
                <td>Receiver Bank</td>
                <td>{{ $transaction['receiver_bank'] ?? 'N/A' }}</td>
            </tr>
            <tr>
                <td>Reference</td>
                <td>{{ $transaction['reference'] ?? 'N/A' }}</td>
            </tr>
            <tr>
                <td>Description</td>
                <td>{{ $transaction['description'] ?? 'No description provided' }}</td>
            </tr>
        </table>
    </div>

    <div class="footer">
        <p>DISCLAIMER: This is an automated transaction receipt. Please keep it for your records.
            If you have any questions, contact our support team at support@yourcompany.com</p>
    </div>
</body>

</html>
