const { extractLeadData } = require('./extractor');
const { checkDncStatus } = require('./dnc');
const { writeLeadToSheets } = require('./sheets');

async function handleReiReplyWebhook(payload) {
  console.log('Incoming payload:', JSON.stringify(payload, null, 2));

  const extracted = await extractLeadData(payload);
  const dnc = checkDncStatus(payload);

  let targetTab = 'All Replies';

  if (dnc.isDnc) {
    targetTab = 'DNC';
  } else if (extracted.isMortgageDefaultLead) {
    targetTab = 'Mortgage Default Leads';
  } else if (extracted.isPositiveLead) {
    targetTab = 'Positive Leads';
  }

  await writeLeadToSheets({
    payload,
    extracted,
    dnc,
    targetTab
  });

  return {
    success: true,
    targetTab,
    extracted,
    dnc
  };
}

module.exports = { handleReiReplyWebhook };
