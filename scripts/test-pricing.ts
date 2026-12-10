import assert from "node:assert/strict";
import { buildQuote, emptySelection, type Selection } from "../src/lib/pricing";

const q = (s: Partial<Selection>) => buildQuote({ ...emptySelection, ...s });

assert.equal(q({}).firstMonth, 0);

// CRM implementation forces the licence
let r = q({ oneTime: ["crm"] });
assert.equal(r.initial, 800);
assert.equal(r.monthly, 75);

// Transformation swallows CRM + Marketing: no double charge
r = q({ oneTime: ["transformation", "crm", "marketing"] });
assert.equal(r.initial, 4000);
assert.equal(r.monthly, 75);
assert.equal(r.included.length, 2);

// Premium already includes GBP, maintenance and Meta Ads management
r = q({ monthly: "premium", addons: ["gbp", "maintenance", "metaAds", "googleAds", "hosting"] });
assert.equal(r.monthly, 2000 + 600 + 35);
assert.equal(r.included.length, 3);

// Growth includes Meta Ads only
r = q({ monthly: "growth", addons: ["metaAds", "gbp"], crmLicense: true });
assert.equal(r.monthly, 1200 + 75 + 350);

// Licence counted exactly once
r = q({ oneTime: ["crm"], monthly: "presence", crmLicense: true });
assert.equal(r.monthly, 650 + 75);
assert.equal(r.firstMonth, 800 + 650 + 75);

console.log("pricing tests passed");
