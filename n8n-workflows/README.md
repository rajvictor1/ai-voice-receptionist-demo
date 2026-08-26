# AI Voice Receptionist — n8n Workflow

This folder contains the real n8n automation backend for the AI voice receptionist.

![n8n Workflow Diagram](n8n-workflow-diagram.svg)

## What it does

1. **Receives webhook** from voice AI provider (Vapi / Bland / Retell AI)
2. **Extracts** caller message, phone number, and session ID
3. **Calls OpenAI** to classify intent and generate a natural reply
4. **Books appointment** by checking available calendar slots and writing the booking
5. **Notifies staff** on Slack with call summary
6. **Responds** back to the voice AI provider with the spoken reply

## Files

| File | Purpose |
|------|---------|
| `ai-voice-receptionist-mock.json` | **Fully working test workflow** with mock OpenAI/Slack/Calendar — no API keys needed |
| `ai-voice-receptionist-workflow.json` | **Production workflow template** with real OpenAI/Slack/Calendar HTTP nodes — needs API keys |
| `n8n-workflow-diagram.svg` | **Visual diagram** of the workflow flow |
| `README.md` | This documentation |

## Quick start — run the mock workflow

1. Start n8n locally:
   ```bash
   cd /tmp/n8n-local
   npx n8n start
   ```
2. Open http://localhost:5678
3. Import `ai-voice-receptionist-mock.json`
4. Activate the workflow
5. Test with curl:
   ```bash
   curl -X POST http://localhost:5678/webhook/voice-agent-mock \
     -H "Content-Type: application/json" \
     -d '{"message":"I want to book a cleaning appointment","phone":"+15551234567","sessionId":"test-001"}'
   ```

## Production setup

Use `ai-voice-receptionist-workflow.json` and configure:

| Service | Key | Where to get |
|---------|-----|--------------|
| OpenAI | `OPENAI_API_KEY` | https://platform.openai.com |
| Slack | `SLACK_API_KEY` | https://api.slack.com/apps |
| Calendar | Practice management API | Dentrix / Open Dental / Cal.com / Google Calendar |
| Voice provider | Provider API key | Vapi / Bland / Retell AI |

## Webhook URL

After activating, n8n provides:

```
https://your-n8n-instance/webhook/voice-agent-webhook
```

Use this in your voice AI provider dashboard.

## Important notes

- Mock workflow simulates AI responses so you can test the full flow immediately
- Production workflow uses real OpenAI, Slack, and calendar integrations
- Always sign a BAA and enable encryption/audit logs for HIPAA compliance
- Replace example calendar API URLs with your real practice management system

## Local n8n instance

Currently running on this machine:
- **Path:** `/tmp/n8n-local/`
- **URL:** http://localhost:5678/
- **Started via:** `npx n8n start` (npm install, not Docker)

## Screenshot

A real n8n UI screenshot can be added here once the Chrome remote debugging permission is approved. The diagram above shows the exact same flow.
