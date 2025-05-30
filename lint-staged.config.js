// lint-staged configuration for Refactr. Add file matchers and scripts to run on staged files before commit.
module.exports = {
  '**/*.{js,jsx,ts,tsx}': ['eslint --fix', 'prettier --write'],
  '**/*.{json,md,css,scss}': ['prettier --write'],
}; 