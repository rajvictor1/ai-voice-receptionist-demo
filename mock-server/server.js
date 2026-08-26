const express = require("express");

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3001;

// AI Voice Receptionist — Mock Backend
// Simulates the same logic that the n8n workflow will run in production

app.post("/voice-agent-mock", (req, res) => {
  const body = req.body || {};
  const callerMessage = body.message || body.transcript || "Hello";
  const callerPhone = body.phone || body.from || body.caller_id || "+1-unknown";
  const sessionId = body.sessionId || body.call_id || Date.now().toString();

  // Step 1: Extract input
  const clinicContext =
    "Bright Smile Dental. Hours: Mon-Fri 9AM-6PM, Sat 9AM-2PM. Services: cleanings, fillings, crowns, emergency dentistry. Insurance: Delta Dental, Cigna, MetLife.";

  // Step 2: Mock OpenAI intent classification + reply
  const msg = callerMessage.toLowerCase();
  let intent = "other";
  let reply = "Thank you for calling Bright Smile Dental. How can I help you today?";
  let needsTransfer = false;

  if (
    msg.includes("book") ||
    msg.includes("appointment") ||
    msg.includes("cleaning") ||
    msg.includes("schedule")
  ) {
    intent = "book_appointment";
    reply =
      "I'd be happy to book that for you. We have slots available tomorrow. Let me prepare the options.";
  } else if (
    msg.includes("emergency") ||
    msg.includes("pain") ||
    msg.includes("urgent")
  ) {
    intent = "emergency";
    reply =
      "That sounds urgent. I'm transferring you to our on-call team now. Please hold.";
    needsTransfer = true;
  } else if (
    msg.includes("hour") ||
    msg.includes("open") ||
    msg.includes("insurance") ||
    msg.includes("price")
  ) {
    intent = "ask_question";
    reply =
      "We are open Monday through Friday 9 AM to 6 PM, and Saturday 9 AM to 2 PM. We accept Delta Dental, Cigna, and MetLife.";
  }

  // Step 3: Mock calendar slot check + booking (only for booking intent)
  let bookedSlot = null;
  let appointmentId = null;
  let dateStr = null;
  let timeStr = null;

  if (intent === "book_appointment") {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    bookedSlot = tomorrow.toISOString().split("T")[0] + "T10:00:00";
    appointmentId = "APT-" + Date.now();

    const d = new Date(bookedSlot);
    dateStr = d.toLocaleDateString("en-US", {
      weekday: "long",
      month: "short",
      day: "numeric",
    });
    timeStr = d.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
    });

    reply += ` I've booked you for ${dateStr} at ${timeStr}. Your confirmation number is ${appointmentId}. We will send a text confirmation shortly.`;
  }

  // Step 4: Mock Slack notification
  const slackMessage = `🦷 *New AI Voice Interaction*

Intent: ${intent}
Phone: ${callerPhone}
Booked: ${bookedSlot || "N/A"}
Confirmation: ${appointmentId || "N/A"}
Needs Transfer: ${needsTransfer ? "YES" : "No"}

Reply sent: ${reply}`;
  console.log("[MOCK SLACK NOTIFY]\n" + slackMessage + "\n---");

  // Step 5: Respond to voice AI provider
  const response = {
    message: reply,
    intent,
    bookedSlot,
    appointmentId,
    needsTransfer,
    callerPhone,
    sessionId,
  };

  res.json(response);
});

app.get("/health", (req, res) => {
  res.json({ status: "ok", service: "ai-voice-receptionist-mock" });
});

app.listen(PORT, () => {
  console.log(`AI Voice Receptionist mock server running on port ${PORT}`);
  console.log(`Webhook endpoint: http://localhost:${PORT}/voice-agent-mock`);
});
