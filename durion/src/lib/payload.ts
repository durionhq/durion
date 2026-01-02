// Payload CMS client - only used when CMS is configured
// This file is safe to import even when Payload packages are not installed

let getPayload: any = null
let config: any = null

try {
  const payloadModule = require('payload')
  getPayload = payloadModule.getPayload
  config = require('../payload.config').default
} catch (error) {
  // Payload CMS not installed - this is expected when using mock data
  console.log('Payload CMS not available - using mock data')
}

let cached = (global as any).payload

if (!cached) {
  cached = (global as any).payload = { client: null, promise: null }
}

export const getPayloadClient = async () => {
  if (!getPayload || !config) {
    throw new Error('Payload CMS is not configured. Install Payload CMS packages or use mock data.')
  }

  if (cached.client) {
    return cached.client
  }

  if (!cached.promise) {
    cached.promise = getPayload({ config })
  }

  try {
    cached.client = await cached.promise
  } catch (e) {
    cached.promise = null
    throw e
  }

  return cached.client
}

