# AI Voice Receptionist — n8n Workflow

This folder contains the real n8n automation backend for the AI voice receptionist.

## What it does

1. **Receives webhook** from voice AI provider (Vapi / Bland / Retell AI)
2. **Extracts** caller message, phone number, and session ID
3. **Calls OpenAI** to classify intent and generate a natural reply
4. **Books appointment** by checking available calendar slots and writing the booking
5. **Notifies staff** on Slack with call summary
6. **Responds** back to the voice AI provider with the spoken reply

## Flow diagram

```
Voice AI Webhook
      |
Extract Caller Input
      |
OpenAI Intent + Reply
      |
Parse AI Response
      |
   Is Booking?
   /         \
Yes          No
 |            |
Check        Pass Through
Calendar       |
Slots          |
 |             |
Prepare        |
Slots          |
 |             |
Book           |
Appointment    |
 \            /
  \          /
   Build Voice Response
          |
   Notify Staff on Slack
          |
   Respond to Voice AI
```

## How to import

1. Start n8n locally or in cloud
2. Go to **Workflows → Add Workflow**
3. Click the **⋯ menu → Import from file**
4. Select `ai-voice-receptionist-workflow.json`
5. Configure credentials:
   - **OpenAI API key**
   - **Slack API key**
   - **Calendar/practice management API** (replace example URLs with real ones)
   - **Voice AI provider webhook** (Vapi/Bland/Retell)

## Webhook URL

After activating the workflow, n8n will provide a webhook URL like:

```
https://your-n8n-instance/webhook/voice-agent-webhook
```

Use this as the webhook destination in your voice AI provider dashboard.

## Required API keys

| Service | Key | Where to get |
|---------|-----|--------------|
| OpenAI | `OPENAI_API_KEY` | https://platform.openai.com |
| Slack | `SLACK_API_KEY` | https://api.slack.com/apps |
| Calendar | Practice management API | Dentrix / Open Dental / Cal.com / Google Calendar |
| Voice provider | Provider API key | Vapi / Bland / Retell AI |

## Mock vs. real

By default the workflow includes:
- **Mock calendar slots** for safe testing
- **Example calendar API URLs** that must be replaced

Before production:
1. Replace `https://api.clinic-calendar.example.com` with your real practice management system API
2. Update the clinic context in the "Extract Caller Input" node
3. Test with a real voice AI provider account
4. Enable HIPAA compliance (BAA with voice provider, encryption, audit logs)

## Local testing

Trigger the webhook manually with curl:

```bash
curl -X POST https://your-n8n-instance/webhook/voice-agent-webhook \
  -H "Content-Type: application/json" \
  -d '{
    "message": "I want to book a cleaning appointment",
    "phone": "+15551234567",
    "sessionId": "test-001"
  }'
```
