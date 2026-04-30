import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Search, Trash2, Mail, Phone, User as UserIcon, Loader } from 'lucide-react';
import api from '../../services/api';
import { showToast } from '../../utils/toastNotification';
import { swal } from '../../utils/sweetAlert';

function UserManagement() {
    const [users, setUsers] = useState([]);
    const [filteredUsers, setFilteredUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [roleFilter, setRoleFilter] = useState('all');

    useEffect(() => {
        fetchUsers();
    }, [currentPage]);

    const fetchUsers = async () => {
        setLoading(true);
        try {
            const token = localStorage.getItem('accessToken');
            const res = await axios.get(
                api(`users?page=${currentPage}&limit=20${searchQuery ? `&search=${searchQuery}` : ''}`), 
                { headers: { Authorization: `Bearer ${token}` } }
            );
            setUsers(res.data.data);
            setTotalPages(res.data.totalPages);
            filterUsers(res.data.data);
        } catch (err) {
            console.error('Failed to load users:', err);
            showToast.error(err.response?.data?.message || 'Failed to load users');
        } finally {
            setLoading(false);
        }
    };

    const filterUsers = (userList) => {
        let filtered = [...userList];
        if (roleFilter !== 'all') {
            filtered = filtered.filter((u) => u.role === roleFilter);
        }
        setFilteredUsers(filtered);
    };

    useEffect(() => {
        filterUsers(users);
    }, [roleFilter, users]);

    const handleSearch = (e) => {
        setSearchQuery(e.target.value);
        setCurrentPage(1);
    };

    useEffect(() => {
        if (searchQuery) {
            const timer = setTimeout(() => {
                setCurrentPage(1);
                fetchUsers();
            }, 500);
            return () => clearTimeout(timer);
        }
    }, [searchQuery]);

    const handleDelete = async (userId, userName) => {
        const result = await swal.confirmDelete(`user "${userName}"`);
        if (result.isConfirmed) {
            swal.loading('Deleting user...', '');
            try {
                const token = localStorage.getItem('accessToken');
                await axios.delete(api(`users/${userId}`), {
                    headers: { Authorization: `Bearer ${token}` },
                });
                setUsers(users.filter((u) => u._id !== userId));
                swal.close();
                await swal.success({ title: 'Deleted!', text: 'User has been deleted successfully.' });
                showToast.success('User deleted successfully!');
            } catch (err) {
                swal.close();
                showToast.error(err.response?.data?.message || 'Failed to delete user');
                await swal.error({
                    title: 'Error!',
                    text: err.response?.data?.message || 'Failed to delete user.',
                });
            }
        }
    };

    const getRoleColor = (role) => (role === 'admin' ? 'danger' : 'primary');

    const formatDate = (date) =>
        new Date(date).toLocaleDateString('en-IN', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
        });

    return (
        <div className="bg-light min-vh-100 py-5">
            <style>{`
        .spinner { animation: spin 1s linear infinite; }
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        .user-row { transition: background-color 0.15s ease; }
        .user-row:hover { background-color: #f8f9ff !important; }
        .avatar-circle {
          width: 40px; height: 40px; border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          background-color: rgba(13, 110, 253, 0.1); flex-shrink: 0;
        }
      `}</style>

            <div className="container-lg">

                {/* Header */}
                <div className="mb-4">
                    <h1 className="display-5 fw-bold text-dark mb-1">👥 User Management</h1>
                    <p className="text-muted fs-6 mb-0">Manage and monitor all registered users</p>
                </div>

                {/* Stats */}
                {!loading && users.length > 0 && (
                    <div className="row g-3 mb-4">
                        {[
                            { label: 'Total Users', value: filteredUsers.length, color: 'primary' },
                            { label: 'Admins', value: filteredUsers.filter((u) => u.role === 'admin').length, color: 'danger' },
                            { label: 'Regular Users', value: filteredUsers.filter((u) => u.role === 'user').length, color: 'info' },
                            { label: 'Total Pages', value: totalPages, color: 'success' },
                        ].map(({ label, value, color }) => (
                            <div key={label} className="col-md-3 col-sm-6">
                                <div className="card border-0 shadow-sm">
                                    <div className="card-body text-center py-3">
                                        <div className={`fs-3 fw-bold text-${color} mb-1`}>{value}</div>
                                        <div className="small text-muted">{label}</div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Controls */}
                <div className="card border-0 shadow-sm mb-4">
                    <div className="card-body p-3">
                        <div className="row g-3">
                            <div className="col-md-6">
                                <div className="position-relative">
                                    <Search
                                        size={16}
                                        className="position-absolute top-50 translate-middle-y text-muted"
                                        style={{ left: '12px' }}
                                    />
                                    <input
                                        type="text"
                                        className="form-control ps-5"
                                        placeholder="Search by name, email, or phone..."
                                        value={searchQuery}
                                        onChange={handleSearch}
                                    />
                                </div>
                            </div>
                            <div className="col-md-3">
                                <select
                                    className="form-select"
                                    value={roleFilter}
                                    onChange={(e) => setRoleFilter(e.target.value)}
                                >
                                    <option value="all">All Roles</option>
                                    <option value="admin">Admin</option>
                                    <option value="user">Regular User</option>
                                </select>
                            </div>
                            <div className="col-md-3 d-flex align-items-center">
                                <span className="text-muted small">
                                    Showing <strong>{filteredUsers.length}</strong> user{filteredUsers.length !== 1 ? 's' : ''}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* List */}
                <div className="card border-0 shadow-sm overflow-hidden">

                    {/* Table Header */}
                    {!loading && filteredUsers.length > 0 && (
                        <div
                            className="d-none d-md-flex align-items-center px-4 py-2 border-bottom"
                            style={{ backgroundColor: '#f8f9fa' }}
                        >
                            <div style={{ width: '40px' }} className="me-3" />
                            <div className="flex-grow-1 row gx-3 small fw-semibold text-muted text-uppercase">
                                <div className="col-md-3">User</div>
                                <div className="col-md-3">Email</div>
                                <div className="col-md-2">Phone</div>
                                <div className="col-md-2">Joined</div>
                                <div className="col-md-2 text-end">Action</div>
                            </div>
                        </div>
                    )}

                    {loading ? (
                        <div className="text-center py-5">
                            <Loader size={40} className="text-primary mb-3 spinner" />
                            <p className="text-muted mb-0">Loading users...</p>
                        </div>

                    ) : filteredUsers.length === 0 ? (
                        <div className="text-center py-5">
                            <div className="display-1 mb-3">👤</div>
                            <h5 className="fw-bold text-dark mb-1">No Users Found</h5>
                            <p className="text-muted mb-0">
                                {searchQuery ? 'Try adjusting your search terms' : 'No users available'}
                            </p>
                        </div>

                    ) : (
                        <ul className="list-unstyled mb-0">
                            {filteredUsers.map((user, index) => (
                                <li
                                    key={user._id}
                                    className={`user-row d-flex align-items-center px-4 py-3 ${index !== filteredUsers.length - 1 ? 'border-bottom' : ''
                                        }`}
                                >
                                    {/* Avatar */}
                                    <div className="avatar-circle me-3">
                                        <UserIcon size={18} className="text-primary" />
                                    </div>

                                    {/* Info Grid */}
                                    <div className="flex-grow-1 row gx-3 align-items-center">

                                        {/* Name + Role */}
                                        <div className="col-12 col-md-3 mb-1 mb-md-0">
                                            <div className="fw-semibold text-dark lh-sm">{user.name}</div>
                                            <span className={`badge bg-${getRoleColor(user.role)} mt-1`}>
                                                {user.role?.toUpperCase()}
                                            </span>
                                        </div>

                                        {/* Email */}
                                        <div className="col-12 col-md-3 mb-1 mb-md-0">
                                            <div className="d-flex align-items-center gap-2 small text-muted">
                                                <Mail size={13} className="flex-shrink-0" />
                                                <span className="text-truncate">{user.email}</span>
                                            </div>
                                        </div>

                                        {/* Phone */}
                                        <div className="col-12 col-md-2 mb-1 mb-md-0">
                                            <div className="d-flex align-items-center gap-2 small text-muted">
                                                <Phone size={13} className="flex-shrink-0" />
                                                <span>{user.number}</span>
                                            </div>
                                        </div>

                                        {/* Joined Date */}
                                        <div className="col-12 col-md-2 mb-2 mb-md-0">
                                            <div className="small text-muted">{formatDate(user.createdAt)}</div>
                                        </div>

                                        {/* Delete Action */}
                                        <div className="col-12 col-md-2 text-md-end">
                                            <button
                                                className="btn btn-outline-danger btn-sm d-inline-flex align-items-center gap-1"
                                                onClick={() => handleDelete(user._id, user.name)}
                                            >
                                                <Trash2 size={14} />
                                                <span>Delete</span>
                                            </button>
                                        </div>

                                    </div>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>

                {/* Pagination */}
                {!loading && totalPages > 1 && (
                    <div className="d-flex justify-content-center align-items-center gap-2 mt-4">
                        <button
                            className="btn btn-outline-primary btn-sm"
                            onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                            disabled={currentPage === 1}
                        >
                            ← Previous
                        </button>

                        <div className="d-flex gap-1">
                            {Array.from({ length: Math.min(5, totalPages) }).map((_, i) => {
                                let pageNum;
                                if (totalPages <= 5) pageNum = i + 1;
                                else if (currentPage <= 3) pageNum = i + 1;
                                else if (currentPage >= totalPages - 2) pageNum = totalPages - 4 + i;
                                else pageNum = currentPage - 2 + i;

                                return (
                                    <button
                                        key={pageNum}
                                        className={`btn btn-sm ${currentPage === pageNum ? 'btn-primary' : 'btn-outline-primary'}`}
                                        onClick={() => setCurrentPage(pageNum)}
                                    >
                                        {pageNum}
                                    </button>
                                );
                            })}
                        </div>

                        <button
                            className="btn btn-outline-primary btn-sm"
                            onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                            disabled={currentPage === totalPages}
                        >
                            Next →
                        </button>
                    </div>
                )}

            </div>
        </div>
    );
}

export default UserManagement;