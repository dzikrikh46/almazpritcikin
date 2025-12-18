import { NextRequest, NextResponse } from 'next/server'

// Mock database - dalam production ini akan diganti dengan database sebenarnya
let orders = []
let orderIdCounter = 1

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Validasi input
    const { name, phone, address, paymentMethod, items, notes } = body
    
    if (!name || !phone || !address || !paymentMethod || !items || items.length === 0) {
      return NextResponse.json(
        { error: 'Data tidak lengkap. Mohon lengkapi semua field yang diperlukan.' },
        { status: 400 }
      )
    }

    // Validasi format phone number
    const phoneRegex = /^08[0-9]{9,12}$/
    if (!phoneRegex.test(phone.replace(/[-\s]/g, ''))) {
      return NextResponse.json(
        { error: 'Format nomor WhatsApp tidak valid. Gunakan format 08xx-xxxx-xxxx.' },
        { status: 400 }
      )
    }

    // Hitung total harga
    const totalPrice = items.reduce((total, item) => {
      const price = parseInt(item.price.replace(/[^\d]/g, ''))
      return total + (price * item.quantity)
    }, 0)

    // Buat order baru
    const newOrder = {
      id: orderIdCounter++,
      name,
      phone,
      address,
      paymentMethod,
      items,
      notes: notes || '',
      totalPrice,
      status: 'pending', // pending, confirmed, preparing, delivering, completed
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }

    // Simpan order (dalam production: simpan ke database)
    orders.push(newOrder)

    // Simulasi notifikasi WhatsApp (dalam production: integrasi dengan WhatsApp API)
    console.log(`📱 WhatsApp notification sent to ${phone}`)
    console.log(`📝 Order details:`, JSON.stringify(newOrder, null, 2))

    // Return response
    return NextResponse.json({
      success: true,
      message: 'Pesanan berhasil dibuat! Kami akan menghubungi Anda segera.',
      order: {
        id: newOrder.id,
        totalPrice: newOrder.totalPrice,
        estimatedTime: '30-45 menit',
        status: newOrder.status
      }
    })

  } catch (error) {
    console.error('Order creation error:', error)
    return NextResponse.json(
      { error: 'Terjadi kesalahan saat memproses pesanan. Silakan coba lagi.' },
      { status: 500 }
    )
  }
}

export async function GET() {
  // Untuk admin dashboard - dalam production perlu authentication
  return NextResponse.json({
    orders: orders.map(order => ({
      id: order.id,
      name: order.name,
      phone: order.phone,
      totalPrice: order.totalPrice,
      status: order.status,
      createdAt: order.createdAt,
      itemCount: order.items.length
    }))
  })
}