import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, Eye } from 'lucide-react';
import { PageHeader } from '../../components/shared/PageHeader';
import { DataTable } from '../../components/shared/DataTable';
import { ConfirmDialog } from '../../components/shared/ConfirmDialog';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';

interface Showtime {
  id: string;
  movieTitle: string;
  cinemaName: string;
  roomName: string;
  startTime: string;
  price: number;
  status: 'SCHEDULED' | 'ONGOING' | 'FINISHED' | 'CANCELED';
}

const AdminShowtimes: React.FC = () => {
  const [showtimes, setShowtimes] = useState<Showtime[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleteDialog, setDeleteDialog] = useState<{
    open: boolean;
    showtime: Showtime | null;
  }>({ open: false, showtime: null });

  useEffect(() => {
    const fetchShowtimes = async () => {
      setLoading(true);
      try {
        await new Promise(resolve => setTimeout(resolve, 1000));
        setShowtimes([
          {
            id: '1',
            movieTitle: 'Spider-Man: No Way Home',
            cinemaName: 'Cinema Center',
            roomName: 'Room A1',
            startTime: '2024-12-20T14:00:00Z',
            price: 120000,
            status: 'SCHEDULED',
          },
          {
            id: '2',
            movieTitle: 'The Batman',
            cinemaName: 'Galaxy Cinema',
            roomName: 'Room B2',
            startTime: '2024-12-20T18:30:00Z',
            price: 140000,
            status: 'ONGOING',
          },
          {
            id: '3',
            movieTitle: 'Dune: Part Two',
            cinemaName: 'Platinum Cineplex',
            roomName: 'Room C3',
            startTime: '2024-12-21T10:15:00Z',
            price: 160000,
            status: 'FINISHED',
          },
          {
            id: '4',
            movieTitle: 'Avatar: The Way of Water',
            cinemaName: 'CGV Cinema',
            roomName: 'Room D1',
            startTime: '2024-12-21T21:00:00Z',
            price: 180000,
            status: 'CANCELED',
          },
        ]);
      } catch (error) {
        console.error('Error fetching showtimes:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchShowtimes();
  }, []);

  const handleDeleteShowtime = async (showtime: Showtime) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      setShowtimes(prev => prev.filter(s => s.id !== showtime.id));
      console.log('Showtime deleted:', showtime.movieTitle);
    } catch (error) {
      console.error('Error deleting showtime:', error);
    }
  };

  const getStatusBadge = (status: Showtime['status']) => {
    switch (status) {
      case 'SCHEDULED':
        return <Badge className="bg-blue-100 text-blue-800">Scheduled</Badge>;
      case 'ONGOING':
        return <Badge className="bg-green-100 text-green-800">Ongoing</Badge>;
      case 'FINISHED':
        return <Badge className="bg-gray-100 text-gray-800">Finished</Badge>;
      case 'CANCELED':
        return <Badge className="bg-red-100 text-red-800">Canceled</Badge>;
      default:
        return <Badge>{status}</Badge>;
    }
  };

  const columns = [
    {
      key: 'movieTitle',
      title: 'Movie',
      sortable: true,
      render: (value: string, record: Showtime) => (
        <div className="flex items-center space-x-3">
          <div className="w-12 h-16 bg-gradient-to-br from-purple-500 to-pink-600 rounded flex items-center justify-center">
            <span className="text-white text-xs font-bold">
              {value.substring(0, 2).toUpperCase()}
            </span>
          </div>
          <div>
            <div className="font-medium">{value}</div>
            <div className="text-sm text-muted-foreground">
              {record.cinemaName} - {record.roomName}
            </div>
          </div>
        </div>
      ),
    },
    {
      key: 'startTime',
      title: 'Schedule',
      sortable: true,
      render: (value: string) => {
        const date = new Date(value);
        return (
          <div>
            <div className="font-medium">{date.toLocaleDateString()}</div>
            <div className="text-sm text-muted-foreground">{date.toLocaleTimeString()}</div>
          </div>
        );
      },
    },
    {
      key: 'price',
      title: 'Price',
      sortable: true,
      render: (value: number) => `₫${value.toLocaleString()}`,
    },
    {
      key: 'status',
      title: 'Status',
      render: (value: Showtime['status']) => getStatusBadge(value),
    },
    {
      key: 'actions',
      title: 'Actions',
      render: (value: any, record: Showtime) => (
        <div className="flex items-center space-x-1">
          <Button size="sm" variant="outline">
            <Eye className="h-4 w-4" />
          </Button>
          <Button size="sm" variant="outline">
            <Edit2 className="h-4 w-4" />
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => setDeleteDialog({ open: true, showtime: record })}
          >
            <Trash2 className="h-4 w-4 text-red-600" />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Showtimes"
        description="Manage cinema showtimes and schedules"
        breadcrumbs={[
          { label: 'Admin', href: '/admin' },
          { label: 'Showtimes' },
        ]}
        actions={
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Add Showtime
          </Button>
        }
      />

      <DataTable
        data={showtimes}
        columns={columns}
        loading={loading}
        searchPlaceholder="Search showtimes..."
        pageSize={10}
        emptyMessage="No showtimes found"
      />

      <ConfirmDialog
        open={deleteDialog.open}
        onOpenChange={(open) => setDeleteDialog({ open, showtime: null })}
        title="Delete Showtime"
        description={`Are you sure you want to delete the showtime for "${deleteDialog.showtime?.movieTitle}"? This action cannot be undone.`}
        confirmText="Delete"
        variant="destructive"
        onConfirm={async () => {
          if (deleteDialog.showtime) {
            await handleDeleteShowtime(deleteDialog.showtime);
          }
        }}
      />
    </div>
  );
};

export default AdminShowtimes;