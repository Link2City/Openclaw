# Milestone 1 Handover

## What is included
- Live intake engine running on client VPS
- PM2-managed Node service
- Nginx reverse proxy
- REI Reply webhook endpoint
- Prompt file editable by client
- Config file editable by client
- Modular services structure

## Main paths
- App entry: `/opt/land-agent/app.js`
- Prompts: `/opt/land-agent/prompts/lead-extraction.txt`
- Config: `/opt/land-agent/config/workflow.json`
- Services:
  - `/opt/land-agent/services/webhookHandler.js`
  - `/opt/land-agent/services/extractor.js`
  - `/opt/land-agent/services/dnc.js`
  - `/opt/land-agent/services/sheets.js`

## Health check
- `GET /health`

## Webhook endpoint
- `POST /webhook/reireply`

## PM2 commands
- `pm2 list`
- `pm2 restart land-agent --update-env`
- `pm2 logs land-agent`
- `pm2 save`

## Nginx
- Reverse proxy from port 80 to localhost:3000

## Notes
- Google Sheets is optional for Milestone 1
- If Google credentials are not configured, system will skip sheet writes without crashing
- OpenAI key is optional for Milestone 1 fallback mode
