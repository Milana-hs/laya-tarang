import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

// --------------------------------------------------
// UNIVERSAL CORS HEADERS
// --------------------------------------------------
const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET,POST,OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
  "Access-Control-Allow-Credentials": "true"
};

// Helper to return CORS-wrapped response
function corsResponse(body, status = 200) {
  return NextResponse.json(body, {
    status,
    headers: corsHeaders
  });
}

// --------------------------------------------------
// OPTIONS — Required for iOS Safari
// --------------------------------------------------
export async function OPTIONS() {
  return NextResponse.json({}, { status: 200, headers: corsHeaders });
}

// --------------------------------------------------
// POST — Main registration handler
// --------------------------------------------------
export async function POST(req) {
  try {
    const formData = await req.formData();

    // Extract text fields
    const fields = {};
    formData.forEach((value, key) => {
      if (value instanceof File) return;
      fields[key] = value;
    });

    // Extract files
    const paymentFile = formData.get("payment_screenshot");
    const idCardFile = formData.get("id_card");

    // Required fields check
    const required = [
      "full_name", "age", "college_name", "college_id_number",
      "department", "year_of_study", "college_email",
      "mobile_number", "state", "city",
      "transaction_id", "agree_terms", "confirm_details"
    ];

    const missing = required.filter(f => !fields[f]);
    if (missing.length) {
      return corsResponse(
        { success: false, error: "Missing: " + missing.join(", ") },
        400
      );
    }

    // Parse selected events
    let selectedEvents = [];
    try {
      selectedEvents = JSON.parse(fields.selected_events || "[]");
    } catch (e) {
      return corsResponse(
        { success: false, error: "Invalid event selection format" },
        400
      );
    }

    if (!selectedEvents.length) {
      return corsResponse(
        { success: false, error: "No events selected" },
        400
      );
    }

    // Duplicate check
    const { data: existing, error: checkError } = await supabase
      .from("participants")
      .select("id, college_email, mobile_number, transaction_id")
      .or(
        `college_email.eq.${fields.college_email},mobile_number.eq.${fields.mobile_number},transaction_id.eq.${fields.transaction_id}`
      );

    if (checkError) {
      return corsResponse(
        { success: false, error: "Database check error" },
        500
      );
    }

    if (existing?.length) {
      return corsResponse(
        { success: false, error: "Duplicate registration detected." },
        400
      );
    }

    // ----------------------------------------------
    // FILE UPLOAD FUNCTION (CORS SAFE)
    // ----------------------------------------------
    async function uploadFile(file, prefix, id) {
      if (!file || file.size === 0) return null;

      const ext = file.name.split(".").pop();
      const filename = `${prefix}_${id}_${Date.now()}.${ext}`;

      try {
        const buffer = Buffer.from(await file.arrayBuffer());

        const { data, error } = await supabase.storage
          .from("documents")
          .upload(filename, buffer, {
            contentType: file.type,
            upsert: false
          });

        if (error) {
          console.error("Upload error:", error);
          return null;
        }

        const { data: urlData } = supabase
          .storage
          .from("documents")
          .getPublicUrl(data.path);

        return urlData.publicUrl;
      } catch (e) {
        console.error("Upload failure:", e);
        return null;
      }
    }

    // Upload files
    const paymentUrl = await uploadFile(
      paymentFile,
      "payment",
      fields.college_id_number
    );

    const idCardUrl = await uploadFile(
      idCardFile,
      "idcard",
      fields.college_id_number
    );

    // ----------------------------------------------
    // INSERT PARTICIPANT
    // ----------------------------------------------
    const participantData = {
      full_name: fields.full_name,
      age: parseInt(fields.age),
      college_name: fields.college_name,
      college_id_number: fields.college_id_number,
      department: fields.department,
      year_of_study: fields.year_of_study,
      college_email: fields.college_email,
      personal_email: fields.personal_email || null,
      mobile_number: fields.mobile_number,
      whatsapp_number: fields.whatsapp_number || null,
      state: fields.state,
      city: fields.city,
      competition_category: selectedEvents[0],
      selected_events: selectedEvents,
      instrument_type: fields.instrument_type || null,
      band_name: fields.band_name || null,
      band_members_count: fields.band_members_count
        ? parseInt(fields.band_members_count)
        : null,
      transaction_id: fields.transaction_id,
      payment_screenshot_url: paymentUrl,
      id_card_url: idCardUrl,
      agree_terms: fields.agree_terms === "true",
      confirm_details: fields.confirm_details === "true",
      status: "pending",
      payment_verified: false
    };

    const { data, error } = await supabase
      .from("participants")
      .insert([participantData])
      .select();

    if (error) {
      return corsResponse(
        { success: false, error: error.message },
        500
      );
    }

    return corsResponse(
      {
        success: true,
        data: data[0],
        message: "Registration submitted successfully!"
      },
      200
    );

  } catch (err) {
    console.error("Server error:", err);
    return corsResponse(
      { success: false, error: err.message },
      500
    );
  }
}
