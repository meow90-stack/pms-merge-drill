README.md: Kept the loyalty discount rule and upstream round-up rule.
package.json: Kept upstream version 2.0.0.
src/index.mjs: Preserved FEATURE and added POLICY.
src/pricing.mjs: Combined upstream baseRateCents and per-night tax with loyalty discount before tax.
test/report.test.mjs: Updated deposit expectation to 3001 for upstream round-up behaviour.
