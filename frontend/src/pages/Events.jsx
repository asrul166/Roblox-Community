import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const Events = () => {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [showCreateForm, setShowCreateForm] = useState(false);
    const [newEvent, setNewEvent] = useState({
        title: '',
        description: '',
        type: 'game_event',
        startDate: '',
        endDate: ''
    });
    const [selectedStatus, setSelectedStatus] = useState('');

    const eventTypes = [
        { value: 'game_event', label: 'Game Event' },
        { value: 'tournament', label: 'Tournament' },
        { value: 'workshop', label: 'Workshop' },
        { value: 'meetup', label: 'Meetup' },
    ];

    const statusOptions = [
        { value: '', label: 'Semua Status' },
        { value: 'upcoming', label: 'Upcoming' },
        { value: 'ongoing', label: 'Ongoing' },
        { value: 'completed', label: 'Completed' },
    ];

    useEffect(() => {
        fetchEvents();
    }, [selectedStatus]);

    const fetchEvents = async () => {
        try {
        setLoading(true);
        const url = selectedStatus
            ? `http://localhost:3000/events?status=${selectedStatus}`
            : 'http://localhost:3000/events';
        const response = await axios.get(url);
        setEvents(response.data.events || []);
        } catch (err) {
        setError('Gagal memuat events');
        console.error('Error fetching events:', err);
        } finally {
        setLoading(false);
        }
    };

    const handleCreateEvent = async (e) => {
        e.preventDefault();
        const token = localStorage.getItem('token');

        if (!token) {
        setError('Anda harus login untuk membuat event');
        return;
        }

        if (!newEvent.title.trim() || !newEvent.description.trim()) {
        setError('Judul dan deskripsi tidak boleh kosong');
        return;
        }

        try {
        await axios.post('http://localhost:3000/events', newEvent, {
            headers: { Authorization: `Bearer ${token}` },
        });

        setNewEvent({
            title: '',
            description: '',
            type: 'game_event',
            startDate: '',
            endDate: ''
        });
        setShowCreateForm(false);
        fetchEvents();
        } catch (err) {
        setError('Gagal membuat event');
        console.error('Error creating event:', err);
        }
    };

    const handleJoinEvent = async (eventId) => {
        try {
        const token = localStorage.getItem('token');
        if (!token) {
            setError('Anda harus login untuk join event');
            return;
        }

        await axios.post(`http://localhost:3000/events/${eventId}/join`, {}, {
            headers: { Authorization: `Bearer ${token}` },
        });
        fetchEvents();
        } catch (err) {
        setError('Gagal join event');
        console.error('Error joining event:', err);
        }
    };

    const handleLeaveEvent = async (eventId) => {
        try {
        const token = localStorage.getItem('token');
        if (!token) {
            setError('Anda harus login untuk leave event');
            return;
        }

        await axios.post(`http://localhost:3000/events/${eventId}/leave`, {}, {
            headers: { Authorization: `Bearer ${token}` },
        });
        fetchEvents();
        } catch (err) {
        setError('Gagal leave event');
        console.error('Error leaving event:', err);
        }
    };

    const getStatusBadge = (status) => {
        const statusClasses = {
        upcoming: 'bg-blue-100 text-blue-800',
        ongoing: 'bg-green-100 text-green-800',
        completed: 'bg-gray-100 text-gray-800',
        };
        return statusClasses[status] || 'bg-gray-100 text-gray-800';
    };

    if (loading) {
        return (
        <div className="min-h-screen bg-gray-100 flex items-center justify-center">
            <div className="text-xl text-gray-600">Loading...</div>
        </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-100">
        <div className="max-w-6xl mx-auto py-8 px-4">
            <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold text-gray-800">Komunitas Events</h1>
            <button
                onClick={() => setShowCreateForm(!showCreateForm)}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
                {showCreateForm ? 'Batal' : 'Buat Event Baru'}
            </button>
        </div>

        {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4 flex justify-between items-center">
                <span>{error}</span>
                <button onClick={() => setError('')} className="text-red-700 hover:text-red-900">×</button>
            </div>
        )}

        <div className="mb-6">
            <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
                {statusOptions.map((status) => (
                <option key={status.value} value={status.value}>
                    {status.label}
                </option>
                ))}
            </select>
        </div>

        {showCreateForm && (
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
                <h2 className="text-xl font-semibold mb-4">Buat Event Baru</h2>
                <form onSubmit={handleCreateEvent}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div>
                    <label className="block text-gray-700 mb-2">Judul Event</label>
                    <input
                        type="text"
                        value={newEvent.title}
                        onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Masukkan judul event..."
                        required
                    />
                    </div>
                    <div>
                    <label className="block text-gray-700 mb-2">Tipe Event</label>
                    <select
                        value={newEvent.type}
                        onChange={(e) => setNewEvent({ ...newEvent, type: e.target.value })}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                        {eventTypes.map((type) => (
                        <option key={type.value} value={type.value}>
                            {type.label}
                        </option>
                        ))}
                    </select>
                    </div>
                </div>
                <div className="mb-4">
                    <label className="block text-gray-700 mb-2">Deskripsi</label>
                    <textarea
                    value={newEvent.description}
                    onChange={(e) => setNewEvent({ ...newEvent, description: e.target.value })}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 h-24 resize-none"
                    placeholder="Masukkan deskripsi event..."
                    required
                />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div>
                    <label className="block text-gray-700 mb-2">Tanggal Mulai</label>
                    <input
                        type="datetime-local"
                        value={newEvent.startDate}
                        onChange={(e) => setNewEvent({ ...newEvent, startDate: e.target.value })}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    </div>
                    <div>
                    <label className="block text-gray-700 mb-2">Tanggal Selesai</label>
                    <input
                        type="datetime-local"
                        value={newEvent.endDate}
                        onChange={(e) => setNewEvent({ ...newEvent, endDate: e.target.value })}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    </div>
                </div>
                <div className="flex justify-end space-x-2">
                    <button
                    type="button"
                    onClick={() => setShowCreateForm(false)}
                    className="px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50"
                    >
                    Batal
                    </button>
                    <button
                    type="submit"
                    className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                    >
                    Buat Event
                    </button>
                </div>
                </form>
            </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {events.length === 0 ? (
                <div className="col-span-full bg-white rounded-lg shadow-md p-8 text-center">
                <p className="text-gray-500">Belum ada event di kategori ini.</p>
                </div>
            ) : (
                events.map((event) => (
                <div key={event.id} className="bg-white rounded-lg shadow-md p-6">
                    <div className="flex justify-between items-start mb-4">
                    <div>
                        <h3 className="text-xl font-semibold text-gray-800 mb-2">{event.title}</h3>
                        <div className="flex items-center space-x-2 mb-2">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusBadge(event.status)}`}>
                            {event.status}
                        </span>
                        <span className="text-sm text-gray-600">{event.type}</span>
                        </div>
                    </div>
                    </div>
                    <p className="text-gray-700 mb-4 line-clamp-3">{event.description}</p>
                    <div className="text-sm text-gray-600 mb-4">
                    <p>Oleh: {event.organizer?.username || 'Unknown'}</p>
                    <p>Peserta: {event.participants?.length || 0}</p>
                    {event.startDate && (
                        <p>Mulai: {new Date(event.startDate).toLocaleString()}</p>
                    )}
                    </div>
                    <div className="flex justify-between items-center">
                    <Link
                        to={`/events/${event.id}`}
                        className="text-blue-600 hover:text-blue-800"
                    >
                        Lihat Detail →
                    </Link>
                    <div className="flex space-x-2">
                        {event.status === 'upcoming' && (
                        <button
                            onClick={() => handleJoinEvent(event.id)}
                            className="px-3 py-1 bg-green-600 text-white text-sm rounded hover:bg-green-700"
                        >
                            Join
                        </button>
                        )}
                        {event.status === 'ongoing' && (
                        <button
                            onClick={() => handleLeaveEvent(event.id)}
                            className="px-3 py-1 bg-red-600 text-white text-sm rounded hover:bg-red-700"
                        >
                            Leave
                        </button>
                        )}
                    </div>
                    </div>
                </div>
                ))
            )}
            </div>
        </div>
        </div>
    );
};

export default Events;
