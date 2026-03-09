require('dotenv').config();
const express = require('express');
const { handleReiReplyWebhook } = require('./services/webhookHandler');

const app = express();
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({
    status: 'running',
    service: 'land-agent',
    milestone: '1'
  });
});

app.post('/webhook/reireply', async (req, res) => {
  try {
    const result = await handleReiReplyWebhook(req.body);
    return res.status(200).json(result);
  } catch (error) {
    console.error('Webhook processing error:', error);
    return res.status(500).json({
      success: false,
      error: 'Webhook processing failed'
    });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
