'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Separator } from '@/components/ui/separator'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { 
  Menu, Phone, MapPin, Clock, Star, Instagram, Facebook, Music, 
  ShoppingCart, Heart, Share2, User, Search, X, Plus, Minus,
  Truck, CreditCard, Store, Award, ChefHat, Leaf, Eye, Play
} from 'lucide-react'

export default function Home() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [cart, setCart] = useState([])
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [orderMessage, setOrderMessage] = useState({ type: '', text: '' })
  const [reviews, setReviews] = useState([])
  const [reviewSummary, setReviewSummary] = useState({ averageRating: 0, totalReviews: 0, ratingDistribution: [] })
  const [isLoadingReviews, setIsLoadingReviews] = useState(true)
  const [franchiseForm, setFranchiseForm] = useState({
    name: '',
    phone: '',
    email: '',
    location: '',
    budget: '',
    experience: '',
    message: ''
  })
  const [isSubmittingFranchise, setIsSubmittingFranchise] = useState(false)
  const [franchiseMessage, setFranchiseMessage] = useState({ type: '', text: '' })

  // Fetch reviews dari API
  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const response = await fetch('/api/reviews')
        const data = await response.json()
        setReviews(data.reviews)
        setReviewSummary(data.summary)
      } catch (error) {
        console.error('Error fetching reviews:', error)
        // Fallback ke default data jika API gagal
        setReviews([
          {
            id: 1,
            name: "Ahmad Rizki",
            rating: 5,
            date: "2 hari yang lalu",
            comment: "Ayamnya benar-benar enak! Rempahnya meresap sampai ke tulang, kulitnya crispy banget. Recommended!",
            avatar: "AR"
          },
          // ... more default reviews
        ])
        setReviewSummary({
          averageRating: 4.8,
          totalReviews: 1250,
          ratingDistribution: [
            { rating: 5, count: 1062, percentage: 85 },
            { rating: 4, count: 125, percentage: 10 },
            { rating: 3, count: 38, percentage: 3 },
            { rating: 2, count: 13, percentage: 1 },
            { rating: 1, count: 12, percentage: 1 }
          ]
        })
      } finally {
        setIsLoadingReviews(false)
      }
    }

    fetchReviews()
  }, [])

  // Handle franchise form submission
  const handleFranchiseSubmit = async (e) => {
    e.preventDefault()
    setIsSubmittingFranchise(true)
    setFranchiseMessage({ type: '', text: '' })

    try {
      const response = await fetch('/api/franchise', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(franchiseForm),
      })

      const data = await response.json()

      if (response.ok) {
        setFranchiseMessage({ type: 'success', text: data.message })
        // Clear form setelah berhasil
        setTimeout(() => {
          setFranchiseForm({
            name: '',
            phone: '',
            email: '',
            location: '',
            budget: '',
            experience: '',
            message: ''
          })
          setFranchiseMessage({ type: '', text: '' })
        }, 5000)
      } else {
        setFranchiseMessage({ type: 'error', text: data.error })
      }
    } catch (error) {
      console.error('Franchise submission error:', error)
      setFranchiseMessage({ type: 'error', text: 'Terjadi kesalahan jaringan. Silakan coba lagi.' })
    } finally {
      setIsSubmittingFranchise(false)
    }
  }
  const [orderForm, setOrderForm] = useState({
    name: '',
    phone: '',
    address: '',
    paymentMethod: '',
    notes: ''
  })

  const menuItems = [
    {
      category: 'panas',
      title: 'Paket PaNas & Mumtaz',
      items: [
        { 
          name: 'PaNas 1', 
          detail: 'Nasi Putih + Ayam Paha Atas/Dada/Sayap Jumbo', 
          price: 'Rp 27.000',
          nutrition: { calories: 650, protein: '35g', carbs: '65g', fat: '25g' }
        },
        { 
          name: 'PaNas 2', 
          detail: 'Nasi Putih + Ayam Paha Bawah', 
          price: 'Rp 22.000',
          nutrition: { calories: 580, protein: '32g', carbs: '60g', fat: '22g' }
        },
        { 
          name: 'Mumtaz 1', 
          detail: 'Nasi Putih + Ayam 2 Pcs', 
          price: 'Rp 40.000',
          nutrition: { calories: 850, protein: '48g', carbs: '85g', fat: '35g' }
        },
        { 
          name: 'Mumtaz 2', 
          detail: 'Nasi Putih + Ayam 2 Pcs + Air Mineral/Teh Botol', 
          price: 'Rp 44.000',
          nutrition: { calories: 860, protein: '48g', carbs: '87g', fat: '35g' }
        },
        { 
          name: 'Mumtaz 3', 
          detail: 'French Fries + Ayam 2 Pcs + Garlic Sauce', 
          price: 'Rp 38.000',
          nutrition: { calories: 920, protein: '45g', carbs: '95g', fat: '42g' }
        },
      ]
    },
    {
      category: 'ahsan',
      title: 'Paket Ahsan',
      items: [
        { 
          name: 'Ahsan 1', 
          detail: 'Nasi Putih + Ayam Paha Atas/Dada/Sayap Jumbo + Air Mineral/Teh Botol', 
          price: 'Rp 32.000',
          nutrition: { calories: 680, protein: '38g', carbs: '70g', fat: '28g' }
        },
        { 
          name: 'Ahsan 2', 
          detail: 'Nasi Putih + Ayam Paha Bawah + Air Mineral/Teh Botol', 
          price: 'Rp 26.500',
          nutrition: { calories: 610, protein: '35g', carbs: '65g', fat: '25g' }
        },
      ]
    },
    {
      category: 'family',
      title: 'Paket Family',
      items: [
        { 
          name: 'Family 1', 
          detail: '5 Pcs Ayam + 5 Nasi + 5 Minuman', 
          price: 'Rp 76.000',
          nutrition: { calories: 3250, protein: '175g', carbs: '325g', fat: '145g' }
        },
        { 
          name: 'Family 2', 
          detail: '8 Pcs Ayam + 8 Nasi + 8 Minuman', 
          price: 'Rp 120.000',
          nutrition: { calories: 5200, protein: '280g', carbs: '520g', fat: '232g' }
        },
      ]
    },
    {
      category: 'alacarte',
      title: 'Ala Carte',
      items: [
        { 
          name: 'Ayam Potong', 
          detail: 'Ayam Goreng Saudi Original/Spicy', 
          price: 'Rp 18.000',
          nutrition: { calories: 280, protein: '22g', carbs: '8g', fat: '18g' }
        },
        { 
          name: 'Nasi Putih', 
          detail: 'Nasi Hangat', 
          price: 'Rp 5.000',
          nutrition: { calories: 200, protein: '4g', carbs: '45g', fat: '1g' }
        },
        { 
          name: 'French Fries', 
          detail: 'Kentang Goreng', 
          price: 'Rp 12.000',
          nutrition: { calories: 320, protein: '4g', carbs: '42g', fat: '16g' }
        },
      ]
    },
    {
      category: 'minuman',
      title: 'Minuman',
      items: [
        { 
          name: 'Teh Botol', 
          detail: 'Teh Botol Sosro', 
          price: 'Rp 4.000',
          nutrition: { calories: 100, protein: '0g', carbs: '25g', fat: '0g' }
        },
        { 
          name: 'Air Mineral', 
          detail: 'Air Mineral 600ml', 
          price: 'Rp 3.000',
          nutrition: { calories: 0, protein: '0g', carbs: '0g', fat: '0g' }
        },
        { 
          name: 'Es Teh Manis', 
          detail: 'Teh Manis Dingin', 
          price: 'Rp 5.000',
          nutrition: { calories: 120, protein: '0g', carbs: '30g', fat: '0g' }
        },
      ]
    }
  ]

  const locations = [
    {
      name: 'Galaxy Bekasi',
      address: 'Jl. Galaxy Raya No.15, Bekasi Selatan',
      phone: '0822-2422-2302',
      hours: '08.00 - 22.00 WIB'
    },
    {
      name: 'Jatibening',
      address: 'Jl. Jatibening Raya No.25, Pondok Gede',
      phone: '0822-2422-2302',
      hours: '08.00 - 22.00 WIB'
    },
    {
      name: 'Tambun',
      address: 'Jl. Tambun Utara No.8, Bekasi Utara',
      phone: '0822-2422-2302',
      hours: '08.00 - 22.00 WIB'
    },
    {
      name: 'Bintara',
      address: 'Jl. Bintara No.11, Bekasi Barat',
      phone: '0822-2422-2302',
      hours: '08.00 - 22.00 WIB'
    }
  ]

  const filteredMenuItems = activeCategory === 'all' 
    ? menuItems 
    : menuItems.filter(item => item.category === activeCategory)

  // Cart functions
  const addToCart = (item, categoryTitle) => {
    setCart(prev => {
      const existingItem = prev.find(cartItem => 
        cartItem.name === item.name && cartItem.category === categoryTitle
      )
      
      if (existingItem) {
        return prev.map(cartItem =>
          cartItem.name === item.name && cartItem.category === categoryTitle
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        )
      } else {
        return [...prev, { ...item, category: categoryTitle, quantity: 1 }]
      }
    })
  }

  const removeFromCart = (index) => {
    setCart(prev => prev.filter((_, i) => i !== index))
  }

  const updateQuantity = (index, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(index)
      return
    }
    
    setCart(prev => prev.map((item, i) => 
      i === index ? { ...item, quantity: newQuantity } : item
    ))
  }

  const getTotalPrice = () => {
    return cart.reduce((total, item) => {
      const price = parseInt(item.price.replace(/[^\d]/g, ''))
      return total + (price * item.quantity)
    }, 0)
  }

  const handleOrderSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setOrderMessage({ type: '', text: '' })

    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: orderForm.name,
          phone: orderForm.phone,
          address: orderForm.address,
          paymentMethod: orderForm.paymentMethod,
          notes: orderForm.notes,
          items: cart
        }),
      })

      const data = await response.json()

      if (response.ok) {
        setOrderMessage({ type: 'success', text: data.message })
        // Clear cart dan form setelah berhasil
        setTimeout(() => {
          setCart([])
          setIsCartOpen(false)
          setOrderForm({
            name: '',
            phone: '',
            address: '',
            paymentMethod: '',
            notes: ''
          })
          setOrderMessage({ type: '', text: '' })
        }, 3000)
      } else {
        setOrderMessage({ type: 'error', text: data.error })
      }
    } catch (error) {
      console.error('Order submission error:', error)
      setOrderMessage({ type: 'error', text: 'Terjadi kesalahan jaringan. Silakan coba lagi.' })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-orange-100">
      {/* Navigation */}
      <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">A</span>
            </div>
            <div>
              <h1 className="font-bold text-lg text-orange-900">ALMAZ FRIED CHICKEN</h1>
              <p className="text-xs text-orange-600">Ayam Goreng Saudi No. 1 di Indonesia</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <a href="#home" className="text-orange-900 hover:text-orange-600 font-medium transition-colors">Beranda</a>
            <a href="#about" className="text-orange-900 hover:text-orange-600 font-medium transition-colors">Tentang Kami</a>
            <a href="#menu" className="text-orange-900 hover:text-orange-600 font-medium transition-colors">Menu</a>
            <a href="#locations" className="text-orange-900 hover:text-orange-600 font-medium transition-colors">Lokasi</a>
            <a href="#reviews" className="text-orange-900 hover:text-orange-600 font-medium transition-colors">Review</a>
            <a href="#faq" className="text-orange-900 hover:text-orange-600 font-medium transition-colors">FAQ</a>
            <Button className="bg-orange-500 hover:bg-orange-600 text-white">
              <Phone className="w-4 h-4 mr-2" />
              Pesan Online
            </Button>
            <Button 
              variant="outline" 
              size="icon" 
              className="relative border-orange-500 text-orange-600 hover:bg-orange-50"
              onClick={() => setIsCartOpen(true)}
            >
              <ShoppingCart className="w-4 h-4" />
              {cart.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cart.reduce((total, item) => total + item.quantity, 0)}
                </span>
              )}
            </Button>
          </nav>

          {/* Mobile Navigation */}
          <Sheet>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="outline" size="icon">
                <Menu className="h-4 w-4" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <nav className="flex flex-col space-y-4 mt-4">
                <a href="#home" className="text-orange-900 hover:text-orange-600 font-medium transition-colors py-2">Beranda</a>
                <a href="#about" className="text-orange-900 hover:text-orange-600 font-medium transition-colors py-2">Tentang Kami</a>
                <a href="#menu" className="text-orange-900 hover:text-orange-600 font-medium transition-colors py-2">Menu</a>
                <a href="#locations" className="text-orange-900 hover:text-orange-600 font-medium transition-colors py-2">Lokasi</a>
                <a href="#reviews" className="text-orange-900 hover:text-orange-600 font-medium transition-colors py-2">Review</a>
                <a href="#faq" className="text-orange-900 hover:text-orange-600 font-medium transition-colors py-2">FAQ</a>
                <Button className="bg-orange-500 hover:bg-orange-600 text-white w-full">
                  <Phone className="w-4 h-4 mr-2" />
                  Pesan Online
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full border-orange-500 text-orange-600 hover:bg-orange-50"
                  onClick={() => setIsCartOpen(true)}
                >
                  <ShoppingCart className="w-4 h-4 mr-2" />
                  Keranjang ({cart.reduce((total, item) => total + item.quantity, 0)})
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </header>

      {/* Shopping Cart Dialog */}
      <Dialog open={isCartOpen} onOpenChange={setIsCartOpen}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center text-orange-900">
              <ShoppingCart className="w-5 h-5 mr-2" />
              Keranjang Belanja
            </DialogTitle>
            <DialogDescription>
              Lihat pesanan Anda dan lanjutkan ke pembayaran
            </DialogDescription>
          </DialogHeader>
          
          {cart.length === 0 ? (
            <div className="text-center py-8">
              <ShoppingCart className="w-16 h-16 mx-auto text-orange-300 mb-4" />
              <p className="text-orange-600">Keranjang belanja Anda kosong</p>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Order Message Feedback */}
              {orderMessage.text && (
                <div className={`p-4 rounded-lg ${
                  orderMessage.type === 'success' 
                    ? 'bg-green-100 text-green-800 border border-green-200' 
                    : 'bg-red-100 text-red-800 border border-red-200'
                }`}>
                  <p className="text-sm font-medium">{orderMessage.text}</p>
                </div>
              )}

              {/* Cart Items */}
              <div className="space-y-3">
                {cart.map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-orange-50 rounded-lg">
                    <div className="flex-1">
                      <h4 className="font-semibold text-orange-900">{item.name}</h4>
                      <p className="text-sm text-orange-600">{item.detail}</p>
                      <p className="text-sm font-bold text-orange-700">{item.price}</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Button
                        size="icon"
                        variant="outline"
                        className="w-8 h-8"
                        onClick={() => updateQuantity(index, item.quantity - 1)}
                      >
                        <Minus className="w-4 h-4" />
                      </Button>
                      <span className="w-8 text-center font-semibold">{item.quantity}</span>
                      <Button
                        size="icon"
                        variant="outline"
                        className="w-8 h-8"
                        onClick={() => updateQuantity(index, item.quantity + 1)}
                      >
                        <Plus className="w-4 h-4" />
                      </Button>
                      <Button
                        size="icon"
                        variant="outline"
                        className="w-8 h-8 text-red-500 hover:text-red-600"
                        onClick={() => removeFromCart(index)}
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
              
              <Separator />
              
              {/* Total */}
              <div className="flex justify-between items-center text-lg font-bold">
                <span>Total:</span>
                <span className="text-orange-700">Rp {getTotalPrice().toLocaleString('id-ID')}</span>
              </div>
              
              {/* Order Form */}
              <form onSubmit={handleOrderSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="name">Nama Lengkap</Label>
                    <Input
                      id="name"
                      value={orderForm.name}
                      onChange={(e) => setOrderForm({...orderForm, name: e.target.value})}
                      required
                      placeholder="Masukkan nama Anda"
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone">Nomor WhatsApp</Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={orderForm.phone}
                      onChange={(e) => setOrderForm({...orderForm, phone: e.target.value})}
                      required
                      placeholder="08xx-xxxx-xxxx"
                    />
                  </div>
                </div>
                
                <div>
                  <Label htmlFor="address">Alamat Pengiriman</Label>
                  <Textarea
                    id="address"
                    value={orderForm.address}
                    onChange={(e) => setOrderForm({...orderForm, address: e.target.value})}
                    required
                    placeholder="Masukkan alamat lengkap"
                  />
                </div>
                
                <div>
                  <Label htmlFor="payment">Metode Pembayaran</Label>
                  <Select onValueChange={(value) => setOrderForm({...orderForm, paymentMethod: value})}>
                    <SelectTrigger>
                      <SelectValue placeholder="Pilih metode pembayaran" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="cod">COD (Bayar di Tempat)</SelectItem>
                      <SelectItem value="transfer">Transfer Bank</SelectItem>
                      <SelectItem value="ewallet">E-Wallet (GoPay/OVO/Dana)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <Label htmlFor="notes">Catatan (Opsional)</Label>
                  <Textarea
                    id="notes"
                    value={orderForm.notes}
                    onChange={(e) => setOrderForm({...orderForm, notes: e.target.value})}
                    placeholder="Catatan khusus untuk pesanan Anda"
                  />
                </div>
                
                <Button type="submit" className="w-full bg-orange-500 hover:bg-orange-600 text-white" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Memproses...
                    </>
                  ) : (
                    <>
                      <CreditCard className="w-4 h-4 mr-2" />
                      Konfirmasi Pesanan
                    </>
                  )}
                </Button>
              </form>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Hero Section */}
      <section id="home" className="relative py-20 md:py-32 overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center animate-slide-in-up">
            <Badge className="mb-4 bg-orange-500 text-white animate-pulse-slow">
              <Star className="w-3 h-3 mr-1" />
              No. 1 di Indonesia
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold text-orange-900 mb-6 gradient-text">
              Ayam Goreng Saudi No. 1 di Indonesia
            </h1>
            <p className="text-lg md:text-xl text-orange-700 mb-8 max-w-2xl mx-auto animate-slide-in-up" style={{animationDelay: '0.2s'}}>
              Nikmati sensasi ayam goreng rempah autentik Timur Tengah dengan tekstur juicy dan krispi. 
              Cocok untuk keluarga, sahabat, hingga paket acara besar.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-in-up" style={{animationDelay: '0.4s'}}>
              <Button size="lg" className="bg-orange-500 hover:bg-orange-600 text-white text-lg px-8 btn-hover">
                Lihat Menu Lengkap
              </Button>
              <Button size="lg" variant="outline" className="border-orange-500 text-orange-600 hover:bg-orange-50 text-lg px-8 btn-hover">
                <MapPin className="w-5 h-5 mr-2" />
                Temukan Lokasi
              </Button>
            </div>
          </div>
        </div>
        
        {/* Decorative Elements */}
        <div className="absolute top-10 right-10 w-20 h-20 bg-orange-200 rounded-full opacity-50 blur-xl animate-float"></div>
        <div className="absolute bottom-10 left-10 w-32 h-32 bg-orange-300 rounded-full opacity-30 blur-2xl animate-float" style={{animationDelay: '2s'}}></div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="relative animate-slide-in-left">
                <div className="aspect-video bg-gradient-to-br from-orange-400 to-orange-600 rounded-2xl shadow-2xl hover-lift"></div>
                <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-orange-500 rounded-xl shadow-lg animate-float"></div>
              </div>
              
              <div className="space-y-6 animate-slide-in-right">
                <div>
                  <Badge className="mb-2 bg-orange-100 text-orange-700">Tentang Kami</Badge>
                  <h2 className="text-3xl md:text-4xl font-bold text-orange-900 mb-4">
                    Cita Rasa Albaik di Indonesia
                  </h2>
                </div>
                
                <p className="text-orange-700 leading-relaxed">
                  Almaz Fried Chicken hadir sebagai jaringan restoran cepat saji yang menawarkan cita rasa berbeda. 
                  Terinspirasi dari ayam goreng legendaris Arab Saudi, kami menggunakan <strong className="text-orange-900">rempah khas Timur Tengah</strong> yang meresap hingga ke tulang.
                </p>
                
                <p className="text-orange-700 leading-relaxed">
                  Setiap potong ayam digoreng dengan standar kualitas tinggi, sehingga menghasilkan perpaduan kulit krispi dan daging yang tetap juicy. 
                  Dari paket hemat sampai paket keluarga, semua kami siapkan untuk memanjakan selera Anda.
                </p>
                
                <Card className="bg-orange-50 border-orange-200 card-hover">
                  <CardHeader>
                    <CardTitle className="text-orange-900 flex items-center">
                      <Star className="w-5 h-5 mr-2 text-orange-500" />
                      Misi Sosial Kami
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-orange-700">
                      Sebagian keuntungan dari setiap pembelian Anda disisihkan untuk amal jariyah orang tua dan bantuan kemanusiaan, 
                      termasuk untuk saudara kita di Palestina. Jadi, setiap gigitan bukan hanya lezat, tapi juga penuh keberkahan.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Promo Section */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-red-600 to-orange-600 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="animate-slide-in-up">
              <Badge className="mb-4 bg-white text-red-600">PROMO SPESIAL</Badge>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Diskon 20% Untuk Pesanan Pertama!
              </h2>
              <p className="text-xl mb-8 opacity-90">
                Gunakan kode promo <span className="bg-white text-red-600 px-3 py-1 rounded font-bold">ALMAZ20</span> dan nikmati diskon spesial untuk pembelian pertama Anda.
              </p>
              
              {/* Countdown Timer */}
              <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-2xl p-8 mb-8 inline-block">
                <p className="text-lg mb-4">Promo berakhir dalam:</p>
                <div className="grid grid-cols-4 gap-4 text-center">
                  <div className="bg-white bg-opacity-30 rounded-lg p-4">
                    <div className="text-3xl font-bold" id="days">02</div>
                    <div className="text-sm">Hari</div>
                  </div>
                  <div className="bg-white bg-opacity-30 rounded-lg p-4">
                    <div className="text-3xl font-bold" id="hours">14</div>
                    <div className="text-sm">Jam</div>
                  </div>
                  <div className="bg-white bg-opacity-30 rounded-lg p-4">
                    <div className="text-3xl font-bold" id="minutes">35</div>
                    <div className="text-sm">Menit</div>
                  </div>
                  <div className="bg-white bg-opacity-30 rounded-lg p-4">
                    <div className="text-3xl font-bold" id="seconds">22</div>
                    <div className="text-sm">Detik</div>
                  </div>
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-white text-red-600 hover:bg-gray-100 text-lg px-8">
                  <ShoppingCart className="w-5 h-5 mr-2" />
                  Pesan Sekarang
                </Button>
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-red-600 text-lg px-8">
                  <Share2 className="w-5 h-5 mr-2" />
                  Bagikan Promo
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12 animate-slide-in-up">
              <Badge className="mb-4 bg-orange-500 text-white">Galeri</Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-orange-900 mb-4">
                Kelezatan dalam Setiap Gigitan
              </h2>
              <p className="text-orange-700 max-w-2xl mx-auto">
                Lihat kelezatan ayam goreng Saudi kami yang menggugah selera
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 stagger-animation">
              {/* Gallery Images */}
              {[
                { title: "Ayam Goreng Saudi Original", size: "col-span-2 row-span-2" },
                { title: "Paket Mumtaz" },
                { title: "French Fries" },
                { title: "Ayam Goreng Saudi Spicy" },
                { title: "Paket Family" },
                { title: "Minuman Segar" },
                { title: "Saus Garlic" },
                { title: "Nasi Putih Hangat", size: "col-span-2" },
                { title: "Interior Restoran", size: "col-span-2" },
                { title: "Team Almaz" },
                { title: "Packaging" }
              ].map((item, index) => (
                <div 
                  key={index} 
                  className={`relative group overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-all duration-300 hover-lift ${item.size || ''}`}
                >
                  <div className="aspect-square bg-gradient-to-br from-orange-400 to-orange-600 w-full h-full flex items-center justify-center">
                    <div className="text-white text-center p-4">
                      <ChefHat className="w-12 h-12 mx-auto mb-2 opacity-80" />
                      <p className="text-sm font-medium">{item.title}</p>
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center">
                    <div className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-center">
                      <Eye className="w-8 h-8 mx-auto mb-2" />
                      <p className="text-sm">Lihat Detail</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center mt-12 animate-slide-in-up" style={{animationDelay: '0.6s'}}>
              <Button className="bg-orange-500 hover:bg-orange-600 text-white">
                <Share2 className="w-4 h-4 mr-2" />
                Lihat Semua Foto
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="py-16 md:py-24 bg-gradient-to-br from-orange-50 to-orange-100">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12 animate-slide-in-up">
              <Badge className="mb-4 bg-orange-500 text-white">Menu Kami</Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-orange-900 mb-4">
                Pilihan Lezat Untuk Anda
              </h2>
              <p className="text-orange-700 max-w-2xl mx-auto">
                Temukan berbagai pilihan menu ayam goreng Saudi dengan cita rasa autentik dan harga terjangkau.
              </p>
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap justify-center gap-2 mb-8 animate-slide-in-up" style={{animationDelay: '0.2s'}}>
              {['all', 'panas', 'family', 'alacarte', 'minuman'].map((category) => (
                <Button
                  key={category}
                  variant={activeCategory === category ? 'default' : 'outline'}
                  className={activeCategory === category ? 
                    'bg-orange-500 hover:bg-orange-600 text-white btn-hover' : 
                    'border-orange-300 text-orange-600 hover:bg-orange-50 btn-hover'
                  }
                  onClick={() => setActiveCategory(category)}
                >
                  {category === 'all' && 'Semua'}
                  {category === 'panas' && 'PaNas & Mumtaz'}
                  {category === 'family' && 'Paket Family'}
                  {category === 'alacarte' && 'Ala Carte'}
                  {category === 'minuman' && 'Minuman'}
                </Button>
              ))}
            </div>

            {/* Menu Items */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 stagger-animation">
              {filteredMenuItems.map((menuCategory, index) => (
                <Card key={index} className="bg-white border-orange-200 hover:shadow-lg transition-shadow card-hover">
                  <CardHeader>
                    <CardTitle className="text-orange-900">{menuCategory.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {menuCategory.items.map((item, itemIndex) => (
                        <div key={itemIndex} className="flex justify-between items-start pb-3 border-b border-orange-100 last:border-0 hover-lift p-2 rounded">
                          <div className="flex-1">
                            <div className="flex items-start justify-between mb-2">
                              <div>
                                <h4 className="font-semibold text-orange-900">{item.name}</h4>
                                <p className="text-sm text-orange-600">{item.detail}</p>
                              </div>
                              <div className="flex items-center space-x-2 ml-4">
                                <span className="font-bold text-orange-700">{item.price}</span>
                                <Button
                                  size="sm"
                                  className="bg-orange-500 hover:bg-orange-600 text-white"
                                  onClick={() => addToCart(item, menuCategory.title)}
                                >
                                  <Plus className="w-3 h-3" />
                                </Button>
                              </div>
                            </div>
                            {/* Nutrition Info */}
                            <div className="flex items-center space-x-4 text-xs text-orange-600 bg-orange-50 p-2 rounded">
                              <div className="flex items-center space-x-1">
                                <Leaf className="w-3 h-3" />
                                <span>{item.nutrition.calories} cal</span>
                              </div>
                              <div className="flex items-center space-x-1">
                                <span className="font-medium">P:</span>
                                <span>{item.nutrition.protein}</span>
                              </div>
                              <div className="flex items-center space-x-1">
                                <span className="font-medium">C:</span>
                                <span>{item.nutrition.carbs}</span>
                              </div>
                              <div className="flex items-center space-x-1">
                                <span className="font-medium">F:</span>
                                <span>{item.nutrition.fat}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Locations Section */}
      <section id="locations" className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12 animate-slide-in-up">
              <Badge className="mb-4 bg-orange-500 text-white">Lokasi Kami</Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-orange-900 mb-4">
                Kunjungi Outlet Kami
              </h2>
              <p className="text-orange-700 max-w-2xl mx-auto">
                Temukan outlet Almaz Fried Chicken terdekat di Bekasi dan Tangerang.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6 stagger-animation">
              {locations.map((location, index) => (
                <Card key={index} className="bg-orange-50 border-orange-200 hover:shadow-lg transition-shadow card-hover">
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold text-orange-900 mb-4">{location.name}</h3>
                    <div className="space-y-3">
                      <div className="flex items-start space-x-3 hover-lift p-2 rounded">
                        <MapPin className="w-5 h-5 text-orange-500 mt-0.5" />
                        <span className="text-orange-700">{location.address}</span>
                      </div>
                      <div className="flex items-center space-x-3 hover-lift p-2 rounded">
                        <Phone className="w-5 h-5 text-orange-500" />
                        <span className="text-orange-700">{location.phone}</span>
                      </div>
                      <div className="flex items-center space-x-3 hover-lift p-2 rounded">
                        <Clock className="w-5 h-5 text-orange-500" />
                        <span className="text-orange-700">{location.hours}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="py-16 md:py-24 bg-gradient-to-br from-orange-50 to-orange-100">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12 animate-slide-in-up">
              <Badge className="mb-4 bg-orange-500 text-white">Review Pelanggan</Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-orange-900 mb-4">
                Apa Kata Mereka?
              </h2>
              <p className="text-orange-700 max-w-2xl mx-auto">
                Lihat pengalaman pelanggan kami dengan ayam goreng Saudi terenak di Indonesia.
              </p>
            </div>

            {/* Rating Summary */}
            <div className="bg-white rounded-2xl p-8 mb-8 shadow-lg animate-slide-in-up" style={{animationDelay: '0.2s'}}>
              {isLoadingReviews ? (
                <div className="text-center py-8">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto mb-4"></div>
                  <p className="text-orange-600">Memuat reviews...</p>
                </div>
              ) : (
                <div className="grid md:grid-cols-3 gap-8 items-center">
                  <div className="text-center">
                    <div className="text-5xl font-bold text-orange-600 mb-2">{reviewSummary.averageRating}</div>
                    <div className="flex justify-center mb-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star key={star} className="w-6 h-6 fill-orange-500 text-orange-500" />
                      ))}
                    </div>
                    <p className="text-orange-600">Berdasarkan {reviewSummary.totalReviews} review</p>
                  </div>
                  
                  <div className="space-y-2">
                    {reviewSummary.ratingDistribution.map((rating) => (
                      <div key={rating.rating} className="flex items-center space-x-2">
                        <span className="text-sm text-orange-700 w-8">{rating.rating}</span>
                        <Star className="w-4 h-4 fill-orange-500 text-orange-500" />
                        <div className="flex-1 bg-orange-200 rounded-full h-2">
                          <div 
                            className="bg-orange-500 h-2 rounded-full" 
                            style={{width: `${rating.percentage}%`}}
                          ></div>
                        </div>
                        <span className="text-sm text-orange-600 w-12 text-right">
                          {rating.percentage}%
                        </span>
                      </div>
                    ))}
                  </div>
                  
                  <div className="text-center">
                    <Button className="bg-orange-500 hover:bg-orange-600 text-white w-full">
                      <Heart className="w-4 h-4 mr-2" />
                      Tulis Review
                    </Button>
                  </div>
                </div>
              )}
            </div>

            {/* Customer Reviews */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 stagger-animation">
              {isLoadingReviews ? (
                // Loading skeletons
                Array.from({ length: 6 }).map((_, index) => (
                  <Card key={index} className="bg-white border-orange-200">
                    <CardContent className="p-6">
                      <div className="animate-pulse">
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-orange-200 rounded-full"></div>
                            <div>
                              <div className="h-4 bg-orange-200 rounded w-24 mb-2"></div>
                              <div className="h-3 bg-orange-200 rounded w-16"></div>
                            </div>
                          </div>
                          <div className="flex space-x-1">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <div key={star} className="w-4 h-4 bg-orange-200 rounded"></div>
                            ))}
                          </div>
                        </div>
                        <div className="space-y-2">
                          <div className="h-3 bg-orange-200 rounded w-full"></div>
                          <div className="h-3 bg-orange-200 rounded w-5/6"></div>
                          <div className="h-3 bg-orange-200 rounded w-4/6"></div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))
              ) : (
                reviews.map((review, index) => (
                  <Card key={review.id} className="bg-white border-orange-200 card-hover">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold">
                            {review.avatar}
                          </div>
                          <div>
                            <h4 className="font-semibold text-orange-900">{review.name}</h4>
                            <p className="text-sm text-orange-600">{review.date}</p>
                          </div>
                        </div>
                        <div className="flex">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star 
                              key={star} 
                              className={`w-4 h-4 ${star <= review.rating ? 'fill-orange-500 text-orange-500' : 'text-orange-300'}`} 
                            />
                          ))}
                        </div>
                      </div>
                      <p className="text-orange-700">{review.comment}</p>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12 animate-slide-in-up">
              <Badge className="mb-4 bg-orange-500 text-white">TESTIMONI</Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-orange-900 mb-4">
                Kisah Sukses Pelanggan Kami
              </h2>
              <p className="text-orange-700 max-w-2xl mx-auto">
                Dengarkan langsung pengalaman mereka yang telah mencoba kelezatan Almaz Fried Chicken
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Video Testimonial */}
              <Card className="bg-orange-50 border-orange-200 card-hover md:col-span-2 lg:col-span-1">
                <CardContent className="p-6">
                  <div className="aspect-video bg-gradient-to-br from-orange-400 to-orange-600 rounded-lg mb-4 flex items-center justify-center">
                    <div className="text-white text-center">
                      <Play className="w-16 h-16 mx-auto mb-2 opacity-80" />
                      <p className="text-sm font-medium">Video Testimonial</p>
                    </div>
                  </div>
                  <h3 className="font-bold text-orange-900 mb-2">Pelanggan Setia Almaz</h3>
                  <p className="text-orange-600 text-sm mb-4">"Almaz Fried Chicken sudah menjadi menu wajib keluarga kami setiap minggu!"</p>
                  <div className="flex items-center space-x-2">
                    <div className="flex">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star key={star} className="w-4 h-4 fill-orange-500 text-orange-500" />
                      ))}
                    </div>
                    <span className="text-sm text-orange-600">5.0</span>
                  </div>
                </CardContent>
              </Card>

              {/* Featured Testimonials */}
              {[
                {
                  name: "Hj. Siti Aminah",
                  role: "Ibu Rumah Tangga",
                  location: "Bekasi",
                  quote: "Sejak pertama kali coba, langsung jatuh cinta! Rempahnya autentik banget, mirip sama yang di Arab. Anak-anak juga suka, jadi solusi pas buat makanan keluarga.",
                  image: "family",
                  rating: 5
                },
                {
                  name: "Budi Kurniawan",
                  role: "Karyawan Swasta",
                  location: "Jakarta",
                  quote: "Paling pas buat lunch break di kantor. Porsinya banyak, harganya terjangkau, dan yang paling penting HALAL. Recommended banget!",
                  image: "office",
                  rating: 5
                },
                {
                  name: "Maya Putri",
                  role: "Mahasiswi",
                  location: "Tangerang",
                  quote: "Suka banget sama menu Saudi Spicy-nya! Pedasnya nendang tapi gak bikin sakit perut. Delivery-nya juga cepet, masih hangat pas sampe.",
                  image: "student",
                  rating: 4
                },
                {
                  name: "Ahmad Fauzi",
                  role: "Pengusaha",
                  location: "Bekasi",
                  quote: "Sering pesen buat acara kantor, Family Pack-nya paling worth it. Semua pada suka, dan pelayanannya ramah banget.",
                  image: "business",
                  rating: 5
                },
                {
                  name: "Dewi Lestari",
                  role: "Content Creator",
                  location: "Jakarta",
                  quote: "Almaz Fried Chicken emang beda! Dari segi rasa, kualitas, sampai pelayanan semuanya top. Worth every penny!",
                  image: "creator",
                  rating: 5
                }
              ].map((testimonial, index) => (
                <Card key={index} className="bg-white border-orange-200 card-hover">
                  <CardContent className="p-6">
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold mr-3">
                        {testimonial.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <h4 className="font-semibold text-orange-900">{testimonial.name}</h4>
                        <p className="text-sm text-orange-600">{testimonial.role} • {testimonial.location}</p>
                      </div>
                    </div>
                    <p className="text-orange-700 mb-4 italic">"{testimonial.quote}"</p>
                    <div className="flex items-center justify-between">
                      <div className="flex">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star 
                            key={star} 
                            className={`w-4 h-4 ${star <= testimonial.rating ? 'fill-orange-500 text-orange-500' : 'text-orange-300'}`} 
                          />
                        ))}
                      </div>
                      <Badge variant="outline" className="text-orange-600 border-orange-300">
                        {testimonial.image === 'family' ? 'Keluarga' : 
                         testimonial.image === 'office' ? 'Kantor' :
                         testimonial.image === 'student' ? 'Mahasiswa' :
                         testimonial.image === 'business' ? 'Bisnis' : 'Creator'}
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="text-center mt-12 animate-slide-in-up" style={{animationDelay: '0.6s'}}>
              <Button className="bg-orange-500 hover:bg-orange-600 text-white">
                <Heart className="w-4 h-4 mr-2" />
                Bagikan Pengalaman Anda
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Franchise Section */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-orange-50 to-orange-100">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12 animate-slide-in-up">
              <Badge className="mb-4 bg-orange-500 text-white">PELUANG USAHA</Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-orange-900 mb-4">
                Bergabunglah Bersama Almaz Fried Chicken
              </h2>
              <p className="text-orange-700 max-w-2xl mx-auto">
                Jadilah bagian dari kesuksesan kami dan raih peluang usaha yang menjanjikan
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-center mb-12">
              <div className="animate-slide-in-left">
                <h3 className="text-2xl font-bold text-orange-900 mb-6">Mengapa Memilih Franchise Almaz?</h3>
                <div className="space-y-4">
                  {[
                    {
                      icon: <Award className="w-6 h-6" />,
                      title: "Brand Terpercaya",
                      description: "Almaz Fried Chicken sudah dikenal sebagai ayam goreng Saudi No. 1 di Indonesia"
                    },
                    {
                      icon: <Store className="w-6 h-6" />,
                      title: "Investasi Terjangkau",
                      description: "Modal awal mulai dari Rp 150 juta dengan BEP cepat"
                    },
                    {
                      icon: <ChefHat className="w-6 h-6" />,
                      title: "Resep Rahasia",
                      description: "Akses ke resep autentik dan bumbu khas Timur Tengah"
                    },
                    {
                      icon: <Truck className="w-6 h-6" />,
                      title: "Support Penuh",
                      description: "Training, marketing, dan operational support 24/7"
                    }
                  ].map((item, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <div className="w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center text-white flex-shrink-0">
                        {item.icon}
                      </div>
                      <div>
                        <h4 className="font-semibold text-orange-900 mb-1">{item.title}</h4>
                        <p className="text-orange-700 text-sm">{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="animate-slide-in-right">
                <Card className="bg-white border-orange-200 shadow-lg">
                  <CardHeader>
                    <CardTitle className="text-orange-900">Paket Franchise</CardTitle>
                    <CardDescription className="text-orange-600">
                      Pilih paket franchise yang sesuai dengan budget Anda
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {[
                        {
                          name: "Paket Silver",
                          price: "Rp 150 Juta",
                          features: ["Luas 30m²", "Equipment lengkap", "Training 1 minggu", "Marketing kit"],
                          popular: false
                        },
                        {
                          name: "Paket Gold",
                          price: "Rp 250 Juta",
                          features: ["Luas 50m²", "Equipment premium", "Training 2 minggu", "Marketing support", "Brand ambassador"],
                          popular: true
                        },
                        {
                          name: "Paket Platinum",
                          price: "Rp 400 Juta",
                          features: ["Luas 80m²", "Equipment luxury", "Training 1 bulan", "Full marketing", "Exclusive territory"],
                          popular: false
                        }
                      ].map((pkg, index) => (
                        <div key={index} className={`p-4 rounded-lg border-2 ${pkg.popular ? 'border-orange-500 bg-orange-50' : 'border-orange-200'}`}>
                          {pkg.popular && (
                            <Badge className="mb-2 bg-orange-500 text-white">MOST POPULAR</Badge>
                          )}
                          <div className="flex justify-between items-start mb-2">
                            <h4 className="font-bold text-orange-900">{pkg.name}</h4>
                            <span className="font-bold text-orange-700">{pkg.price}</span>
                          </div>
                          <ul className="text-sm text-orange-600 space-y-1">
                            {pkg.features.map((feature, idx) => (
                              <li key={idx} className="flex items-center">
                                <Star className="w-3 h-3 fill-orange-500 text-orange-500 mr-2" />
                                {feature}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg animate-slide-in-up" style={{animationDelay: '0.4s'}}>
              <h3 className="text-2xl font-bold text-orange-900 mb-6 text-center">Proses Pendaftaran Franchise</h3>
              <div className="grid md:grid-cols-5 gap-4">
                {[
                  { step: "1", title: "Konsultasi", desc: "Diskusi tentang kelayakan lokasi dan budget" },
                  { step: "2", title: "Survey", desc: "Tim kami survey lokasi yang Anda usulkan" },
                  { step: "3", title: "Perjanjian", desc: "Signing franchise agreement" },
                  { step: "4", title: "Training", desc: "Pelatihan manajemen dan operasional" },
                  { step: "5", title: "Grand Opening", desc: "Launching outlet dengan support penuh" }
                ].map((item, index) => (
                  <div key={index} className="text-center">
                    <div className="w-16 h-16 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold text-xl mx-auto mb-3">
                      {item.step}
                    </div>
                    <h4 className="font-semibold text-orange-900 mb-1">{item.title}</h4>
                    <p className="text-sm text-orange-600">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="text-center mt-12 animate-slide-in-up" style={{animationDelay: '0.6s'}}>
              <Dialog>
                <DialogTrigger asChild>
                  <Button size="lg" className="bg-orange-500 hover:bg-orange-600 text-white text-lg px-8">
                    <Phone className="w-5 h-5 mr-2" />
                    Hubungi Franchise Team
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle className="text-orange-900">Formulir Franchise Almaz Fried Chicken</DialogTitle>
                    <DialogDescription>
                      Isi formulir di bawah ini untuk informasi lebih lanjut tentang peluang franchise
                    </DialogDescription>
                  </DialogHeader>
                  
                  {/* Franchise Message Feedback */}
                  {franchiseMessage.text && (
                    <div className={`p-4 rounded-lg ${
                      franchiseMessage.type === 'success' 
                        ? 'bg-green-100 text-green-800 border border-green-200' 
                        : 'bg-red-100 text-red-800 border border-red-200'
                    }`}>
                      <p className="text-sm font-medium">{franchiseMessage.text}</p>
                    </div>
                  )}

                  <form onSubmit={handleFranchiseSubmit} className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="franchise-name">Nama Lengkap *</Label>
                        <Input
                          id="franchise-name"
                          value={franchiseForm.name}
                          onChange={(e) => setFranchiseForm({...franchiseForm, name: e.target.value})}
                          required
                          placeholder="Masukkan nama lengkap Anda"
                        />
                      </div>
                      <div>
                        <Label htmlFor="franchise-phone">Nomor Telepon *</Label>
                        <Input
                          id="franchise-phone"
                          type="tel"
                          value={franchiseForm.phone}
                          onChange={(e) => setFranchiseForm({...franchiseForm, phone: e.target.value})}
                          required
                          placeholder="08xx-xxxx-xxxx"
                        />
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="franchise-email">Email</Label>
                        <Input
                          id="franchise-email"
                          type="email"
                          value={franchiseForm.email}
                          onChange={(e) => setFranchiseForm({...franchiseForm, email: e.target.value})}
                          placeholder="email@example.com"
                        />
                      </div>
                      <div>
                        <Label htmlFor="franchise-budget">Budget Investasi *</Label>
                        <Select onValueChange={(value) => setFranchiseForm({...franchiseForm, budget: value})}>
                          <SelectTrigger>
                            <SelectValue placeholder="Pilih range budget" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Rp 150 Juta - Rp 250 Juta">Rp 150 Juta - Rp 250 Juta</SelectItem>
                            <SelectItem value="Rp 250 Juta - Rp 400 Juta">Rp 250 Juta - Rp 400 Juta</SelectItem>
                            <SelectItem value="Di atas Rp 400 Juta">Di atas Rp 400 Juta</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    
                    <div>
                      <Label htmlFor="franchise-location">Lokasi yang Diinginkan *</Label>
                      <Input
                        id="franchise-location"
                        value={franchiseForm.location}
                        onChange={(e) => setFranchiseForm({...franchiseForm, location: e.target.value})}
                        required
                        placeholder="Kota/Kabupaten, Provinsi"
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="franchise-experience">Pengalaman Bisnis</Label>
                      <Select onValueChange={(value) => setFranchiseForm({...franchiseForm, experience: value})}>
                        <SelectTrigger>
                          <SelectValue placeholder="Pilih pengalaman bisnis" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Tidak ada pengalaman">Tidak ada pengalaman</SelectItem>
                          <SelectItem value="Pernah bisnis kuliner">Pernah bisnis kuliner</SelectItem>
                          <SelectItem value="Pernah bisnis franchise">Pernah bisnis franchise</SelectItem>
                          <SelectItem value="Pengusaha berpengalaman">Pengusaha berpengalaman</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div>
                      <Label htmlFor="franchise-message">Pesan Tambahan</Label>
                      <Textarea
                        id="franchise-message"
                        value={franchiseForm.message}
                        onChange={(e) => setFranchiseForm({...franchiseForm, message: e.target.value})}
                        placeholder="Ceritakan lebih lanjut tentang minat Anda pada franchise Almaz Fried Chicken"
                      />
                    </div>
                    
                    <Button type="submit" className="w-full bg-orange-500 hover:bg-orange-600 text-white" disabled={isSubmittingFranchise}>
                      {isSubmittingFranchise ? (
                        <>
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                          Mengirim...
                        </>
                      ) : (
                        'Kirim Formulir'
                      )}
                    </Button>
                  </form>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="py-16 md:py-24 bg-gradient-to-br from-orange-50 to-orange-100">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12 animate-slide-in-up">
              <Badge className="mb-4 bg-orange-500 text-white">FAQ</Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-orange-900 mb-4">
                Pertanyaan Umum
              </h2>
              <p className="text-orange-700 max-w-2xl mx-auto">
                Temukan jawaban untuk pertanyaan yang sering diajukan tentang Almaz Fried Chicken.
              </p>
            </div>

            <Accordion type="single" collapsible className="w-full space-y-4 stagger-animation">
              <AccordionItem value="item-1" className="bg-white border-orange-200 rounded-lg px-6 card-hover">
                <AccordionTrigger className="text-orange-900 hover:text-orange-600">
                  Apa menu andalan di Almaz Fried Chicken?
                </AccordionTrigger>
                <AccordionContent className="text-orange-700">
                  Menu andalan kami adalah Paket Mumtaz, PaNas, dan Ahsan dengan pilihan ayam Original atau Saudi (Spicy) 
                  yang kaya akan rempah khas Timur Tengah.
                </AccordionContent>
              </AccordionItem>
              
              <AccordionItem value="item-2" className="bg-white border-orange-200 rounded-lg px-6 card-hover">
                <AccordionTrigger className="text-orange-900 hover:text-orange-600">
                  Di mana saja lokasi cabang Almaz Fried Chicken?
                </AccordionTrigger>
                <AccordionContent className="text-orange-700">
                  Kami memiliki cabang di Bekasi (Galaxy, Jatibening, Tambun, Bintara) dan Tangerang (Banjarwijaya, Karawaci, Karang Tengah).
                </AccordionContent>
              </AccordionItem>
              
              <AccordionItem value="item-3" className="bg-white border-orange-200 rounded-lg px-6 card-hover">
                <AccordionTrigger className="text-orange-900 hover:text-orange-600">
                  Berapa kisaran harga menu di Almaz Fried Chicken?
                </AccordionTrigger>
                <AccordionContent className="text-orange-700">
                  Harga menu kami sangat terjangkau, mulai dari Rp 18.000 untuk paket hemat hingga Rp 76.000 untuk paket keluarga besar.
                </AccordionContent>
              </AccordionItem>
              
              <AccordionItem value="item-4" className="bg-white border-orange-200 rounded-lg px-6 card-hover">
                <AccordionTrigger className="text-orange-900 hover:text-orange-600">
                  Apakah Almaz Fried Chicken Halal?
                </AccordionTrigger>
                <AccordionContent className="text-orange-700">
                  Ya, seluruh bahan dan proses penyajian di Almaz Fried Chicken dijamin Halal dan higienis.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-orange-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-4 gap-8 mb-8 animate-slide-in-up">
              <div className="col-span-2">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
                    <span className="text-orange-900 font-bold text-lg">A</span>
                  </div>
                  <div>
                    <h3 className="font-bold text-lg">ALMAZ FRIED CHICKEN</h3>
                    <p className="text-orange-200 text-sm">Ayam Goreng Saudi No. 1 di Indonesia</p>
                  </div>
                </div>
                <p className="text-orange-200 mb-4">
                  Nikmati ayam goreng rempah khas Timur Tengah dengan cita rasa autentik dan harga terjangkau.
                </p>
              </div>
              
              <div className="animate-slide-in-up" style={{animationDelay: '0.2s'}}>
                <h4 className="font-bold mb-4">Kontak Kami</h4>
                <div className="space-y-2 text-orange-200">
                  <div className="flex items-center space-x-2 hover-lift p-2 rounded">
                    <Phone className="w-4 h-4" />
                    <span>0822-2422-2302</span>
                  </div>
                  <div className="flex items-center space-x-2 hover-lift p-2 rounded">
                    <Clock className="w-4 h-4" />
                    <span>08.00 - 22.00 WIB</span>
                  </div>
                </div>
              </div>
              
              <div className="animate-slide-in-up" style={{animationDelay: '0.4s'}}>
                <h4 className="font-bold mb-4">Ikuti Kami</h4>
                <div className="flex space-x-3">
                  <a href="#" className="w-10 h-10 bg-orange-800 rounded-lg flex items-center justify-center hover:bg-orange-700 transition-colors hover-lift">
                    <Instagram className="w-5 h-5" />
                  </a>
                  <a href="#" className="w-10 h-10 bg-orange-800 rounded-lg flex items-center justify-center hover:bg-orange-700 transition-colors hover-lift">
                    <Facebook className="w-5 h-5" />
                  </a>
                  <a href="#" className="w-10 h-10 bg-orange-800 rounded-lg flex items-center justify-center hover:bg-orange-700 transition-colors hover-lift">
                    <Music className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>
            
            <Separator className="bg-orange-800 mb-6" />
            
            <div className="text-center text-orange-200 animate-slide-in-up" style={{animationDelay: '0.6s'}}>
              <p>&copy; 2025 Almaz Fried Chicken. All Rights Reserved.</p>
              <div className="mt-2">
                <a href="/admin" className="text-orange-300 hover:text-white text-sm">
                  Admin Dashboard
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}