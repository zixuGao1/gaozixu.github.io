import test from "node:test";
import assert from "node:assert/strict";
import { loadConfigs, validateConfigs } from "./config-validation.js";
import { papers, previews } from "./fixtures/publications.js";
import { parseConfig } from "../src/utils/parseConfig.js";

function loadExampleConfigs() {
  const config = loadConfigs();
  config["publications.json"] = structuredClone(papers);
  config["publication-previews.json"] = structuredClone(previews);
  return config;
}

test("current configuration and asset references are valid", () => {
  assert.deepEqual(validateConfigs(loadConfigs()), []);
});
test("JSONC supports comments without corrupting strings", () => {
  const source = '{ // heading\n "url": "https://example.com/*keep*/", /* note */ "value": 1 }';
  assert.equal(parseConfig(source, "theme.jsonc", true).url, "https://example.com/*keep*/");
  assert.throws(() => parseConfig(source, "content.json"), /content.json:1:/);
  assert.throws(() => parseConfig('{"value":}', "broken.json"), /broken.json:1:/);
});
test("missing required fields report their file and location", () => {
  const config = loadExampleConfigs();
  delete config["hero.json"].primaryLinks;
  assert.match(validateConfigs(config, () => true).join("\n"), /hero.json.*primaryLinks/);
});
test("duplicate publication IDs and unknown preview IDs are rejected", () => {
  const config = loadExampleConfigs();
  config["publications.json"][1].id = config["publications.json"][0].id;
  const errors = validateConfigs(config, () => true).join("\n");
  assert.match(errors, /duplicate ID/);
  assert.match(errors, /budget: no publication/);
});
test("publications without custom previews are valid", () => {
  const config = loadExampleConfigs();
  config["publication-previews.json"] = {};
  assert.deepEqual(validateConfigs(config, () => true), []);
});
test("missing assets and invalid chart values are rejected", () => {
  const config = loadExampleConfigs();
  config["publication-previews.json"]["comparison"].rows[0].value = "2";
  const errors = validateConfigs(config, () => false).join("\n");
  assert.match(errors, /asset not found/);
  assert.match(errors, /rows\/0\/value/);
});
test("layout-specific fields and unknown keys are checked", () => {
  const config = loadExampleConfigs();
  delete config["publication-previews.json"].budget.ablationRows;
  assert.match(validateConfigs(config, () => true).join("\n"), /ablationRows: required/);
  config["education.json"].enable = true;
  assert.match(validateConfigs(config, () => true).join("\n"), /additionalProperty.*enable/);
});

test("fixed templates support minimal basic, narrative and legacy layout configs", () => {
  const config = loadExampleConfigs();
  const original = config["publication-previews.json"]["comparison"];
  config["publication-previews.json"]["comparison"] = { template: "basic", abstractExpanded: true };
  assert.deepEqual(validateConfigs(config, () => true), []);
  config["publication-previews.json"]["comparison"] = {
    template: "narrative", takeaway: original.takeaway, intro: original.intro,
    headline: original.headline, method: original.method, figure: original.figure,
    figureCaption: original.figureCaption, steps: original.steps,
    blendFigureBackground: false, labels: { idea: "Research question" },
  };
  assert.deepEqual(validateConfigs(config, () => true), []);
  delete config["publication-previews.json"]["comparison"].figure;
  assert.match(validateConfigs(config, () => true).join("\n"), /figure: required for narrative/);
  config["publication-previews.json"]["comparison"] = { ...original, layout: original.template };
  delete config["publication-previews.json"]["comparison"].template;
  assert.deepEqual(validateConfigs(config, () => true), []);
});
