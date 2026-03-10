import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(req: Request) {
  try {
    const { email } = await req.json() as { email?: string }
    if (!email) return Response.json({ error: 'Email required' }, { status: 400 })

    if (!process.env.RESEND_API_KEY || !process.env.RESEND_AUDIENCE_ID) {
      return Response.json({ success: true }) // dev mode
    }

    await resend.contacts.create({
      email,
      audienceId: process.env.RESEND_AUDIENCE_ID,
    })

    return Response.json({ success: true })
  } catch {
    return Response.json({ error: 'Failed to subscribe' }, { status: 500 })
  }
}
