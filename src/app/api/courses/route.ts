import { NextResponse } from 'next/server'
import couurses from './data.json'

export async function GET() {
  return NextResponse.json(couurses)
}
