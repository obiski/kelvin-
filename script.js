document.addEventListener('DOMContentLoaded', function () {
    const startScanBtn = document.getElementById('start-scan-btn');
    const scannedBarcodeEl = document.getElementById('scanned-barcode');
    const productSuggestionsEl = document.getElementById('product-suggestions');
    const scannerContainer = document.getElementById('interactive');

    // Predefined product list with related product suggestions
    const productDatabase = {
        '9780321765723': { // Example barcode 1
            name: 'The C++ Programming Language',
            suggestions: ['Effective Modern C++', 'C++ Primer']
        },
        '9780201633610': { // Example barcode 2
            name: 'Design Patterns: Elements of Reusable Object-Oriented Software',
            suggestions: ['Refactoring: Improving the Design of Existing Code', 'Clean Code']
        },
        '9780132350884': { // Example barcode 3
            name: 'Clean Code: A Handbook of Agile Software Craftsmanship',
            suggestions: ['The Clean Coder', 'Working Effectively with Legacy Code']
        }
    };

    let isScanning = false;

    startScanBtn.addEventListener('click', () => {
        if (isScanning) {
            Quagga.stop();
            isScanning = false;
            startScanBtn.textContent = 'Start Scanning';
        } else {
            startScanning();
            isScanning = true;
            startScanBtn.textContent = 'Stop Scanning';
        }
    });

    function startScanning() {
        Quagga.init({
            inputStream: {
                name: "Live",
                type: "LiveStream",
                target: scannerContainer,
                constraints: {
                    width: 480,
                    height: 320,
                    facingMode: "environment" // or "user"
                },
            },
            decoder: {
                readers: ["ean_reader"] // Specify barcode type
            },
        }, function (err) {
            if (err) {
                console.error(err);
                alert('Error initializing Quagga: ' + err);
                return;
            }
            console.log("Initialization finished. Ready to start");
            Quagga.start();
        });

        Quagga.onDetected(handleBarcodeDetection);
    }

    function handleBarcodeDetection(data) {
        const barcode = data.codeResult.code;
        scannedBarcodeEl.textContent = barcode;

        Quagga.stop();
        isScanning = false;
        startScanBtn.textContent = 'Start Scanning';

        displayProductSuggestions(barcode);
    }

    function displayProductSuggestions(barcode) {
        productSuggestionsEl.innerHTML = ''; // Clear previous suggestions
        const product = productDatabase[barcode];

        if (product) {
            product.suggestions.forEach(suggestion => {
                const li = document.createElement('li');
                li.textContent = suggestion;
                productSuggestionsEl.appendChild(li);
            });
        } else {
            const li = document.createElement('li');
            li.textContent = 'No suggestions found for this product.';
            productSuggestionsEl.appendChild(li);
        }
    }
});