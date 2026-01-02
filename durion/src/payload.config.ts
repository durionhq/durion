// Payload CMS Configuration
// This file exports an empty config when Payload CMS is not installed
// Install Payload CMS packages to use the full configuration

import path from 'path'

// Default export - returns empty config when Payload is not installed
// This allows the file to be imported without errors
const config = {}

export default config

// Note: When Payload CMS packages are installed, replace this file with the full configuration
// See the original payload.config.ts structure in the git history
