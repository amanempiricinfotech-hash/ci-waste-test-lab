# CI Waste Test Lab

This small Node.js project is an intentionally inefficient GitHub Actions fixture for exercising the CI Build Time Waste Root Cause Analyzer.

The two workflows deliberately repeat cold dependency installation, serialize independent lint/test/build work, duplicate their definitions, use old major versions of setup actions, and run the complete test suite twice.

## Local commands

```sh
npm install
npm run lint
npm test
npm run build
```
