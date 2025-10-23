<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>UzbekTruckHub - Modern Trucking Platform</title>
    <link rel="stylesheet" href="style.css">
    <script src="https://cdn.tailwindcss.com"></script>
    <script src="https://unpkg.com/feather-icons"></script>
    <script src="https://cdn.jsdelivr.net/npm/feather-icons/dist/feather.min.js"></script>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <script src="components/auth-modal.js"></script>
    <script src="components/navbar.js"></script>
</head>
<body class="bg-gray-50 font-inter">
    <custom-navbar></custom-navbar>
    
    <main class="container mx-auto px-4 py-12">
        <section class="hero bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-8 text-white">
            <div class="max-w-3xl mx-auto text-center">
                <h1 class="text-4xl md:text-5xl font-bold mb-6">Modern Trucking Operations Platform</h1>
                <p class="text-xl mb-8">Streamline your logistics operations with real-time communication, load tracking, and document management.</p>
                <div class="flex justify-center gap-4">
                    <button id="loginBtn" class="bg-white text-blue-600 px-6 py-3 rounded-lg font-medium hover:bg-gray-100 transition">Logistics Login</button>
                    <button id="driverLoginBtn" class="bg-indigo-800 text-white px-6 py-3 rounded-lg font-medium hover:bg-indigo-900 transition">Driver Login</button>
                </div>
            </div>
        </section>

        <section class="features mt-20">
            <h2 class="text-3xl font-bold text-center mb-12">Key Features</h2>
            <div class="grid md:grid-cols-3 gap-8">
                <div class="bg-white p-6 rounded-xl shadow-md">
                    <div class="text-blue-600 mb-4">
                        <i data-feather="map" class="w-8 h-8"></i>
                    </div>
                    <h3 class="text-xl font-semibold mb-3">Load Management</h3>
                    <p class="text-gray-600">Easily create, assign, and track loads with integrated mapping.</p>
                </div>
                <div class="bg-white p-6 rounded-xl shadow-md">
                    <div class="text-blue-600 mb-4">
                        <i data-feather="message-square" class="w-8 h-8"></i>
                    </div>
                    <h3 class="text-xl font-semibold mb-3">Real-Time Chat</h3>
                    <p class="text-gray-600">Instant communication between drivers and logistics teams.</p>
                </div>
                <div class="bg-white p-6 rounded-xl shadow-md">
                    <div class="text-blue-600 mb-4">
                        <i data-feather="file-text" class="w-8 h-8"></i>
                    </div>
                    <h3 class="text-xl font-semibold mb-3">Document Center</h3>
                    <p class="text-gray-600">Secure document sharing and management for all loads.</p>
                </div>
            </div>
        </section>
    </main>

    <auth-modal></auth-modal>

    <script src="script.js"></script>
    <script>
        feather.replace();
        document.getElementById('loginBtn').addEventListener('click', () => {
            document.querySelector('auth-modal').setAttribute('role', 'logistics');
            document.querySelector('auth-modal').setAttribute('open', 'true');
        });
        document.getElementById('driverLoginBtn').addEventListener('click', () => {
            document.querySelector('auth-modal').setAttribute('role', 'driver');
            document.querySelector('auth-modal').setAttribute('open', 'true');
        });
    </script>
</body>
</html>