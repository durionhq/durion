import { NextRequest, NextResponse } from 'next/server'

// Payload CMS Admin routes - only works when Payload is installed
async function handleRequest(request: NextRequest) {
  try {
    const { getPayload } = require('payload')
    const config = require('@/payload.config').default
    const payload = await getPayload({ config })
    return payload.router(request)
  } catch (error) {
    return NextResponse.json(
      { error: 'Payload CMS is not configured. Install Payload CMS packages to use the admin interface.' },
      { status: 503 }
    )
  }
}

export async function GET(request: NextRequest, { params }: { params: { segments?: string[] } }) {
  return handleRequest(request)
}

export async function POST(request: NextRequest, { params }: { params: { segments?: string[] } }) {
  return handleRequest(request)
}

export async function PUT(request: NextRequest, { params }: { params: { segments?: string[] } }) {
  return handleRequest(request)
}

export async function PATCH(request: NextRequest, { params }: { params: { segments?: string[] } }) {
  return handleRequest(request)
}

export async function DELETE(request: NextRequest, { params }: { params: { segments?: string[] } }) {
  return handleRequest(request)
}

