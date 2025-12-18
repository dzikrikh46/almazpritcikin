'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { 
  ShoppingCart, Users, TrendingUp, Clock, CheckCircle, XCircle, 
  Phone, MapPin, DollarSign, Star
} from 'lucide-react'

export default function AdminDashboard() {
  const [orders, setOrders] = useState([])
  const [franchiseInquiries, setFranchiseInquiries] = useState([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('orders')

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      const [ordersRes, franchiseRes] = await Promise.all([
        fetch('/api/orders'),
        fetch('/api/franchise')
      ])

      const ordersData = await ordersRes.json()
      const franchiseData = await franchiseRes.json()

      setOrders(ordersData.orders || [])
      setFranchiseInquiries(franchiseData.inquiries || [])
    } catch (error) {
      console.error('Error fetching admin data:', error)
    } finally {
      setLoading(false)
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800'
      case 'confirmed': return 'bg-blue-100 text-blue-800'
      case 'preparing': return 'bg-yellow-100 text-yellow-800'
      case 'delivering': return 'bg-purple-100 text-purple-800'
      case 'pending': return 'bg-orange-100 text-orange-800'
      case 'new': return 'bg-green-100 text-green-800'
      case 'contacted': return 'bg-blue-100 text-blue-800'
      case 'qualified': return 'bg-purple-100 text-purple-800'
      case 'closed': return 'bg-gray-100 text-gray-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusText = (status) => {
    switch (status) {
      case 'pending': return 'Menunggu'
      case 'confirmed': return 'Dikonfirmasi'
      case 'preparing': return 'Diproses'
      case 'delivering': return 'Diantar'
      case 'completed': return 'Selesai'
      case 'new': return 'Baru'
      case 'contacted': return 'Dihubungi'
      case 'qualified': return 'Kualifikasi'
      case 'closed': return 'Ditutup'
      default: return status
    }
  }

  const stats = {
    totalOrders: orders.length,
    pendingOrders: orders.filter(o => o.status === 'pending').length,
    completedOrders: orders.filter(o => o.status === 'completed').length,
    totalRevenue: orders.reduce((sum, order) => sum + order.totalPrice, 0),
    totalInquiries: franchiseInquiries.length,
    newInquiries: franchiseInquiries.filter(i => i.status === 'new').length
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Memuat data dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
              <Badge className="ml-3 bg-orange-500 text-white">Almaz Fried Chicken</Badge>
            </div>
            <Button onClick={fetchData} variant="outline">
              Refresh Data
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Pesanan</CardTitle>
              <ShoppingCart className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalOrders}</div>
              <p className="text-xs text-muted-foreground">
                {stats.pendingOrders} menunggu diproses
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pendapatan</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">Rp {stats.totalRevenue.toLocaleString('id-ID')}</div>
              <p className="text-xs text-muted-foreground">
                {stats.completedOrders} pesanan selesai
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Franchise Inquiry</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalInquiries}</div>
              <p className="text-xs text-muted-foreground">
                {stats.newInquiries} inquiry baru
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Conversion Rate</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {stats.totalOrders > 0 ? Math.round((stats.completedOrders / stats.totalOrders) * 100) : 0}%
              </div>
              <p className="text-xs text-muted-foreground">
                Rate pesanan selesai
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Tabs */}
        <div className="mb-6">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              <button
                onClick={() => setActiveTab('orders')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'orders'
                    ? 'border-orange-500 text-orange-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Pesanan ({orders.length})
              </button>
              <button
                onClick={() => setActiveTab('franchise')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'franchise'
                    ? 'border-orange-500 text-orange-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Franchise ({franchiseInquiries.length})
              </button>
            </nav>
          </div>
        </div>

        {/* Content */}
        {activeTab === 'orders' && (
          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Daftar Pesanan</CardTitle>
                <CardDescription>Kelola semua pesanan masuk</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {orders.length === 0 ? (
                    <div className="text-center py-8">
                      <ShoppingCart className="w-16 h-16 mx-auto text-gray-300 mb-4" />
                      <p className="text-gray-500">Belum ada pesanan</p>
                    </div>
                  ) : (
                    orders.map((order) => (
                      <div key={order.id} className="border rounded-lg p-4 hover:bg-gray-50">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                              <span className="text-orange-600 font-bold text-sm">#{order.id}</span>
                            </div>
                            <div>
                              <h4 className="font-semibold">{order.name}</h4>
                              <div className="flex items-center space-x-2 text-sm text-gray-600">
                                <Phone className="w-4 h-4" />
                                <span>{order.phone}</span>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center space-x-3">
                            <Badge className={getStatusColor(order.status)}>
                              {getStatusText(order.status)}
                            </Badge>
                            <span className="font-bold text-orange-600">
                              Rp {order.totalPrice.toLocaleString('id-ID')}
                            </span>
                            <span className="text-sm text-gray-500">
                              {new Date(order.createdAt).toLocaleString('id-ID')}
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2 text-sm text-gray-600">
                          <MapPin className="w-4 h-4" />
                          <span>{order.address}</span>
                          <span className="text-gray-400">•</span>
                          <span>{order.itemCount} item</span>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {activeTab === 'franchise' && (
          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Franchise Inquiries</CardTitle>
                <CardDescription>Kelola permintaan informasi franchise</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {franchiseInquiries.length === 0 ? (
                    <div className="text-center py-8">
                      <Users className="w-16 h-16 mx-auto text-gray-300 mb-4" />
                      <p className="text-gray-500">Belum ada inquiry franchise</p>
                    </div>
                  ) : (
                    franchiseInquiries.map((inquiry) => (
                      <div key={inquiry.id} className="border rounded-lg p-4 hover:bg-gray-50">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                              <span className="text-blue-600 font-bold text-sm">#{inquiry.id}</span>
                            </div>
                            <div>
                              <h4 className="font-semibold">{inquiry.name}</h4>
                              <div className="flex items-center space-x-2 text-sm text-gray-600">
                                <Phone className="w-4 h-4" />
                                <span>{inquiry.phone}</span>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center space-x-3">
                            <Badge className={getStatusColor(inquiry.status)}>
                              {getStatusText(inquiry.status)}
                            </Badge>
                            <span className="font-bold text-blue-600">
                              {inquiry.budget}
                            </span>
                            <span className="text-sm text-gray-500">
                              {new Date(inquiry.createdAt).toLocaleString('id-ID')}
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2 text-sm text-gray-600">
                          <MapPin className="w-4 h-4" />
                          <span>{inquiry.location}</span>
                          {inquiry.email && (
                            <>
                              <span className="text-gray-400">•</span>
                              <span>{inquiry.email}</span>
                            </>
                          )}
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}