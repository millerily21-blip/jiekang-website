/**
 * Google Ads automated reporting exporter for Jiekang Rescue.
 *
 * How to use:
 * 1. Create a Google Sheet and copy its full URL.
 * 2. Paste the URL into SPREADSHEET_URL below.
 * 3. In Google Ads, go to Tools > Bulk actions > Scripts, create a new script,
 *    paste this file, authorize it, preview, then schedule it daily.
 * 4. Share the Google Sheet as view-only with whoever needs to monitor results.
 *
 * This script is read/reporting oriented: it writes Google Ads reports into a
 * spreadsheet and does not change campaigns, budgets, bids, keywords, or ads.
 */

const SPREADSHEET_URL = 'PASTE_GOOGLE_SHEET_URL_HERE';
// Use 'ALL_TIME' for lifetime data, or ranges like 'LAST_30_DAYS' / 'LAST_MONTH'.
const DATE_RANGE = 'ALL_TIME';
const ROW_LIMIT = 5000;

function main() {
  if (SPREADSHEET_URL === 'PASTE_GOOGLE_SHEET_URL_HERE') {
    throw new Error('Please set SPREADSHEET_URL before running this script.');
  }

  const spreadsheet = SpreadsheetApp.openByUrl(SPREADSHEET_URL);
  writeMetadata(spreadsheet);

  exportReport_(spreadsheet, 'campaigns', `
    SELECT
      campaign.name,
      campaign.status,
      campaign.advertising_channel_type,
      metrics.impressions,
      metrics.clicks,
      metrics.ctr,
      metrics.average_cpc,
      metrics.cost_micros,
      metrics.conversions,
      metrics.cost_per_conversion,
      metrics.conversions_value,
      metrics.all_conversions
    FROM campaign
    WHERE campaign.status != 'REMOVED'
      ${dateCondition_()}
    ORDER BY metrics.cost_micros DESC
    LIMIT ${ROW_LIMIT}
  `);

  exportReport_(spreadsheet, 'ad_groups', `
    SELECT
      campaign.name,
      ad_group.name,
      ad_group.status,
      metrics.impressions,
      metrics.clicks,
      metrics.ctr,
      metrics.average_cpc,
      metrics.cost_micros,
      metrics.conversions,
      metrics.cost_per_conversion,
      metrics.conversions_value,
      metrics.all_conversions
    FROM ad_group
    WHERE ad_group.status != 'REMOVED'
      ${dateCondition_()}
    ORDER BY metrics.cost_micros DESC
    LIMIT ${ROW_LIMIT}
  `);

  exportReport_(spreadsheet, 'keywords', `
    SELECT
      campaign.name,
      ad_group.name,
      ad_group_criterion.keyword.text,
      ad_group_criterion.keyword.match_type,
      ad_group_criterion.status,
      metrics.impressions,
      metrics.clicks,
      metrics.ctr,
      metrics.average_cpc,
      metrics.cost_micros,
      metrics.conversions,
      metrics.cost_per_conversion,
      metrics.conversions_value,
      metrics.all_conversions
    FROM keyword_view
    WHERE ad_group_criterion.status != 'REMOVED'
      ${dateCondition_()}
    ORDER BY metrics.cost_micros DESC
    LIMIT ${ROW_LIMIT}
  `);

  exportReport_(spreadsheet, 'search_terms', `
    SELECT
      campaign.name,
      ad_group.name,
      search_term_view.search_term,
      metrics.impressions,
      metrics.clicks,
      metrics.ctr,
      metrics.average_cpc,
      metrics.cost_micros,
      metrics.conversions,
      metrics.cost_per_conversion,
      metrics.conversions_value,
      metrics.all_conversions
    FROM search_term_view
    WHERE metrics.impressions > 0
      ${dateCondition_()}
    ORDER BY metrics.cost_micros DESC
    LIMIT ${ROW_LIMIT}
  `);

  exportReport_(spreadsheet, 'devices', `
    SELECT
      campaign.name,
      segments.device,
      metrics.impressions,
      metrics.clicks,
      metrics.ctr,
      metrics.average_cpc,
      metrics.cost_micros,
      metrics.conversions,
      metrics.cost_per_conversion,
      metrics.conversions_value,
      metrics.all_conversions
    FROM campaign
    WHERE campaign.status != 'REMOVED'
      ${dateCondition_()}
    ORDER BY metrics.cost_micros DESC
    LIMIT ${ROW_LIMIT}
  `);

  exportReport_(spreadsheet, 'geo', `
    SELECT
      campaign.name,
      geographic_view.country_criterion_id,
      metrics.impressions,
      metrics.clicks,
      metrics.ctr,
      metrics.average_cpc,
      metrics.cost_micros,
      metrics.conversions,
      metrics.cost_per_conversion,
      metrics.conversions_value,
      metrics.all_conversions
    FROM geographic_view
    WHERE metrics.impressions > 0
      ${dateCondition_()}
    ORDER BY metrics.cost_micros DESC
    LIMIT ${ROW_LIMIT}
  `);
}


function dateCondition_() {
  return DATE_RANGE === 'ALL_TIME' ? '' : `AND segments.date DURING ${DATE_RANGE}`;
}

function exportReport_(spreadsheet, sheetName, query) {
  const sheet = getOrCreateSheet_(spreadsheet, sheetName);
  sheet.clearContents();
  const report = AdsApp.report(query);
  report.exportToSheet(sheet);
  sheet.setFrozenRows(1);
  sheet.autoResizeColumns(1, Math.max(1, sheet.getLastColumn()));
}

function writeMetadata(spreadsheet) {
  const sheet = getOrCreateSheet_(spreadsheet, 'readme');
  sheet.clearContents();
  sheet.getRange(1, 1, 8, 2).setValues([
    ['Report generated at', new Date()],
    ['Account customer ID', AdsApp.currentAccount().getCustomerId()],
    ['Account name', AdsApp.currentAccount().getName()],
    ['Date range', DATE_RANGE],
    ['Row limit per report', ROW_LIMIT],
    ['Reports', 'campaigns, ad_groups, keywords, search_terms, devices, geo'],
    ['Mode', 'Reporting only; no campaign changes'],
    ['Next step', 'Share this sheet view-only for monitoring and optimization review'],
  ]);
  sheet.autoResizeColumns(1, 2);
}

function getOrCreateSheet_(spreadsheet, sheetName) {
  const existingSheet = spreadsheet.getSheetByName(sheetName);
  return existingSheet || spreadsheet.insertSheet(sheetName);
}
