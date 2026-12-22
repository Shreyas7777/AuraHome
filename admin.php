<?php
require_once "db.php";

// Handle Status Updates & Deletions
$flashMessage = "";
if ($_SERVER["REQUEST_METHOD"] === "POST" && isset($_POST["action"])) {
    $action = $_POST["action"];

    if ($action === "update_booking_status" && isset($_POST["id"], $_POST["status"])) {
        $allowed = ['Confirmed', 'Pro Assigned', 'On the Way', 'Completed'];
        if (in_array($_POST["status"], $allowed, true)) {
            $stmt = $conn->prepare("UPDATE bookings SET status = ? WHERE id = ?");
            $stmt->bind_param("si", $_POST["status"], $_POST["id"]);
            $stmt->execute();
            $stmt->close();
            $flashMessage = "Booking status updated.";
        }
    } elseif ($action === "delete_booking" && isset($_POST["id"])) {
        $stmt = $conn->prepare("DELETE FROM bookings WHERE id = ?");
        $stmt->bind_param("i", $_POST["id"]);
        $stmt->execute();
        $stmt->close();
        $flashMessage = "Booking deleted.";
    } elseif ($action === "update_warranty_status" && isset($_POST["id"], $_POST["status"])) {
        $allowed = ['Pending', 'Scheduled', 'Resolved'];
        if (in_array($_POST["status"], $allowed, true)) {
            $stmt = $conn->prepare("UPDATE warranty_claims SET status = ? WHERE id = ?");
            $stmt->bind_param("si", $_POST["status"], $_POST["id"]);
            $stmt->execute();
            $stmt->close();
            $flashMessage = "Warranty claim status updated.";
        }
    } elseif ($action === "update_membership_status" && isset($_POST["id"], $_POST["status"])) {
        $allowed = ['Active', 'Expired'];
        if (in_array($_POST["status"], $allowed, true)) {
            $stmt = $conn->prepare("UPDATE memberships SET status = ? WHERE id = ?");
            $stmt->bind_param("si", $_POST["status"], $_POST["id"]);
            $stmt->execute();
            $stmt->close();
            $flashMessage = "Membership status updated.";
        }
    }
}

// Fetch Dashboard Metrics
$totalBookings   = $conn->query("SELECT COUNT(*) AS c FROM bookings")->fetch_assoc()['c'] ?? 0;
$totalRevenue    = $conn->query("SELECT COALESCE(SUM(total_amount), 0) AS s FROM bookings")->fetch_assoc()['s'] ?? 0;
$activeMembers   = $conn->query("SELECT COUNT(*) AS c FROM memberships WHERE status = 'Active'")->fetch_assoc()['c'] ?? 0;
$pendingClaims   = $conn->query("SELECT COUNT(*) AS c FROM warranty_claims WHERE status = 'Pending'")->fetch_assoc()['c'] ?? 0;

// Fetch Table Data
$bookings     = $conn->query("SELECT * FROM bookings ORDER BY created_at DESC");
$aiQuotes     = $conn->query("SELECT * FROM ai_quotes ORDER BY created_at DESC");
$memberships  = $conn->query("SELECT * FROM memberships ORDER BY joined_at DESC");
$warranties   = $conn->query("SELECT * FROM warranty_claims ORDER BY claimed_at DESC");

