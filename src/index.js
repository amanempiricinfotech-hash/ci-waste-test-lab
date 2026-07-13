import axios from "axios";
import groupBy from "lodash/groupBy.js";

export function summarizeFindings(findings) {
  const grouped = groupBy(findings, "category");

  return Object.fromEntries(
    Object.entries(grouped).map(([category, items]) => [
      category,
      {
        count: items.length,
        wastedMinutes: items.reduce(
          (total, item) => total + item.wastedMinutes,
          0,
        ),
      },
    ]),
  );
}

export function createAnalyzerClient(baseURL) {
  return axios.create({
    baseURL,
    headers: { "user-agent": "ci-waste-test-lab" },
    timeout: 5_000,
  });
}
