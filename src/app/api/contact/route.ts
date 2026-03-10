import { Resend } from 'resend'
import { z } from 'zod'

const resend = new Resend(process.env.RESEND_API_KEY)

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  message: z.string().min(10),
})

export async function POST(req: Request) {
  try {
    const body = await req.json() as unknown
    const result = schema.safeParse(body)
    if (!result.success) return Response.json({ error: 'Invalid fields' }, { status: 400 })

    const { name, email, message } = result.data

    if (!process.env.RESEND_API_KEY) {
      return Response.json({ success: true }) // dev mode
    }

    await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL || 'hello@mutedays.com',
      to: 'hello@mutedays.com',
      replyTo: email,
      subject: `New message from ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
    })

    return Response.json({ success: true })
  } catch {
    return Response.json({ error: 'Failed to send' }, { status: 500 })
  }
}
