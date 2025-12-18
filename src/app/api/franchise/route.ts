import { NextRequest, NextResponse } from 'next/server'

// Mock database untuk franchise inquiries
let franchiseInquiries = []
let inquiryIdCounter = 1

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, phone, email, location, budget, experience, message } = body

    // Validasi input yang diperlukan
    if (!name || !phone || !location || !budget) {
      return NextResponse.json(
        { error: 'Nama, nomor telepon, lokasi, dan budget harus diisi.' },
        { status: 400 }
      )
    }

    // Validasi format phone number
    const phoneRegex = /^08[0-9]{9,12}$/
    if (!phoneRegex.test(phone.replace(/[-\s]/g, ''))) {
      return NextResponse.json(
        { error: 'Format nomor telepon tidak valid. Gunakan format 08xx-xxxx-xxxx.' },
        { status: 400 }
      )
    }

    // Validasi email jika ada
    if (email && !email.includes('@')) {
      return NextResponse.json(
        { error: 'Format email tidak valid.' },
        { status: 400 }
      )
    }

    // Validasi budget
    const budgetAmount = parseInt(budget.replace(/[^\d]/g, ''))
    if (budgetAmount < 150000000) { // Kurang dari 150 juta
      return NextResponse.json(
        { error: 'Minimum investasi untuk franchise Almaz Fried Chicken adalah Rp 150 juta.' },
        { status: 400 }
      )
    }

    // Buat inquiry baru
    const newInquiry = {
      id: inquiryIdCounter++,
      name,
      phone,
      email: email || '',
      location,
      budget,
      experience: experience || 'Tidak ada',
      message: message || '',
      status: 'new', // new, contacted, qualified, closed
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }

    // Simpan inquiry
    franchiseInquiries.push(newInquiry)

    // Simulasi notifikasi ke franchise team
    console.log(`🏢 New franchise inquiry from ${name}`)
    console.log(`📍 Location: ${location}`)
    console.log(`💰 Budget: ${budget}`)
    console.log(`📞 Phone: ${phone}`)

    // Return response dengan estimated timeline
    return NextResponse.json({
      success: true,
      message: 'Terima kasih atas minat Anda! Tim franchise kami akan menghubungi Anda dalam 1-2 hari kerja untuk konsultasi lebih lanjut.',
      inquiry: {
        id: newInquiry.id,
        estimatedResponse: '1-2 hari kerja',
        nextSteps: [
          'Tim kami akan menghubungi Anda untuk konsultasi awal',
          'Survey lokasi yang Anda usulkan',
          'Diskusi tentang paket franchise yang sesuai',
          'Penjelasan detail tentang investasi dan ROI'
        ]
      }
    })

  } catch (error) {
    console.error('Franchise inquiry error:', error)
    return NextResponse.json(
      { error: 'Terjadi kesalahan saat mengirimkan inquiry. Silakan coba lagi.' },
      { status: 500 }
    )
  }
}

export async function GET() {
  // Untuk admin dashboard - dalam production perlu authentication
  return NextResponse.json({
    inquiries: franchiseInquiries.map(inquiry => ({
      id: inquiry.id,
      name: inquiry.name,
      phone: inquiry.phone,
      location: inquiry.location,
      budget: inquiry.budget,
      status: inquiry.status,
      createdAt: inquiry.createdAt
    }))
  })
}