<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Receipt Template</title>
    <style>
        body {
            margin: 0;
            padding: 0;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            font-size: 12px;
            /* font-family: 'Arial', sans-serif; */
            background-color: #150E44;
            background: url('background.png') no-repeat;
            background-size: cover;
            color: #333;
            display: flex;
            flex-direction: column;
            align-items: center;
            min-height: 100vh;
            padding: 20px;
            box-sizing: border-box;
        }

        .logo {
            width: 150px;
            height: auto;
            margin-bottom: 15px;
        }

        .receipt-container {
            background-color: white;
            width: 90%;
            max-width: 500px;
            border-radius: 10px 10px 0 0;
            padding: 15px;
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.637);
            position: relative;
            margin-bottom: 30px;

        }

        .receipt-container::after {
            content: "";
            position: absolute;
            bottom: -10px;
            left: 0;
            width: 100%;
            height: 20px;
            background:
                linear-gradient(45deg, transparent 33%, #150E44 33%, #150E44 66%, transparent 66%),
                linear-gradient(-45deg, transparent 33%, #150E44 33%, #150E44 66%, transparent 66%);
            background-size: 15px 40px;
            background-repeat: repeat-x;
            /* filter: drop-shadow(0 4px 2px rgba(0, 0, 0, 0.15)); */
        }

        .header-row {
            display: flex;
            justify-content: space-between;
            /* margin-bottom: 15px; */
        }

        .details-content {
            display: flex;
            justify-content: space-between;
            /* align-items: center; */
            margin-bottom: 15px;
        }

        .amount {
            font-size: 24px;
            font-weight: bold;
            color: #2c3e50;
        }

        .status {
            padding: 5px 10px;
            background-color: #27ae60;
            color: white;
            border-radius: 5px;
            font-size: 12px;
            font-weight: bold;
        }

        .date {
            color: #7f8c8d;
            margin-bottom: 25px;
            font-size: 12px;
        }

        .detail-row {
            margin: 20px 0;
        }

        .detail-label {
            font-size: 12px;
            color: #7f8c8d;
            margin-bottom: 5px;
        }

        .detail-value {
            font-size: 12px;
            font-weight: 500;
        }

        .disclaimer {
            color: rgba(255, 255, 255, 0.7);
            font-size: 12px;
            text-align: center;
            max-width: 500px;
            line-height: 1.5;
            padding: 0 20px;
            margin-top: 10px;
        }
    </style>
</head>

<body>
    <!-- Logo at the top -->
    @if (file_exists(public_path('Finnova_white_logo.png')))
        <img class="logo"
            src="data:image/png;base64,{{ base64_encode(file_get_contents(public_path('Finnova_white_logo.png'))) }}"
            alt="Company Logo">
    @else
        <h2>Company Logo</h2>
    @endif

    <!-- White receipt container with scalloped edge -->
    <div class="receipt-container">
        <div class="header-row">
            <div>
                <div class="amount">₦1,250.00</div>
            </div>
            <div class="status">DEBIT</div>
        </div>

        <div class="date">May 15, 2025 • 10:30 AM</div>

        <div class="details-content">
            <div class="detail-label">Receiver's Name</div>
            <div class="detail-value">Adewale David Oladipupo</div>
        </div>
        <div class="details-content">
            <div class="detail-label">Receiver's Account</div>
            <div class="detail-value">8105081738</div>
        </div>
        <div class="details-content">
            <div class="detail-label">Receiver's Bank</div>
            <div class="detail-value">Opay</div>
        </div>
        <div class="details-content">
            <div class="detail-label">Reference</div>
            <div class="detail-value">RC787jrtykl-3246i435hlslSAda</div>
        </div>
        <div class="details-content">
            <div class="detail-label">Sender Account</div>
            <div class="detail-value">8890099009</div>
        </div>
        <div class="details-content">
            <div class="detail-label">Narration</div>
            <div class="detail-value">Website Development of a concreate reason on the following reasons </div>
        </div>
    </div>

    <!-- Disclaimer text -->
    <div class="disclaimer">
        <p style="margin-bottom:8px">Please Note!</p>
        <p style="font-weight: bold">This notification is for informational purposes only and does not guarantee
            immediate credit. Due to the
            nature of internet transactions, there may be occasional delays, interruptions, or data discrepancies beyond
            our control.</p>
        <div style="display: flex; justify-content:center; align-items:center">
            <span style="margin-right: 4px; font-weight:bold"> Thank You </span>
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                class="lucide lucide-smile-icon lucide-smile">
                <circle cx="12" cy="12" r="10" />
                <path d="M8 14s1.5 2 4 2 4-2 4-2" />
                <line x1="9" x2="9.01" y1="9" y2="9" />
                <line x1="15" x2="15.01" y1="9" y2="9" />
            </svg>
        </div>
        <p style=""> </p>

    </div>
</body>

</html>
{{-- <!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Payment Receipt</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            margin: 20px;
            background-color: #040f50;
        }

        .receipt-container {
            width: 300px;
            margin: 0 auto;
            padding: 20px;
            border: 5px solid #030d42;
            border-radius: 15px 15px 0 0;
            background-color: #fff;
            box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
        }

        .receipt-header {
            text-align: center;
            margin-bottom: 20px;
        }

        .receipt-header h2 {
            margin: 0;
            color: #333;
        }

        .receipt-details p {
            margin: 5px 0;
        }

        .receipt-items {
            border-top: 1px dashed #ccc;
            border-bottom: 1px dashed #ccc;
            padding: 10px 0;
            margin: 15px 0;
        }

        .receipt-item {
            display: flex;
            justify-content: space-between;
            margin-bottom: 5px;
        }

        .receipt-total {
            text-align: right;
            font-weight: bold;
            font-size: 1.2em;
            margin-top: 10px;
        }

        .receipt-footer {
            text-align: center;
            margin-top: 20px;
            font-size: 0.9em;
            color: #777;
        }

        #invoice-POS {
            box-shadow: 0 0 1in -0.25in rgba(0, 0, 0, 0.5);
            padding: 2mm;
            margin: 0 auto;
            width: 44mm;
            background: #FFF;


            ::selection {
                background: #f31544;
                color: #FFF;
            }

            ::moz-selection {
                background: #f31544;
                color: #FFF;
            }

            h1 {
                font-size: 1.5em;
                color: #222;
            }

            h2 {
                font-size: .9em;
            }

            h3 {
                font-size: 1.2em;
                font-weight: 300;
                line-height: 2em;
            }

            p {
                font-size: .7em;
                color: #666;
                line-height: 1.2em;
            }

            #top,
            #mid,
            #bot {
                /* Targets all id with 'col-' */
                border-bottom: 1px solid #EEE;
            }

            #top {
                min-height: 100px;
            }

            #mid {
                min-height: 80px;
            }

            #bot {
                min-height: 50px;
            }

            #top .logo {
                //float: left;
                height: 60px;
                width: 60px;
                background: url(http://michaeltruong.ca/images/logo1.png) no-repeat;
                background-size: 60px 60px;
            }

            .clientlogo {
                float: left;
                height: 60px;
                width: 60px;
                background: url(http://michaeltruong.ca/images/client.jpg) no-repeat;
                background-size: 60px 60px;
                border-radius: 50px;
            }

            .info {
                display: block;
                //float:left;
                margin-left: 0;
            }

            .title {
                float: right;
            }

            .title p {
                text-align: right;
            }

            table {
                width: 100%;
                border-collapse: collapse;
            }

            td {
                //padding: 5px 0 5px 15px;
                //border: 1px solid #EEE
            }

            .tabletitle {
                //padding: 5px;
                font-size: .5em;
                background: #EEE;
            }

            .service {
                border-bottom: 1px solid #EEE;
            }

            .item {
                width: 24mm;
            }

            .itemtext {
                font-size: .5em;
            }

            #legalcopy {
                margin-top: 5mm;
            }



        }
    </style>
