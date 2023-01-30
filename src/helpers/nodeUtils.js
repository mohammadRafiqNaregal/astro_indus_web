/**
 * Format branch name to allow only limited charset
 * @param {String} branchName
 * @returns {String} normalized branchName
 */
const formatBranch = (branchName = "") => {
  return branchName.replace(/[^a-zA-Z0-9-/]/g, "-");
};

module.exports = {
  formatBranch,
};
