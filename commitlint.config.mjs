// Conventional Commits 1.0.0, enforced on local commits (.husky/commit-msg)
// and on PR titles (.github/workflows/pr-title.yml).
const commitlintConfig = {
  extends: ["@commitlint/config-conventional"],
};

export default commitlintConfig;
