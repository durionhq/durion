// Server entry point for Payload CMS
// This file is optional when using Next.js as Next.js handles the server
// Only used when Payload CMS is installed

async function start() {
  try {
    const { getPayload } = require('payload')
    const config = require('./payload.config').default
    const payload = await getPayload({ config })
    
    // Start your custom server here
    // For Next.js, this file is optional as Next.js handles the server
  } catch (error) {
    console.log('Payload CMS not available - using mock data')
  }
}

// Only start if not in Next.js environment
if (typeof window === 'undefined' && !process.env.NEXT_RUNTIME) {
  start()
}