function formatJsonList($jsonStr) {
    $decoded = json_decode($jsonStr, true);
    if (!is_array($decoded) || empty($decoded)) {
        return '<span class="text-gray-400 text-xs">None</span>';
    }
    $items = [];
    foreach ($decoded as $item) {
        if (is_array($item)) {
            $name = $item['name'] ?? $item['title'] ?? 'Service';
            $qty  = isset($item['qty']) ? " (x{$item['qty']})" : "";
            $items[] = htmlspecialchars($name . $qty);
        } else {
            $items[] = htmlspecialchars((string)$item);
        }
    }
    return implode(", ", $items);
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>AuraHome — Admin Dashboard</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
    <style>
        body { font-family: 'Plus Jakarta Sans', sans-serif; background-color: #FAFAFA; color: #111827; }
    </style>
</head>
<body class="min-h-screen antialiased">

    <!-- Top Navigation -->
    <header class="bg-white border-b border-gray-200 sticky top-0 z-30">
        <div class="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
            <div class="flex items-center gap-3">
                <div class="w-9 h-9 rounded-lg bg-gray-900 text-white flex items-center justify-center font-bold text-sm">AH</div>
                <div>
                    <h1 class="text-lg font-bold tracking-tight leading-none">AuraHome Admin</h1>
                    <p class="text-xs text-gray-500 mt-0.5">Operations &amp; Concierge Control</p>
                </div>
            </div>
            <div class="flex items-center gap-3">
                <?php
                   $liveSiteUrl = file_exists('index.html') ? 'index.html' : (file_exists('AuraHome.html') ? 'AuraHome.html' : './');
                 ?>
                <a href="<?= $liveSiteUrl ?>" target="_blank" rel="noopener noreferrer" class="text-xs font-medium px-3.5 py-2 rounded-lg border border-gray-200 hover:bg-gray-50 transition">
                 View Live Site &rarr;
                </a>
                <a href="admin.php" class="text-xs font-medium px-3.5 py-2 rounded-lg bg-gray-900 text-white hover:bg-gray-800 transition">
                    Refresh Data
                </a>
            </div>
        </div>
    </header>

    <main class="max-w-7xl mx-auto px-6 py-8">

        <?php if ($flashMessage): ?>
            <div class="mb-6 px-4 py-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-medium flex justify-between items-center">
                <span><?= htmlspecialchars($flashMessage) ?></span>
                <button onclick="this.parentElement.remove()" class="text-emerald-600 hover:text-emerald-900 font-bold">&times;</button>
            </div>
        <?php endif; ?>

        <!-- KPI Summary Cards -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
            <div class="bg-white p-5 rounded-2xl border border-gray-200">
                <p class="text-xs font-medium text-gray-500 uppercase tracking-wider">Total Bookings</p>
                <p class="text-3xl font-bold mt-2"><?= number_format($totalBookings) ?></p>
            </div>
            <div class="bg-white p-5 rounded-2xl border border-gray-200">
                <p class="text-xs font-medium text-gray-500 uppercase tracking-wider">Total Revenue</p>
                <p class="text-3xl font-bold mt-2">₹<?= number_format($totalRevenue, 2) ?></p>
            </div>
            <div class="bg-white p-5 rounded-2xl border border-gray-200">
                <p class="text-xs font-medium text-gray-500 uppercase tracking-wider">Active AMC Members</p>
                <p class="text-3xl font-bold mt-2"><?= number_format($activeMembers) ?></p>
            </div>
            <div class="bg-white p-5 rounded-2xl border border-gray-200">
                <p class="text-xs font-medium text-gray-500 uppercase tracking-wider">Pending Claims</p>
                <p class="text-3xl font-bold mt-2 text-amber-600"><?= number_format($pendingClaims) ?></p>
            </div>
        </div>

        <!-- Tabs -->
        <div class="flex gap-2 border-b border-gray-200 mb-6 overflow-x-auto">
            <button onclick="switchTab('bookings')" id="tab-bookings" class="tab-btn px-4 py-2.5 text-sm font-semibold border-b-2 border-gray-900 text-gray-900">
                Bookings
            </button>
            <button onclick="switchTab('quotes')" id="tab-quotes" class="tab-btn px-4 py-2.5 text-sm font-medium border-b-2 border-transparent text-gray-500 hover:text-gray-900">
                AI Photo Quotes
            </button>
            <button onclick="switchTab('memberships')" id="tab-memberships" class="tab-btn px-4 py-2.5 text-sm font-medium border-b-2 border-transparent text-gray-500 hover:text-gray-900">
                AMC Memberships
            </button>
            <button onclick="switchTab('warranties')" id="tab-warranties" class="tab-btn px-4 py-2.5 text-sm font-medium border-b-2 border-transparent text-gray-500 hover:text-gray-900">
                Warranty Claims
            </button>
        </div>

        <!-- TAB 1: BOOKINGS -->
        <section id="panel-bookings" class="tab-panel bg-white rounded-2xl border border-gray-200 overflow-hidden">
            <div class="overflow-x-auto">
                <table class="w-full text-left text-sm">
                    <thead class="bg-gray-50 border-b border-gray-200 text-xs uppercase text-gray-500">
                        <tr>
                            <th class="px-5 py-3.5">Ref &amp; Type</th>
                            <th class="px-5 py-3.5">Customer &amp; Address</th>
                            <th class="px-5 py-3.5">Services &amp; Preferences</th>
                            <th class="px-5 py-3.5">Slot &amp; OTPs</th>
                            <th class="px-5 py-3.5">Amount</th>
                            <th class="px-5 py-3.5">Status</th>
                            <th class="px-5 py-3.5 text-right">Action</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-gray-100">
                        <?php if ($bookings && $bookings->num_rows > 0): ?>
                            <?php while ($row = $bookings->fetch_assoc()): ?>
                                <tr class="hover:bg-gray-50/60">
                                    <td class="px-5 py-4 align-top">
                                        <div class="font-semibold text-gray-900"><?= htmlspecialchars($row['booking_ref']) ?></div>
                                        <span class="inline-block mt-1 px-2 py-0.5 text-[11px] font-medium rounded-full bg-gray-100 text-gray-700 uppercase">
                                            <?= htmlspecialchars($row['booking_type']) ?>
                                        </span>
                                        <div class="text-[11px] text-gray-400 mt-1"><?= date("d M, h:i A", strtotime($row['created_at'])) ?></div>
                                    </td>
                                    <td class="px-5 py-4 align-top">
                                        <div class="font-medium"><?= htmlspecialchars($row['customer_name']) ?></div>
                                        <div class="text-xs text-gray-500"><?= htmlspecialchars($row['customer_phone']) ?></div>
                                        <div class="text-xs text-gray-500 mt-1 max-w-xs"><?= htmlspecialchars($row['address']) ?></div>
                                    </td>
                                    <td class="px-5 py-4 align-top max-w-xs">
                                        <div class="text-xs font-medium text-gray-800"><?= formatJsonList($row['services_json']) ?></div>
                                        <div class="text-[11px] text-gray-500 mt-1">
                                            <span class="font-semibold">Prefs:</span> <?= formatJsonList($row['preferences_json']) ?>
                                        </div>
                                    </td>
                                    <td class="px-5 py-4 align-top">
                                        <div class="text-xs font-medium"><?= htmlspecialchars($row['scheduled_slot']) ?></div>
                                        <div class="flex gap-1.5 mt-1.5">
                                            <span class="px-2 py-0.5 text-[11px] bg-blue-50 text-blue-700 rounded font-mono">Start: <?= htmlspecialchars($row['start_otp']) ?></span>
                                            <span class="px-2 py-0.5 text-[11px] bg-emerald-50 text-emerald-700 rounded font-mono">End: <?= htmlspecialchars($row['end_otp']) ?></span>
                                        </div>
                                    </td>
                                    <td class="px-5 py-4 align-top font-semibold">
                                        ₹<?= number_format($row['total_amount'], 2) ?>
                                    </td>
                                    <td class="px-5 py-4 align-top">
                                        <form method="POST" class="flex items-center gap-2">
                                            <input type="hidden" name="action" value="update_booking_status">
                                            <input type="hidden" name="id" value="<?= (int)$row['id'] ?>">
                                            <select name="status" onchange="this.form.submit()" class="text-xs border border-gray-300 rounded-lg px-2.5 py-1.5 bg-white focus:outline-none focus:border-gray-900">
                                                <?php foreach (['Confirmed', 'Pro Assigned', 'On the Way', 'Completed'] as $st): ?>
                                                    <option value="<?= $st ?>" <?= $row['status'] === $st ? 'selected' : '' ?>><?= $st ?></option>
                                                <?php endforeach; ?>
                                            </select>
                                        </form>
                                    </td>
                                    <td class="px-5 py-4 align-top text-right">
                                        <form method="POST" onsubmit="return confirm('Delete this booking?');">
                                            <input type="hidden" name="action" value="delete_booking">
                                            <input type="hidden" name="id" value="<?= (int)$row['id'] ?>">
                                            <button type="submit" class="text-xs text-red-600 hover:text-red-800 font-medium">Delete</button>
                                        </form>
                                    </td>
                                </tr>
                            <?php endwhile; ?>
                        <?php else: ?>
                            <tr><td colspan="7" class="px-5 py-10 text-center text-gray-400">No bookings recorded yet.</td></tr>
                        <?php endif; ?>
                    </tbody>
                </table>
            </div>
        </section>

        <!-- TAB 2: AI QUOTES -->
        <section id="panel-quotes" class="tab-panel hidden bg-white rounded-2xl border border-gray-200 overflow-hidden">
            <div class="overflow-x-auto">
                <table class="w-full text-left text-sm">
                    <thead class="bg-gray-50 border-b border-gray-200 text-xs uppercase text-gray-500">
                        <tr>
                            <th class="px-5 py-3.5">ID</th>
                            <th class="px-5 py-3.5">Detected Issue</th>
                            <th class="px-5 py-3.5">Estimated Range</th>
                            <th class="px-5 py-3.5">Recommended Service</th>
                            <th class="px-5 py-3.5">Date</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-gray-100">
                        <?php if ($aiQuotes && $aiQuotes->num_rows > 0): ?>
                            <?php while ($row = $aiQuotes->fetch_assoc()): ?>
                                <tr class="hover:bg-gray-50/60">
                                    <td class="px-5 py-4 font-mono text-xs text-gray-500">#<?= (int)$row['id'] ?></td>
                                    <td class="px-5 py-4 font-medium"><?= htmlspecialchars($row['detected_issue']) ?></td>
                                    <td class="px-5 py-4 text-emerald-700 font-semibold"><?= htmlspecialchars($row['estimated_range']) ?></td>
                                    <td class="px-5 py-4"><?= htmlspecialchars($row['recommended_service']) ?></td>
                                    <td class="px-5 py-4 text-xs text-gray-500"><?= date("d M Y, h:i A", strtotime($row['created_at'])) ?></td>
                                </tr>
                            <?php endwhile; ?>
                        <?php else: ?>
                            <tr><td colspan="5" class="px-5 py-10 text-center text-gray-400">No AI photo quotes saved yet.</td></tr>
                        <?php endif; ?>
                    </tbody>
                </table>
            </div>
        </section>

        <!-- TAB 3: MEMBERSHIPS -->
        <section id="panel-memberships" class="tab-panel hidden bg-white rounded-2xl border border-gray-200 overflow-hidden">
            <div class="overflow-x-auto">
                <table class="w-full text-left text-sm">
                    <thead class="bg-gray-50 border-b border-gray-200 text-xs uppercase text-gray-500">
                        <tr>
                            <th class="px-5 py-3.5">Member</th>
                            <th class="px-5 py-3.5">Plan</th>
                            <th class="px-5 py-3.5">Price</th>
                            <th class="px-5 py-3.5">Joined</th>
                            <th class="px-5 py-3.5">Status</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-gray-100">
                        <?php if ($memberships && $memberships->num_rows > 0): ?>
                            <?php while ($row = $memberships->fetch_assoc()): ?>
                                <tr class="hover:bg-gray-50/60">
                                    <td class="px-5 py-4 font-medium"><?= htmlspecialchars($row['customer_name']) ?></td>
                                    <td class="px-5 py-4"><?= htmlspecialchars($row['plan_name']) ?></td>
                                    <td class="px-5 py-4 font-semibold">₹<?= number_format($row['price'], 2) ?></td>
                                    <td class="px-5 py-4 text-xs text-gray-500"><?= date("d M Y", strtotime($row['joined_at'])) ?></td>
                                    <td class="px-5 py-4">
                                        <form method="POST">
                                            <input type="hidden" name="action" value="update_membership_status">
                                            <input type="hidden" name="id" value="<?= (int)$row['id'] ?>">
                                            <select name="status" onchange="this.form.submit()" class="text-xs border border-gray-300 rounded-lg px-2.5 py-1.5 bg-white">
                                                <option value="Active" <?= $row['status'] === 'Active' ? 'selected' : '' ?>>Active</option>
                                                <option value="Expired" <?= $row['status'] === 'Expired' ? 'selected' : '' ?>>Expired</option>
                                            </select>
                                        </form>
                                    </td>
                                </tr>
                            <?php endwhile; ?>
                        <?php else: ?>
                            <tr><td colspan="5" class="px-5 py-10 text-center text-gray-400">No AMC memberships yet.</td></tr>
                        <?php endif; ?>
                    </tbody>
                </table>
            </div>
        </section>

        <!-- TAB 4: WARRANTY CLAIMS -->
        <section id="panel-warranties" class="tab-panel hidden bg-white rounded-2xl border border-gray-200 overflow-hidden">
            <div class="overflow-x-auto">
                <table class="w-full text-left text-sm">
                    <thead class="bg-gray-50 border-b border-gray-200 text-xs uppercase text-gray-500">
                        <tr>
                            <th class="px-5 py-3.5">Original Service</th>
                            <th class="px-5 py-3.5">Issue Note</th>
                            <th class="px-5 py-3.5">Claimed On</th>
                            <th class="px-5 py-3.5">Status</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-gray-100">
                        <?php if ($warranties && $warranties->num_rows > 0): ?>
                            <?php while ($row = $warranties->fetch_assoc()): ?>
                                <tr class="hover:bg-gray-50/60">
                                    <td class="px-5 py-4 font-medium"><?= htmlspecialchars($row['original_service']) ?></td>
                                    <td class="px-5 py-4 text-gray-600"><?= htmlspecialchars($row['issue_note']) ?></td>
                                    <td class="px-5 py-4 text-xs text-gray-500"><?= date("d M Y, h:i A", strtotime($row['claimed_at'])) ?></td>
                                    <td class="px-5 py-4">
                                        <form method="POST">
                                            <input type="hidden" name="action" value="update_warranty_status">
                                            <input type="hidden" name="id" value="<?= (int)$row['id'] ?>">
                                            <select name="status" onchange="this.form.submit()" class="text-xs border border-gray-300 rounded-lg px-2.5 py-1.5 bg-white">
                                                <?php foreach (['Pending', 'Scheduled', 'Resolved'] as $st): ?>
                                                    <option value="<?= $st ?>" <?= $row['status'] === $st ? 'selected' : '' ?>><?= $st ?></option>
                                                <?php endforeach; ?>
                                            </select>
                                        </form>
                                    </td>
                                </tr>
                            <?php endwhile; ?>
                        <?php else: ?>
                            <tr><td colspan="4" class="px-5 py-10 text-center text-gray-400">No warranty claims yet.</td></tr>
                        <?php endif; ?>
                    </tbody>
                </table>
            </div>
        </section>

    </main>

    <script>
        function switchTab(tabName) {
            document.querySelectorAll('.tab-panel').forEach(p => p.classList.add('hidden'));
            document.querySelectorAll('.tab-btn').forEach(b => {
                b.classList.remove('border-gray-900', 'text-gray-900', 'font-semibold');
                b.classList.add('border-transparent', 'text-gray-500', 'font-medium');
            });

            document.getElementById('panel-' + tabName).classList.remove('hidden');
            const activeBtn = document.getElementById('tab-' + tabName);
            activeBtn.classList.remove('border-transparent', 'text-gray-500', 'font-medium');
            activeBtn.classList.add('border-gray-900', 'text-gray-900', 'font-semibold');
        }
    </script>
</body>
</html>
<?php $conn->close(); ?>