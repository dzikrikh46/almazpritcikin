import { NextRequest, NextResponse } from 'next/server'

// Mock database untuk reviews
let reviews = [
  {
    id: 1,
    name: "Ahmad Rizki",
    rating: 5,
    date: "2 hari yang lalu",
    comment: "Ayamnya benar-benar enak! Rempahnya meresap sampai ke tulang, kulitnya crispy banget. Recommended!",
    avatar: "AR"
  },
  {
    id: 2,
    name: "Siti Nurhaliza",
    rating: 5,
    date: "1 minggu yang lalu",
    comment: "Paket Mumtaz favorit saya! Porsinya banyak dan harganya terjangkau. Service juga ramah.",
    avatar: "SN"
  },
  {
    id: 3,
    name: "Budi Santoso",
    rating: 4,
    date: "2 minggu yang lalu",
    comment: "Rasa autentik Arab Saudi, beda dengan fried chicken biasa. Akan repeat order!",
    avatar: "BS"
  },
  {
    id: 4,
    name: "Dewi Lestari",
    rating: 5,
    date: "3 minggu yang lalu",
    comment: "Suka banget sama menu Saudi Spicy-nya, pedasnya pas! Cocok buat yang suka pedas.",
    avatar: "DL"
  },
  {
    id: 5,
    name: "Eko Prasetyo",
    rating: 5,
    date: "1 bulan yang lalu",
    comment: "Delivery cepat, ayamnya masih hangat. Kemasannya rapi dan higienis.",
    avatar: "EP"
  },
  {
    id: 6,
    name: "Fitri Handayani",
    rating: 4,
    date: "1 bulan yang lalu",
    comment: "Family Pack-nya pas banget untuk acara keluarga. Semua suka! Worth it!",
    avatar: "FH"
  }
]

let reviewIdCounter = reviews.length + 1

export async function GET() {
  // Hitung rating summary
  const totalReviews = reviews.length
  const averageRating = reviews.reduce((sum, review) => sum + review.rating, 0) / totalReviews
  const ratingDistribution = [5, 4, 3, 2, 1].map(rating => ({
    rating,
    count: reviews.filter(r => r.rating === rating).length,
    percentage: Math.round((reviews.filter(r => r.rating === rating).length / totalReviews) * 100)
  }))

  return NextResponse.json({
    reviews: reviews,
    summary: {
      averageRating: Math.round(averageRating * 10) / 10,
      totalReviews,
      ratingDistribution
    }
  })
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, rating, comment } = body

    // Validasi input
    if (!name || !rating || !comment) {
      return NextResponse.json(
        { error: 'Nama, rating, dan komentar harus diisi.' },
        { status: 400 }
      )
    }

    if (rating < 1 || rating > 5) {
      return NextResponse.json(
        { error: 'Rating harus antara 1-5.' },
        { status: 400 }
      )
    }

    if (comment.length < 10) {
      return NextResponse.json(
        { error: 'Komentar minimal 10 karakter.' },
        { status: 400 }
      )
    }

    // Buat review baru
    const newReview = {
      id: reviewIdCounter++,
      name,
      rating,
      comment,
      date: "Baru saja",
      avatar: name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
    }

    // Tambahkan ke array reviews
    reviews.unshift(newReview) // Tambahkan di awal array

    console.log(`📝 New review from ${name}: ${rating} stars - ${comment}`)

    return NextResponse.json({
      success: true,
      message: 'Review berhasil ditambahkan! Terima kasih atas feedback Anda.',
      review: newReview
    })

  } catch (error) {
    console.error('Review creation error:', error)
    return NextResponse.json(
      { error: 'Terjadi kesalahan saat menambahkan review. Silakan coba lagi.' },
      { status: 500 }
    )
  }
}