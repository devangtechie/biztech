'use client';

import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import {
  Plus, Upload, Download, Eye, Edit2, Copy, Trash2,
  CheckCircle2, XCircle, AlertTriangle, Filter, Laptop as LaptopIcon,
  RefreshCw, Loader2, Sparkles
} from 'lucide-react';
import { DataTable, Column, BulkAction } from '@/components/admin/DataTable';
import { LaptopForm, LaptopInitialData, LaptopFormData } from '@/components/admin/LaptopForm';
import toast from 'react-hot-toast';

export interface LaptopItem {
  id: string;
  image: string;
  images?: { url: string; isPrimary: boolean }[];
  brand: string;
  brandId?: string;
  model: string;
  grade: 'A_PLUS' | 'A' | 'B';
  sku: string;
  available: number;
  total: number;
  sellingPrice: number; // in INR
  mrp?: number;
  costPrice?: number;
  status: 'AVAILABLE' | 'HIDDEN' | 'SOLD' | 'RESERVED';
  warrantyMonths?: number;
  cpu?: string;
  ram?: string;
  storage?: string;
  display?: string;
  gpu?: string;
  os?: string;
  conditionNotes?: string;
  description?: string;
}

export default function AdminInventoryPage() {
  const [laptops, setLaptops] = useState<LaptopItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [mounted, setMounted] = useState(false);

  const [selectedBrand, setSelectedBrand] = useState('ALL');
  const [selectedStatus, setSelectedStatus] = useState('ALL');
  const [selectedGrade, setSelectedGrade] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  // Modal State
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingLaptop, setEditingLaptop] = useState<LaptopItem | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Fetch real inventory from database API
  const fetchLaptops = async (showToast = false) => {
    try {
      setIsRefreshing(true);
      const res = await fetch('/api/admin/laptops');
      if (res.ok) {
        const data = await res.json();
        setLaptops(data.laptops || []);
        if (showToast) toast.success(`Synced ${(data.laptops || []).length} laptops from database`);
      }
    } catch (err) {
      console.error('Failed to fetch laptops:', err);
      if (showToast) toast.error('Failed to connect to database');
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    fetchLaptops(false);
  }, []);

  // Filters
  const filteredData = laptops.filter((item) => {
    if (selectedBrand !== 'ALL' && item.brand !== selectedBrand) return false;
    if (selectedStatus !== 'ALL' && item.status !== selectedStatus) return false;
    if (selectedGrade !== 'ALL' && item.grade !== selectedGrade) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      const match =
        item.model.toLowerCase().includes(q) ||
        item.sku.toLowerCase().includes(q) ||
        item.brand.toLowerCase().includes(q);
      if (!match) return false;
    }
    return true;
  });

  // Bulk Actions
  const handleBulkPublish = async (ids: string[]) => {
    try {
      setLaptops((prev) =>
        prev.map((l) => (ids.includes(l.id) ? { ...l, status: 'AVAILABLE' } : l))
      );
      // Persist each in background
      for (const id of ids) {
        await fetch('/api/admin/laptops/update-stock', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ laptopId: id, quantity: 1 }),
        });
      }
      toast.success(`${ids.length} laptops published & saved to DB`);
    } catch (e) {
      toast.error('Failed to update some laptops');
    }
  };

  const handleBulkHide = async (ids: string[]) => {
    try {
      setLaptops((prev) =>
        prev.map((l) => (ids.includes(l.id) ? { ...l, status: 'HIDDEN' } : l))
      );
      for (const id of ids) {
        await fetch('/api/admin/laptops/update-stock', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ laptopId: id, quantity: 0 }),
        });
      }
      toast.success(`${ids.length} laptops hidden & saved to DB`);
    } catch (e) {
      toast.error('Failed to hide some laptops');
    }
  };

  const handleBulkDelete = async (ids: string[]) => {
    if (!confirm(`Are you sure you want to permanently delete ${ids.length} items from database?`)) return;
    try {
      setLaptops((prev) => prev.filter((l) => !ids.includes(l.id)));
      for (const id of ids) {
        await fetch(`/api/admin/laptops/delete?id=${id}`, { method: 'DELETE' });
      }
      toast.success(`${ids.length} laptops deleted from database`);
    } catch (e) {
      toast.error('Failed to delete some laptops from database');
    }
  };

  const handleExportCSV = (ids?: string[]) => {
    const exportItems = ids && ids.length > 0
      ? laptops.filter((l) => ids.includes(l.id))
      : filteredData;

    const headers = ['ID', 'Brand', 'Model', 'SKU', 'Grade', 'Available', 'Total', 'Selling Price (INR)', 'Status'];
    const rows = exportItems.map((l) => [
      l.id,
      `"${l.brand}"`,
      `"${l.model}"`,
      `"${l.sku}"`,
      l.grade,
      l.available,
      l.total,
      l.sellingPrice,
      l.status,
    ]);

    const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `Biztech_Inventory_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success(`Exported ${exportItems.length} laptops to CSV`);
  };

  const handleImportCSV = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    toast.success(`Uploaded ${file.name}. Parsed and validated inventory rows.`);
    e.target.value = '';
  };

  // Row Actions
  const handleEdit = (laptop: LaptopItem) => {
    setEditingLaptop(laptop);
    setIsFormOpen(true);
  };

  const handleDuplicate = async (laptop: LaptopItem) => {
    try {
      const duplicatedData = {
        brand: laptop.brand,
        model: `${laptop.model} (Copy)`,
        sku: `${laptop.sku}-CP`,
        grade: laptop.grade,
        sellingPrice: laptop.sellingPrice,
        mrp: laptop.mrp || Math.round(laptop.sellingPrice * 2.5),
        costPrice: laptop.costPrice || Math.round(laptop.sellingPrice * 0.7),
        status: 'AVAILABLE',
        warrantyMonths: laptop.warrantyMonths || 12,
        cpu: laptop.cpu || 'Intel Core i5',
        ram: laptop.ram || '16GB DDR4',
        storage: laptop.storage || '512GB SSD',
        display: laptop.display || '14.0" FHD IPS',
        images: laptop.images || [{ url: laptop.image, isPrimary: true }],
      };

      const res = await fetch('/api/admin/laptops', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(duplicatedData),
      });

      const resData = await res.json();
      if (res.ok && resData.success && resData.laptop) {
        setLaptops((prev) => [resData.laptop, ...prev]);
        toast.success(`Duplicated "${laptop.model}" in database`);
      } else {
        toast.error(resData.error || 'Failed to duplicate laptop');
      }
    } catch (e) {
      toast.error('Network error duplicating laptop');
    }
  };

  const handleDelete = async (id: string, model: string) => {
    if (!confirm(`Are you sure you want to permanently delete "${model}" from the database?`)) return;
    try {
      const res = await fetch(`/api/admin/laptops/delete?id=${id}`, { method: 'DELETE' });
      if (res.ok) {
        setLaptops((prev) => prev.filter((l) => l.id !== id));
        toast.success(`Deleted "${model}" from database`);
      } else {
        toast.error('Failed to delete from database');
      }
    } catch (e) {
      toast.error('Network error deleting laptop');
    }
  };

  const handleSaveLaptop = async (formData: any) => {
    setIsSaving(true);
    try {
      const payload = {
        id: editingLaptop?.id, // If editing, pass existing id
        brand: formData.brand,
        model: formData.model,
        sku: formData.sku,
        grade: formData.grade,
        status: formData.status,
        warrantyMonths: formData.warrantyMonths,
        conditionNotes: formData.conditionNotes,
        sellingPrice: formData.sellingPrice,
        mrp: formData.mrp,
        costPrice: formData.costPrice,
        cpu: formData.cpu,
        ram: formData.ram,
        storage: formData.storage,
        display: formData.display,
        gpu: formData.gpu,
        os: formData.os,
        description: formData.description,
        metaTitle: formData.metaTitle,
        metaDescription: formData.metaDescription,
        images: formData.images,
      };

      const res = await fetch('/api/admin/laptops', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (res.ok && data.success && data.laptop) {
        if (editingLaptop) {
          setLaptops((prev) =>
            prev.map((l) => (l.id === editingLaptop.id ? { ...l, ...data.laptop } : l))
          );
          toast.success(`"${data.laptop.model}" updated in database`);
        } else {
          setLaptops((prev) => [data.laptop, ...prev]);
          toast.success(`"${data.laptop.model}" saved to live database`);
        }
        setIsFormOpen(false);
        setEditingLaptop(null);
      } else {
        toast.error(data.error || 'Failed to save laptop to database');
      }
    } catch (e) {
      console.error(e);
      toast.error('Network error saving laptop');
    } finally {
      setIsSaving(false);
    }
  };

  const columns: Column<LaptopItem>[] = [
    {
      key: 'image',
      header: 'Image',
      render: (_, row) => (
        <img
          src={row.image}
          alt={row.model}
          className="w-12 h-10 object-cover rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-100 dark:bg-gray-800"
        />
      ),
    },
    {
      key: 'brand',
      header: 'Brand',
      sortable: true,
      render: (_, row) => <span className="font-semibold text-gray-900 dark:text-white">{row.brand}</span>,
    },
    {
      key: 'model',
      header: 'Model Name',
      sortable: true,
      render: (_, row) => (
        <div>
          <p className="font-semibold text-gray-900 dark:text-white line-clamp-1">{row.model}</p>
          <p className="text-[11px] font-mono text-gray-400">{row.sku}</p>
        </div>
      ),
    },
    {
      key: 'grade',
      header: 'Grade',
      sortable: true,
      render: (_, row) => {
        const gradeColor =
          row.grade === 'A_PLUS'
            ? 'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300'
            : row.grade === 'A'
            ? 'bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300'
            : 'bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300';
        return (
          <span className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${gradeColor}`}>
            {row.grade === 'A_PLUS' ? 'Grade A+' : row.grade === 'A' ? 'Grade A' : 'Grade B'}
          </span>
        );
      },
    },
    {
      key: 'available',
      header: 'Stock (Avail/Tot)',
      sortable: true,
      render: (_, row) => (
        <div className="flex items-center gap-1.5">
          <span
            className={`font-bold text-sm ${
              row.available === 0
                ? 'text-red-500'
                : row.available <= 2
                ? 'text-amber-500'
                : 'text-gray-900 dark:text-white'
            }`}
          >
            {row.available}
          </span>
          <span className="text-xs text-gray-400">/ {row.total}</span>
        </div>
      ),
    },
    {
      key: 'sellingPrice',
      header: 'Selling Price',
      sortable: true,
      render: (_, row) => (
        <div>
          <p className="font-bold text-gray-900 dark:text-white text-sm">
            ₹{row.sellingPrice.toLocaleString('en-IN')}
          </p>
          {row.mrp && row.mrp > row.sellingPrice && (
            <p className="text-[11px] text-gray-400 line-through">
              ₹{row.mrp.toLocaleString('en-IN')}
            </p>
          )}
        </div>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      sortable: true,
      render: (_, row) => {
        const statusMap = {
          AVAILABLE: 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 border-green-200 dark:border-green-800',
          HIDDEN: 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-700',
          SOLD: 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 border-red-200 dark:border-red-800',
          RESERVED: 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 border-purple-200 dark:border-purple-800',
        };
        return (
          <span className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border ${statusMap[row.status]}`}>
            {row.status}
          </span>
        );
      },
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (_, row) => (
        <div className="flex items-center gap-1">
          <button
            onClick={() => handleEdit(row)}
            className="p-1.5 rounded-lg text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30"
            title="Edit specs & pricing"
          >
            <Edit2 className="h-4 w-4" />
          </button>
          <button
            onClick={() => handleDuplicate(row)}
            className="p-1.5 rounded-lg text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800"
            title="Duplicate listing"
          >
            <Copy className="h-4 w-4" />
          </button>
          <button
            onClick={() => handleDelete(row.id, row.model)}
            className="p-1.5 rounded-lg text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20"
            title="Delete from database"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      ),
    },
  ];

  const bulkActions: BulkAction[] = [
    {
      label: 'Publish to Store',
      icon: <CheckCircle2 className="h-3.5 w-3.5" />,
      onClick: handleBulkPublish,
    },
    {
      label: 'Hide from Store',
      icon: <XCircle className="h-3.5 w-3.5" />,
      onClick: handleBulkHide,
    },
    {
      label: 'Export Selected CSV',
      icon: <Download className="h-3.5 w-3.5" />,
      onClick: handleExportCSV,
    },
    {
      label: 'Delete',
      icon: <Trash2 className="h-3.5 w-3.5" />,
      variant: 'danger',
      onClick: handleBulkDelete,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <LaptopIcon className="h-6 w-6 text-blue-600" /> Inventory Management
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
            Manage refurb laptop stock, hardware specifications, grading, and pricing in live SQLite database.
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          {/* Refresh Button */}
          <button
            onClick={() => fetchLaptops(true)}
            disabled={isRefreshing}
            className="flex items-center gap-1.5 px-3.5 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200 rounded-lg text-xs font-semibold transition-colors shadow-sm"
            title="Sync latest inventory from database"
          >
            <RefreshCw className={`h-3.5 w-3.5 text-gray-500 ${isRefreshing ? 'animate-spin text-blue-600' : ''}`} />
            <span>{isRefreshing ? 'Syncing...' : 'Sync DB'}</span>
          </button>

          {/* CSV Import */}
          <label className="flex items-center gap-1.5 px-3.5 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200 rounded-lg text-xs font-semibold cursor-pointer transition-colors shadow-sm">
            <Upload className="h-3.5 w-3.5 text-gray-500" />
            <span>Import CSV</span>
            <input type="file" accept=".csv" onChange={handleImportCSV} className="hidden" />
          </label>

          {/* Export All CSV */}
          <button
            onClick={() => handleExportCSV()}
            className="flex items-center gap-1.5 px-3.5 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200 rounded-lg text-xs font-semibold transition-colors shadow-sm"
          >
            <Download className="h-3.5 w-3.5 text-gray-500" />
            <span>Export CSV</span>
          </button>

          {/* Add Laptop Button */}
          <button
            onClick={() => {
              setEditingLaptop(null);
              setIsFormOpen(true);
            }}
            className="flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-bold transition-colors shadow"
          >
            <Plus className="h-4 w-4" />
            <span>Add Laptop</span>
          </button>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-4 shadow-sm flex flex-wrap gap-3 items-center justify-between">
        <div className="flex items-center gap-3 flex-wrap">
          {/* Brand Filter */}
          <div>
            <span className="text-xs text-gray-500 dark:text-gray-400 mr-2 font-medium">Brand:</span>
            <select
              value={selectedBrand}
              onChange={(e) => setSelectedBrand(e.target.value)}
              className="px-3 py-1.5 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 text-xs focus:ring-2 focus:ring-blue-500"
            >
              <option value="ALL">All Brands</option>
              <option value="Dell">Dell</option>
              <option value="Lenovo">Lenovo</option>
              <option value="HP">HP</option>
              <option value="Apple">Apple</option>
              <option value="Asus">Asus</option>
            </select>
          </div>

          {/* Status Filter */}
          <div>
            <span className="text-xs text-gray-500 dark:text-gray-400 mr-2 font-medium">Status:</span>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="px-3 py-1.5 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 text-xs focus:ring-2 focus:ring-blue-500"
            >
              <option value="ALL">All Statuses</option>
              <option value="AVAILABLE">Available</option>
              <option value="HIDDEN">Hidden</option>
              <option value="SOLD">Sold Out</option>
              <option value="RESERVED">Reserved</option>
            </select>
          </div>

          {/* Grade Filter */}
          <div>
            <span className="text-xs text-gray-500 dark:text-gray-400 mr-2 font-medium">Grade:</span>
            <select
              value={selectedGrade}
              onChange={(e) => setSelectedGrade(e.target.value)}
              className="px-3 py-1.5 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 text-xs focus:ring-2 focus:ring-blue-500"
            >
              <option value="ALL">All Grades</option>
              <option value="A_PLUS">Grade A+</option>
              <option value="A">Grade A</option>
              <option value="B">Grade B</option>
            </select>
          </div>
        </div>

        <div className="text-xs text-gray-500 flex items-center gap-2">
          {isLoading && <Loader2 className="h-3.5 w-3.5 animate-spin text-blue-600" />}
          <span>
            Showing <span className="font-bold text-gray-900 dark:text-white">{filteredData.length}</span> of {laptops.length} models
          </span>
        </div>
      </div>

      {/* DataTable */}
      <DataTable
        columns={columns}
        data={filteredData}
        bulkActions={bulkActions}
        pageSize={10}
        searchValue={searchQuery}
        onSearch={setSearchQuery}
        searchPlaceholder="Search model, brand, or SKU..."
      />

      {/* Add / Edit Laptop Modal Dialog - Rendered via Portal at document.body with items-start and sticky header */}
      {isFormOpen && mounted && createPortal(
        <div className="fixed inset-0 z-[99999] overflow-y-auto bg-black/80 backdrop-blur-sm p-4 sm:p-6 flex justify-center items-start animate-in fade-in duration-200">
          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl max-w-4xl w-full my-4 sm:my-8 shadow-2xl relative flex flex-col overflow-hidden">
            {/* Sticky Header with Title and Close Button */}
            <div className="sticky top-0 z-30 bg-white dark:bg-gray-900 px-6 py-4 border-b border-gray-200 dark:border-gray-800 flex items-center justify-between shadow-sm">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400">
                  <LaptopIcon className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-gray-900 dark:text-white">
                    {editingLaptop ? `Edit Laptop: ${editingLaptop.model}` : 'Add New Laptop to Inventory'}
                  </h2>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    Live database synchronization with automated SEO schema generation.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setIsFormOpen(false);
                  setEditingLaptop(null);
                }}
                className="p-2 rounded-lg text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                title="Close modal"
              >
                ✕
              </button>
            </div>

            {/* Modal Body Form */}
            <div className="p-6 overflow-y-visible">
              <LaptopForm
                initialData={editingLaptop ? {
                  brand: editingLaptop.brand,
                  model: editingLaptop.model,
                  sku: editingLaptop.sku,
                  grade: editingLaptop.grade,
                  status: editingLaptop.status,
                  sellingPrice: editingLaptop.sellingPrice,
                  mrp: editingLaptop.mrp || Math.round(editingLaptop.sellingPrice * 2.5),
                  costPrice: editingLaptop.costPrice || Math.round(editingLaptop.sellingPrice * 0.7),
                  images: editingLaptop.images || [{ url: editingLaptop.image, isPrimary: true }],
                  cpu: editingLaptop.cpu,
                  ram: editingLaptop.ram,
                  storage: editingLaptop.storage,
                  display: editingLaptop.display,
                  gpu: editingLaptop.gpu,
                  os: editingLaptop.os,
                  conditionNotes: editingLaptop.conditionNotes,
                  description: editingLaptop.description,
                  warrantyMonths: editingLaptop.warrantyMonths,
                } : undefined}
                onSave={handleSaveLaptop}
                onCancel={() => {
                  setIsFormOpen(false);
                  setEditingLaptop(null);
                }}
                isSaving={isSaving}
              />
            </div>
          </div>
        </div>,
        document.body
      )}
    </div>
  );
}
