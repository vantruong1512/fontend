import React, { useEffect, useState } from 'react';
import { BarChart3, Users, Film, Ticket, TrendingUp, Calendar } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';

interface KPIData {
  totalUsers: number;
  totalMovies: number;
  totalBookings: number;
  totalRevenue: number;
  todayBookings: number;
  weeklyGrowth: number;
}

const AdminDashboard: React.FC = () => {
  const [kpiData, setKpiData] = useState<KPIData>({
    totalUsers: 0,
    totalMovies: 0,
    totalBookings: 0,
    totalRevenue: 0,
    todayBookings: 0,
    weeklyGrowth: 0,
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate API call - later we'll connect to real API
    const fetchKPIData = async () => {
      try {
        setIsLoading(true);
        // Mock data for now
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        setKpiData({
          totalUsers: 1247,
          totalMovies: 45,
          totalBookings: 3891,
          totalRevenue: 156789000, // in VND
          todayBookings: 23,
          weeklyGrowth: 12.5,
        });
      } catch (error) {
        console.error('Error fetching KPI data:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchKPIData();
  }, []);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
    }).format(amount);
  };

  const kpiCards = [
    {
      title: 'Total Users',
      value: kpiData.totalUsers.toLocaleString(),
      icon: Users,
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
      change: '+8.2%',
    },
    {
      title: 'Total Movies',
      value: kpiData.totalMovies.toString(),
      icon: Film,
      color: 'text-purple-600',
      bgColor: 'bg-purple-100',
      change: '+3.1%',
    },
    {
      title: 'Total Bookings',
      value: kpiData.totalBookings.toLocaleString(),
      icon: Ticket,
      color: 'text-green-600',
      bgColor: 'bg-green-100',
      change: '+15.3%',
    },
    {
      title: 'Total Revenue',
      value: formatCurrency(kpiData.totalRevenue),
      icon: BarChart3,
      color: 'text-orange-600',
      bgColor: 'bg-orange-100',
      change: '+22.1%',
    },
    {
      title: 'Today Bookings',
      value: kpiData.todayBookings.toString(),
      icon: Calendar,
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-100',
      change: '+5.4%',
    },
    {
      title: 'Weekly Growth',
      value: `${kpiData.weeklyGrowth}%`,
      icon: TrendingUp,
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-100',
      change: '+2.1%',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">
            Welcome back! Here's what's happening with your cinema.
          </p>
        </div>
        <Button>
          <BarChart3 className="mr-2 h-4 w-4" />
          View Reports
        </Button>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {kpiCards.map((card) => {
          const Icon = card.icon;
          return (
            <Card key={card.title} className="hover:shadow-md transition-shadow">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">
                  {card.title}
                </CardTitle>
                <div className={`p-2 rounded-full ${card.bgColor}`}>
                  <Icon className={`h-4 w-4 ${card.color}`} />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">
                  {isLoading ? (
                    <div className="h-8 bg-gray-200 rounded animate-pulse" />
                  ) : (
                    card.value
                  )}
                </div>
                <p className="text-xs text-muted-foreground">
                  <span className="text-green-600 font-medium">{card.change}</span> from last month
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Recent Activity Section */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Recent Bookings</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {isLoading ? (
                Array.from({ length: 3 }).map((_, i) => (
                  <div key={i} className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-gray-200 rounded animate-pulse" />
                    <div className="space-y-2 flex-1">
                      <div className="h-4 bg-gray-200 rounded animate-pulse" />
                      <div className="h-3 bg-gray-200 rounded animate-pulse w-1/2" />
                    </div>
                  </div>
                ))
              ) : (
                <>
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                      <Ticket className="h-5 w-5 text-blue-600" />
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm font-medium">Spider-Man: No Way Home</p>
                      <p className="text-xs text-muted-foreground">2 tickets • 5 minutes ago</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                      <Ticket className="h-5 w-5 text-green-600" />
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm font-medium">The Batman</p>
                      <p className="text-xs text-muted-foreground">1 ticket • 12 minutes ago</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                      <Ticket className="h-5 w-5 text-purple-600" />
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm font-medium">Dune: Part Two</p>
                      <p className="text-xs text-muted-foreground">3 tickets • 25 minutes ago</p>
                    </div>
                  </div>
                </>
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Popular Movies</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {isLoading ? (
                Array.from({ length: 3 }).map((_, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-16 bg-gray-200 rounded animate-pulse" />
                      <div className="space-y-1">
                        <div className="h-4 bg-gray-200 rounded animate-pulse w-24" />
                        <div className="h-3 bg-gray-200 rounded animate-pulse w-16" />
                      </div>
                    </div>
                    <div className="h-6 bg-gray-200 rounded animate-pulse w-12" />
                  </div>
                ))
              ) : (
                <>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded flex items-center justify-center">
                        <Film className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <p className="text-sm font-medium">Spider-Man: No Way Home</p>
                        <p className="text-xs text-muted-foreground">245 bookings</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold">₫2.4M</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-16 bg-gradient-to-br from-green-500 to-blue-600 rounded flex items-center justify-center">
                        <Film className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <p className="text-sm font-medium">The Batman</p>
                        <p className="text-xs text-muted-foreground">189 bookings</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold">₫1.9M</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-16 bg-gradient-to-br from-purple-500 to-pink-600 rounded flex items-center justify-center">
                        <Film className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <p className="text-sm font-medium">Dune: Part Two</p>
                        <p className="text-xs text-muted-foreground">156 bookings</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold">₫1.6M</p>
                    </div>
                  </div>
                </>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AdminDashboard;