<?php
header("Content-Type: application/json");
require_once "db.php";

$rawInput = file_get_contents("php://input");
$data = json_decode($rawInput, true);

if (!$data || !isset($data['action'])) {
    http_response_code(400);
    echo json_encode(["success" => false, "error" => "Invalid request or missing action"]);
    exit;
}

$action = $data['action'];

switch ($action) {
    case "create_booking":
        $bookingRef  = "AH-" . strtoupper(substr(md5(uniqid()), 0, 6));
        $name        = $data['customer_name'] ?? 'Guest User';
        $phone       = $data['customer_phone'] ?? '';
        $address     = $data['address'] ?? 'Saved Home Address';
        $services    = json_encode($data['services'] ?? []);
        $total       = floatval($data['total_amount'] ?? 0);
        $type        = $data['booking_type'] ?? 'standard';
        $slot        = $data['scheduled_slot'] ?? 'Next Available';
        $preferences = json_encode($data['preferences'] ?? []);
        $startOtp    = strval(rand(1000, 9999));
        $endOtp      = strval(rand(1000, 9999));

        $stmt = $conn->prepare("INSERT INTO bookings (booking_ref, customer_name, customer_phone, address, services_json, total_amount, booking_type, scheduled_slot, preferences_json, start_otp, end_otp) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)");
        $stmt->bind_param("sssssdsssss", $bookingRef, $name, $phone, $address, $services, $total, $type, $slot, $preferences, $startOtp, $endOtp);

        if ($stmt->execute()) {
            echo json_encode([
                "success" => true,
                "booking_ref" => $bookingRef,
                "start_otp" => $startOtp,
                "end_otp" => $endOtp
            ]);
        } else {
            echo json_encode(["success" => false, "error" => $stmt->error]);
        }
        $stmt->close();
        break;

    case "save_ai_quote":
        $issue   = $data['detected_issue'] ?? 'General Issue';
        $range   = $data['estimated_range'] ?? '₹499 - ₹999';
        $service = $data['recommended_service'] ?? 'Inspection';

        $stmt = $conn->prepare("INSERT INTO ai_quotes (detected_issue, estimated_range, recommended_service) VALUES (?, ?, ?)");
        $stmt->bind_param("sss", $issue, $range, $service);

        if ($stmt->execute()) {
            echo json_encode(["success" => true, "quote_id" => $stmt->insert_id]);
        } else {
            echo json_encode(["success" => false, "error" => $stmt->error]);
        }
        $stmt->close();
        break;

    case "join_membership":
        $name  = $data['customer_name'] ?? 'Guest User';
        $plan  = $data['plan_name'] ?? 'AuraHome Annual AMC';
        $price = floatval($data['price'] ?? 0);

        $stmt = $conn->prepare("INSERT INTO memberships (customer_name, plan_name, price) VALUES (?, ?, ?)");
        $stmt->bind_param("ssd", $name, $plan, $price);

        if ($stmt->execute()) {
            echo json_encode(["success" => true, "membership_id" => $stmt->insert_id]);
        } else {
            echo json_encode(["success" => false, "error" => $stmt->error]);
        }
        $stmt->close();
        break;

    case "claim_warranty":
        $service = $data['original_service'] ?? 'Past Service';
        $note    = $data['issue_note'] ?? 'Free re-visit requested';

        $stmt = $conn->prepare("INSERT INTO warranty_claims (original_service, issue_note) VALUES (?, ?)");
        $stmt->bind_param("ss", $service, $note);

        if ($stmt->execute()) {
            echo json_encode(["success" => true, "claim_id" => $stmt->insert_id]);
        } else {
            echo json_encode(["success" => false, "error" => $stmt->error]);
        }
        $stmt->close();
        break;

    default:
        http_response_code(400);
        echo json_encode(["success" => false, "error" => "Unknown action"]);
}

$conn->close();
?>