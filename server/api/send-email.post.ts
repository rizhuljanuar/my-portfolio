export default defineEventHandler(async (event) => {
  try {
    const body = await readBody(event)

    // Validate required fields
    if (!body.name || !body.email || !body.message || !body.to) {
      throw createError({
        statusCode: 400,
        statusMessage: 'Missing required fields'
      })
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(body.email)) {
      throw createError({
        statusCode: 400,
        statusMessage: 'Invalid email format'
      })
    }

    // Create email content
    const emailContent = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
        <h2 style="color: #333; border-bottom: 2px solid #0ea5e9; padding-bottom: 10px;">New Contact Form Submission</h2>

        <div style="margin-bottom: 20px;">
          <h3 style="color: #555; margin-bottom: 10px;">From: ${body.name}</h3>
          <p style="color: #666;"><strong>Email:</strong> ${body.email}</p>
          <p style="color: #666;"><strong>Message:</strong></p>
          <div style="background-color: #f9fafb; padding: 15px; border-radius: 5px; margin-top: 10px;">
            <p style="color: #333; line-height: 1.6;">${body.message}</p>
          </div>
        </div>

        <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #e5e7eb; font-size: 12px; color: #9ca3af;">
          <p>This message was sent from the portfolio contact form.</p>
          <p>Sent on: ${new Date().toLocaleString('en-US', {
            timeZone: 'Asia/Jakarta',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
          })}</p>
        </div>
      </div>
    `

    try {
      // Use Resend API for email sending (you'll need to get API key from https://resend.com)
      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${useRuntimeConfig().resendApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: 'noreply@rizhuljanuar.com',
          to: [body.to],
          subject: `Portfolio Contact: ${body.name}`,
          html: emailContent,
        }),
      })

      if (!response.ok) {
        throw createError({
          statusCode: response.status,
          statusMessage: `Email service error: ${response.statusText}`
        })
      }

      const result = await response.json()

      return {
        success: true,
        message: 'Email sent successfully',
        data: result
      }

    } catch (emailError: any) {
      console.error('Email service error:', emailError)

      // Fallback to logging if email service fails
      const logData = {
        name: body.name,
        email: body.email,
        message: body.message,
        to: body.to,
        timestamp: new Date().toISOString(),
        error: emailError.message
      }

      // Log to console (you can replace this with proper logging)
      console.log('Email fallback log:', logData)

      return {
        success: true,
        message: 'Email notification logged. Please contact me directly at info@rizhuljanuar.com',
        data: { logged: true, timestamp: logData.timestamp }
      }
    }

  } catch (error: any) {
    console.error('Contact form error:', error)

    throw createError({
      statusCode: error.statusCode || 500,
      statusMessage: error.message || 'Failed to process contact form'
    })
  }
})