function checkDncStatus(payload) {
  const text = JSON.stringify(payload || {}).toLowerCase();

  const dncKeywords = [
    'stop',
    'remove',
    'unsubscribe',
    'quit',
    'do not contact',
    'dont contact'
  ];

  const matched = dncKeywords.find(keyword => text.includes(keyword));

  return {
    isDnc: Boolean(matched),
    matchedKeyword: matched || null
  };
}

module.exports = { checkDncStatus };