</head>

<body>
    <div id="invoice-POS">

        <center id="top">
            <div class="logo"></div>
            <div class="info">
                <h2>SBISTechs Inc</h2>
            </div><!--End Info-->
        </center><!--End InvoiceTop-->

        <div id="mid">
            <div class="info">
                <h2>Contact Info</h2>
                <p>
                    Address : street city, state 0000</br>
                    Email : JohnDoe@gmail.com</br>
                    Phone : 555-555-5555</br>
                </p>
            </div>
        </div><!--End Invoice Mid-->

        <div id="bot">

            <div id="table">
                <table>
                    <tr class="tabletitle">
                        <td class="item">
                            <h2>Item</h2>
                        </td>
                        <td class="Hours">
                            <h2>Qty</h2>
                        </td>
                        <td class="Rate">
                            <h2>Sub Total</h2>
                        </td>
                    </tr>

                    <tr class="service">
                        <td class="tableitem">
                            <p class="itemtext">Communication</p>
                        </td>
                        <td class="tableitem">
                            <p class="itemtext">5</p>
                        </td>
                        <td class="tableitem">
                            <p class="itemtext">$375.00</p>
                        </td>
                    </tr>

                    <tr class="service">
                        <td class="tableitem">
                            <p class="itemtext">Asset Gathering</p>
                        </td>
                        <td class="tableitem">
                            <p class="itemtext">3</p>
                        </td>
                        <td class="tableitem">
                            <p class="itemtext">$225.00</p>
                        </td>
                    </tr>

                    <tr class="service">
                        <td class="tableitem">
                            <p class="itemtext">Design Development</p>
                        </td>
                        <td class="tableitem">
                            <p class="itemtext">5</p>
                        </td>
                        <td class="tableitem">
                            <p class="itemtext">$375.00</p>
                        </td>
                    </tr>

                    <tr class="service">
                        <td class="tableitem">
                            <p class="itemtext">Animation</p>
                        </td>
                        <td class="tableitem">
                            <p class="itemtext">20</p>
                        </td>
                        <td class="tableitem">
                            <p class="itemtext">$1500.00</p>
                        </td>
                    </tr>

                    <tr class="service">
                        <td class="tableitem">
                            <p class="itemtext">Animation Revisions</p>
                        </td>
                        <td class="tableitem">
                            <p class="itemtext">10</p>
                        </td>
                        <td class="tableitem">
                            <p class="itemtext">$750.00</p>
                        </td>
                    </tr>


                    <tr class="tabletitle">
                        <td></td>
                        <td class="Rate">
                            <h2>tax</h2>
                        </td>
                        <td class="payment">
                            <h2>$419.25</h2>
                        </td>
                    </tr>

                    <tr class="tabletitle">
                        <td></td>
                        <td class="Rate">
                            <h2>Total</h2>
                        </td>
                        <td class="payment">
                            <h2>$3,644.25</h2>
                        </td>
                    </tr>

                </table>
            </div><!--End Table-->

            <div id="legalcopy">
                <p class="legal"><strong>Thank you for your business!</strong>  Payment is expected within 31 days;
                    please process this invoice within that time. There will be a 5% interest charge per month on late
                    invoices.
                </p>
            </div>

        </div><!--End InvoiceBot-->
    </div><!--End Invoice-->

    @if (file_exists(public_path('quidbot.gif')))
        <img width="100"
            src="data:image/png;base64,{{ base64_encode(file_get_contents(public_path('quidbot.gif'))) }}"
            alt="Company Logo">
    @else
        <h2>Company Logo</h2>
    @endif
    <div class="receipt-container">
        <div class="receipt-header">
            <h2>Payment Receipt</h2>
            <p>Date: August 05, 2025</p>
            <p>Receipt No: #12345</p>
        </div>
        <div class="receipt-details">
            <p><strong>Paid By:</strong> John Doe</p>
            <p><strong>Paid To:</strong> Example Company</p>
            <p><strong>Payment Method:</strong> Credit Card</p>
        </div>
        <div class="receipt-items">
            <div class="receipt-item">
                <span>Service/Product 1</span>
                <span>$50.00</span>
            </div>
            <div class="receipt-item">
                <span>Service/Product 2</span>
                <span>$25.00</span>
            </div>
        </div>
        <div class="receipt-total">
            <p>Total Paid: $75.00</p>
        </div>
        <div class="receipt-footer">
            <p>Thank you for your business!</p>
        </div>
    </div>
</body>

</html> --}}
