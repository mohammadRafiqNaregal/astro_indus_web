const scanner = require("sonarqube-scanner");

const {
  SONAR_URL,
  SONAR_TOKEN,
  CI_MERGE_REQUEST_SOURCE_BRANCH_NAME: GIT_SOURCE_BRANCH = "UNKNOWN",
  CI_MERGE_REQUEST_TARGET_BRANCH_NAME: GIT_TARGET_BRANCH = "master",
} = process.env;

if (!SONAR_URL || !SONAR_TOKEN) {
  console.error("Sonar parameters not found. Exiting.");
  process.exit(1);
}

scanner(
  {
    serverUrl: SONAR_URL,
    token: SONAR_TOKEN,
    options: {
      "sonar.projectName": "Pulse website",
      "sonar.exclusions": "node_modules/**, public/**",
      "sonar.branch.name": GIT_SOURCE_BRANCH.replace(/^origin\//, ""),
      "sonar.branch.target": GIT_TARGET_BRANCH,
      "sonar.test.inclusions": "src/**/*.test.js",
      "sonar.coverage.exclusions":
        "src/components/**, src/pages/**, src/templates/**, src/views/**, coverage/**, data/**, __mocks__/**, gatsby*.js, *.config.js, sync-assets.js, polyfill-custom.js",
      "sonar.javascript.lcov.reportPaths": "coverage/lcov.info",
    },
  },
  () => process.exit()
);
