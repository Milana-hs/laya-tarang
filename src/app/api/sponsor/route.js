import { NextResponse } from 'next/server'
import { supabase } from '../../lib/supabase'

export async function POST(request) {
  try {
    const body = await request.json()
    
    const { data, error } = await supabase
      .from('sponsors')
      .insert([body])
      .select()

    if (error) {
      console.error('Supabase error:', error)
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 500 }
      )
    }

    return NextResponse.json(
      { success: true, data },
      { status: 200 }
    )
  } catch (error) {
    console.error('Server error:', error)
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    )
  }
}