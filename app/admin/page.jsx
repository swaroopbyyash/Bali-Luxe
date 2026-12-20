'use client';

import { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import ListingImage from '@/components/ListingImage';
import {
  Building2,
  Key,
  Home,
  Feather,
  Sparkles,
  Search,
  SlidersHorizontal,
  Plus,
  ExternalLink,
  Save,
  Trash2,
  Upload,
  X,
  CheckCircle2,
  AlertCircle,
  Bed,
  Bath,
  Maximize2,
  Globe,
  Bell,
  Sliders,
  Settings,
  Layers,
  Calendar,
  Tag,
  BookOpen,
  PanelLeftClose,
  PanelLeftOpen,
  User,
  LogOut,
  Image as ImageIcon,
  Mail,
  Download,
  Copy,
  Check,
  RefreshCw,
  GripVertical,
  MapPin
} from 'lucide-react';
import { preOptimizeImageClient } from '@/lib/client-image-optimizer';
import BookingCalendar from '@/components/BookingCalendar';

function slugify(text) {
  return (text || '')
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^\w\-]+/g, '')
    .replace(/\-\-+/g, '-')
    .replace(/^-+/, '')
    .replace(/-+$/, '');
}

const PRESET_AMENITIES = [
  'Free WiFi',
  'Private Pool',
  'Air Conditioning',
  'Daily Housekeeping',
  'Power Backup',
  '24/7 Security',
  'Smart TV',
  'Private Parking',
  'Equipped Kitchen',
  'Ocean View',
  'Concierge Service',
  'Airport Transfer',
];

const DEFAULT_LOCATION_HIGHLIGHTS = [
  { title: 'Prime Coastal Access', subtitle: '5–10 minutes to beach clubs & surf breaks' },
  { title: 'Ngurah Rai Airport (DPS)', subtitle: '35–40 minutes via private chauffeur transfer' },
];

const EMPTY_LISTING = {
  title: '',
  slug: '',
  status: 'for-rent',
  price: '',
  location: 'Uluwatu, Bali',
  beds: '',
  baths: '',
  area: '',
  landArea: '',
  buildArea: '',
  isLand: false,
  tagline: '',
  description: '',
  propertyRef: '',
  classification: '',
  tenure: '',
  managementStandard: '',
  measurements: [],
  amenities: [],
  locationDescription: '',
  locationHighlights: [],
  isGuestFavorite: true,
  rating: '4.92',
  reviewCount: '131',
  reviewNote: '',
  cloudinaryHero: null,
  cloudinaryPhotos: [],
};

const EMPTY_BLOG = {
  title: '',
  slug: '',
  tag: 'Uluwatu Living',
  author: 'Bali Luxe Team',
  excerpt: '',
  body: '',
  coverImage: null,
  publishedAt: new Date().toISOString(),
};

export default function AdminDashboard() {
  // Navigation tab: 'listings' | 'blogs' | 'subscribers'
  const [activeTab, setActiveTab] = useState('listings');

  // Openable / Collapsible Left Sidebar Drawer (Axiom Reference)
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  // Listings state
  const [listings, setListings] = useState([]);
  const [loadingListings, setLoadingListings] = useState(true);

  // Blogs state
  const [blogs, setBlogs] = useState([]);
  const [loadingBlogs, setLoadingBlogs] = useState(true);

  // Guest List & Subscribers state
  const [enquiries, setEnquiries] = useState([]);
  const [loadingEnquiries, setLoadingEnquiries] = useState(true);
  const [enquiryFilter, setEnquiryFilter] = useState('all'); // 'all' | 'newsletter' | 'enquiry'
  const [copiedEmail, setCopiedEmail] = useState(null);

  // Universal state
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [statusMessage, setStatusMessage] = useState({ text: '', type: '' });
  const [searchQuery, setSearchQuery] = useState('');

  // Listings filter & drawer
  const [listingFilter, setListingFilter] = useState('all'); // 'all' | 'for-rent' | 'for-sale'
  const [isListingDrawerOpen, setIsListingDrawerOpen] = useState(false);
  const [selectedListingSlug, setSelectedListingSlug] = useState(null);
  const [listingFormData, setListingFormData] = useState(EMPTY_LISTING);
  const [draggedUnitSlug, setDraggedUnitSlug] = useState(null);
  const [dragOverUnitSlug, setDragOverUnitSlug] = useState(null);
  const [savingOrder, setSavingOrder] = useState(false);
  const [orderFeedback, setOrderFeedback] = useState('');
  const [draggedPhotoIdx, setDraggedPhotoIdx] = useState(null);
  const [dragOverPhotoIdx, setDragOverPhotoIdx] = useState(null);
  const [isGalleryFileDropActive, setIsGalleryFileDropActive] = useState(false);
  const [customAmenityInput, setCustomAmenityInput] = useState('');

  // Blogs filter & drawer
  const [blogTagFilter, setBlogTagFilter] = useState('all');
  const [isBlogDrawerOpen, setIsBlogDrawerOpen] = useState(false);
  const [selectedBlogSlug, setSelectedBlogSlug] = useState(null);
  const [blogFormData, setBlogFormData] = useState(EMPTY_BLOG);

  // Availability / Blocked Dates & Max Guests modal
  const [calendarUnit, setCalendarUnit] = useState(null);
  const [calendarBlockedDates, setCalendarBlockedDates] = useState([]);
  const [calendarMaxGuests, setCalendarMaxGuests] = useState(4);
  const [savingCalendar, setSavingCalendar] = useState(false);

  const openAvailabilityModal = async (unit) => {
    const defaultCap = Math.max(2, (Number(unit.beds) || 1) * 2);
    setCalendarUnit(unit);
    setCalendarBlockedDates([]);
    setCalendarMaxGuests(defaultCap);
    try {
      const res = await fetch(`/api/availability?slug=${encodeURIComponent(unit.slug)}`, { cache: 'no-store' });
      const data = await res.json();
      if (Array.isArray(data.blockedDates)) {
        setCalendarBlockedDates(data.blockedDates);
      }
      if (Number.isFinite(Number(data.maxGuests)) && Number(data.maxGuests) >= 1) {
        setCalendarMaxGuests(Number(data.maxGuests));
      }
    } catch {
      setCalendarBlockedDates([]);
    }
  };

  const handleToggleAdminDate = (iso) => {
    setCalendarBlockedDates((prev) =>
      prev.includes(iso) ? prev.filter((d) => d !== iso) : [...prev, iso].sort()
    );
  };

  const saveAvailabilityDates = async () => {
    if (!calendarUnit) return;
    setSavingCalendar(true);
    try {
      const res = await fetch('/api/availability', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          slug: calendarUnit.slug,
          blockedDates: calendarBlockedDates,
          maxGuests: calendarMaxGuests,
        }),
      });
      if (res.ok) {
        setStatusMessage({
          text: `Saved ${calendarBlockedDates.length} blocked date(s) & max ${calendarMaxGuests} guests for ${calendarUnit.title}`,
          type: 'success',
        });
        setCalendarUnit(null);
      } else {
        setStatusMessage({ text: 'Failed to save availability settings', type: 'error' });
      }
    } catch {
      setStatusMessage({ text: 'Failed to save availability settings', type: 'error' });
    } finally {
      setSavingCalendar(false);
    }
  };

  // Check URL query on mount (e.g. ?tab=blogs or ?tab=subscribers)
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('tab') === 'blogs') {
        setActiveTab('blogs');
      } else if (params.get('tab') === 'subscribers') {
        setActiveTab('subscribers');
      }
    }
  }, []);

  // Fetch listings from MongoDB
  const fetchListings = async () => {
    setLoadingListings(true);
    try {
      const res = await fetch('/api/listings');
      const data = await res.json();
      if (data.success) {
        setListings(data.listings);
      }
    } catch (err) {
      console.error(err);
      setStatusMessage({ text: 'Failed to load listings from MongoDB', type: 'error' });
    } finally {
      setLoadingListings(false);
    }
  };

  // Fetch blogs from MongoDB
  const fetchBlogs = async () => {
    setLoadingBlogs(true);
    try {
      const res = await fetch('/api/blogs');
      const data = await res.json();
      if (data.success) {
        setBlogs(data.blogs);
      }
    } catch (err) {
      console.error(err);
      setStatusMessage({ text: 'Failed to load blog posts from MongoDB', type: 'error' });
    } finally {
      setLoadingBlogs(false);
    }
  };

  // Fetch guest list & subscribers from MongoDB
  const fetchEnquiries = async () => {
    setLoadingEnquiries(true);
    try {
      const res = await fetch('/api/enquiries');
      const data = await res.json();
      if (data.success) {
        setEnquiries(data.enquiries || []);
      }
    } catch (err) {
      console.error(err);
      setStatusMessage({ text: 'Failed to load guest list from MongoDB', type: 'error' });
    } finally {
      setLoadingEnquiries(false);
    }
  };

  useEffect(() => {
    fetchListings();
    fetchBlogs();
    fetchEnquiries();
  }, []);

  const handleDeleteEnquiry = async (id, email) => {
    if (!confirm(`Are you sure you want to remove "${email || 'this subscriber'}" from the database?`)) return;
    try {
      const res = await fetch(`/api/enquiries?id=${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        setStatusMessage({ text: '✓ Subscriber removed from MongoDB Atlas', type: 'success' });
        await fetchEnquiries();
      } else {
        alert(`Delete failed: ${data.error}`);
      }
    } catch (err) {
      alert('Error connecting to delete endpoint');
    }
  };

  const handleExportCsv = () => {
    if (!enquiries.length) return;
    const headers = ['Email', 'Type', 'Source', 'Name', 'Phone', 'Message', 'Created At'];
    const rows = filteredEnquiries.map((e) => [
      `"${e.email || ''}"`,
      `"${e.kind || ''}"`,
      `"${e.source || ''}"`,
      `"${e.name || ''}"`,
      `"${e.phone || ''}"`,
      `"${(e.message || '').replace(/"/g, '""')}"`,
      `"${e.createdAt ? new Date(e.createdAt).toISOString() : ''}"`,
    ]);
    const csvContent =
      'data:text/csv;charset=utf-8,' +
      [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `bali_luxe_subscribers_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleCopyEmail = (email) => {
    if (!email) return;
    navigator.clipboard.writeText(email);
    setCopiedEmail(email);
    setTimeout(() => setCopiedEmail(null), 2000);
  };

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
    } finally {
      window.location.reload();
    }
  };

  // Filtered listings
  const filteredListings = useMemo(() => {
    return listings.filter((item) => {
      const matchesStatus = listingFilter === 'all' || item.status === listingFilter;
      const q = searchQuery.toLowerCase();
      const matchesSearch =
        !q ||
        item.title?.toLowerCase().includes(q) ||
        item.slug?.toLowerCase().includes(q) ||
        item.tagline?.toLowerCase().includes(q);
      return matchesStatus && matchesSearch;
    });
  }, [listings, listingFilter, searchQuery]);

  // Filtered blogs
  const allBlogTags = useMemo(() => {
    return Array.from(new Set(blogs.map((b) => b.tag).filter(Boolean)));
  }, [blogs]);

  const filteredBlogs = useMemo(() => {
    return blogs.filter((b) => {
      const matchesTag = blogTagFilter === 'all' || b.tag === blogTagFilter;
      const q = searchQuery.toLowerCase();
      const matchesSearch =
        !q ||
        b.title?.toLowerCase().includes(q) ||
        b.tag?.toLowerCase().includes(q) ||
        b.excerpt?.toLowerCase().includes(q);
      return matchesTag && matchesSearch;
    });
  }, [blogs, blogTagFilter, searchQuery]);

  // Filtered guest list & subscribers
  const filteredEnquiries = useMemo(() => {
    return enquiries.filter((item) => {
      const matchesFilter =
        enquiryFilter === 'all' ||
        (enquiryFilter === 'newsletter' && item.kind === 'newsletter') ||
        (enquiryFilter === 'enquiry' && item.kind !== 'newsletter');

      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        (item.email && item.email.toLowerCase().includes(q)) ||
        (item.source && item.source.toLowerCase().includes(q)) ||
        (item.name && item.name.toLowerCase().includes(q)) ||
        (item.message && item.message.toLowerCase().includes(q));

      return matchesFilter && matchesSearch;
    });
  }, [enquiries, enquiryFilter, searchQuery]);

  // Statistics calculation
  const listingStats = useMemo(() => {
    const total = listings.length;
    const rentCount = listings.filter((l) => l.status === 'for-rent').length;
    const saleCount = listings.filter((l) => l.status === 'for-sale').length;
    const totalPhotos = listings.reduce(
      (acc, curr) => acc + (curr.cloudinaryPhotos?.length || 0) + (curr.cloudinaryHero ? 1 : 0),
      0
    );
    return { total, rentCount, saleCount, totalPhotos };
  }, [listings]);

  // ── Listing Actions ──
  const handleEditListing = (item) => {
    setSelectedListingSlug(item.slug);
    setCustomAmenityInput('');
    setListingFormData({
      title: item.title || '',
      slug: item.slug || '',
      status: item.status || 'for-rent',
      price: item.price || '',
      location: item.location || 'Uluwatu, Bali',
      beds: item.beds ?? '',
      baths: item.baths ?? '',
      area: item.area || '',
      landArea: item.landArea || '',
      buildArea: item.buildArea || '',
      isLand: Boolean(item.isLand || item.category === 'land' || item.kind === 'land'),
      tagline: item.tagline || '',
      description: item.description || '',
      propertyRef: item.propertyRef || '',
      classification: item.classification || '',
      tenure: item.tenure || '',
      managementStandard: item.managementStandard || '',
      measurements: Array.isArray(item.measurements)
        ? item.measurements.map((m) => ({ label: m.label || '', value: m.value || '' }))
        : [],
      amenities: Array.isArray(item.amenities) ? [...item.amenities] : [],
      locationDescription: item.locationDescription || '',
      locationHighlights: Array.isArray(item.locationHighlights)
        ? item.locationHighlights.map((h) => ({ title: h.title || '', subtitle: h.subtitle || '' }))
        : [],
      isGuestFavorite: item.isGuestFavorite !== false,
      rating: item.rating ?? '4.92',
      reviewCount: item.reviewCount ?? '131',
      reviewNote: item.reviewNote || '',
      cloudinaryHero: item.cloudinaryHero || null,
      cloudinaryPhotos: item.cloudinaryPhotos || [],
    });
    setStatusMessage({ text: '', type: '' });
    setIsListingDrawerOpen(true);
  };

  const handleCreateNewListing = () => {
    const newSlug = `villa-${Date.now().toString().slice(-4)}`;
    setSelectedListingSlug('__new__');
    setCustomAmenityInput('');
    setListingFormData({
      ...EMPTY_LISTING,
      title: 'New Luxury Villa',
      slug: newSlug,
      status: 'for-rent',
      price: 'IDR 30M / month',
      location: 'Uluwatu, Bali',
      beds: 3,
      baths: 3,
      area: '250 m²',
      tagline: 'Private ocean view villa sanctuary in Uluwatu',
      amenities: ['Private Pool', 'Free WiFi', 'Air Conditioning', 'Daily Housekeeping', 'Power Backup', '24/7 Security'],
      locationHighlights: DEFAULT_LOCATION_HIGHLIGHTS.map((h) => ({ ...h })),
    });
    setStatusMessage({ text: '', type: '' });
    setIsListingDrawerOpen(true);
  };

  const toggleAmenity = (label) => {
    setListingFormData((prev) => {
      const current = Array.isArray(prev.amenities) ? prev.amenities : [];
      const exists = current.some((a) => a.toLowerCase() === label.toLowerCase());
      return {
        ...prev,
        amenities: exists
          ? current.filter((a) => a.toLowerCase() !== label.toLowerCase())
          : [...current, label],
      };
    });
  };

  const addCustomAmenity = () => {
    const trimmed = customAmenityInput.trim();
    if (!trimmed) return;
    setListingFormData((prev) => {
      const current = Array.isArray(prev.amenities) ? prev.amenities : [];
      if (current.some((a) => a.toLowerCase() === trimmed.toLowerCase())) {
        return prev;
      }
      return { ...prev, amenities: [...current, trimmed] };
    });
    setCustomAmenityInput('');
  };

  const removeAmenity = (index) => {
    setListingFormData((prev) => ({
      ...prev,
      amenities: (prev.amenities || []).filter((_, i) => i !== index),
    }));
  };

  const addMeasurementRow = () => {
    setListingFormData((prev) => ({
      ...prev,
      measurements: [...(prev.measurements || []), { label: '', value: '' }],
    }));
  };

  const updateMeasurementRow = (index, field, val) => {
    setListingFormData((prev) => ({
      ...prev,
      measurements: (prev.measurements || []).map((row, i) =>
        i === index ? { ...row, [field]: val } : row
      ),
    }));
  };

  const removeMeasurementRow = (index) => {
    setListingFormData((prev) => ({
      ...prev,
      measurements: (prev.measurements || []).filter((_, i) => i !== index),
    }));
  };

  const addLocationHighlight = () => {
    setListingFormData((prev) => ({
      ...prev,
      locationHighlights: [...(prev.locationHighlights || []), { title: '', subtitle: '' }],
    }));
  };

  const updateLocationHighlight = (index, field, val) => {
    setListingFormData((prev) => ({
      ...prev,
      locationHighlights: (prev.locationHighlights || []).map((card, i) =>
        i === index ? { ...card, [field]: val } : card
      ),
    }));
  };

  const removeLocationHighlight = (index) => {
    setListingFormData((prev) => ({
      ...prev,
      locationHighlights: (prev.locationHighlights || []).filter((_, i) => i !== index),
    }));
  };

  const handleSaveListing = async (e) => {
    e.preventDefault();
    setSaving(true);
    setStatusMessage({ text: 'Saving listing to MongoDB Atlas...', type: 'info' });

    try {
      const isNew = selectedListingSlug === '__new__';
      const endpoint = isNew ? '/api/listings' : `/api/listings/${listingFormData.slug}`;
      const method = isNew ? 'POST' : 'PUT';

      const payload = {
        ...listingFormData,
        amenities: (listingFormData.amenities || []).map((a) => String(a).trim()).filter(Boolean),
        measurements: (listingFormData.measurements || [])
          .map((m) => ({ label: m.label?.trim() || '', value: m.value?.trim() || '' }))
          .filter((m) => m.label && m.value),
        locationHighlights: (listingFormData.locationHighlights || [])
          .map((h) => ({ title: h.title?.trim() || '', subtitle: h.subtitle?.trim() || '' }))
          .filter((h) => h.title || h.subtitle),
      };

      const res = await fetch(endpoint, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (data.success) {
        setStatusMessage({ text: '✓ Successfully saved listing to MongoDB Atlas!', type: 'success' });
        await fetchListings();
        setSelectedListingSlug(listingFormData.slug);
      } else {
        setStatusMessage({ text: `Save error: ${data.error}`, type: 'error' });
      }
    } catch (err) {
      setStatusMessage({ text: 'Connection error while saving listing', type: 'error' });
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteListing = async (slug) => {
    if (!confirm(`Are you sure you want to permanently delete "${slug}"?`)) return;

    try {
      const res = await fetch(`/api/listings/${slug}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        setIsListingDrawerOpen(false);
        setSelectedListingSlug(null);
        await fetchListings();
      } else {
        alert(`Delete failed: ${data.error}`);
      }
    } catch (err) {
      alert('Error connecting to delete endpoint');
    }
  };

  const uploadListingFiles = async (fileList, type = 'gallery') => {
    const selectedFiles = Array.from(fileList || []).filter(
      (f) => f && (!f.type || f.type.startsWith('image/'))
    );
    if (selectedFiles.length === 0) return;

    const files = type === 'hero' ? [selectedFiles[0]] : selectedFiles;
    const total = files.length;

    setUploading(true);
    setStatusMessage({
      text:
        total > 1
          ? `Optimizing & uploading ${total} photos (WebP conversion)...`
          : 'Optimizing image (WebP conversion & compression)...',
      type: 'info',
    });

    let uploadedCount = 0;
    let totalBytes = 0;
    let lastError = '';

    try {
      for (let i = 0; i < total; i += 1) {
        const rawFile = files[i];
        setStatusMessage({
          text:
            total > 1
              ? `Optimizing photo ${i + 1} of ${total} (${rawFile.name})...`
              : 'Optimizing image (WebP conversion & compression)...',
          type: 'info',
        });

        try {
          const { file: optimizedFile, originalSize, optimizedSize, reductionPercent } =
            await preOptimizeImageClient(rawFile);

          const savedKb = Math.max(0, Math.round((originalSize - optimizedSize) / 1024));
          setStatusMessage({
            text:
              total > 1
                ? `Uploading ${i + 1} of ${total} to Cloudinary (${reductionPercent > 0 ? `${reductionPercent}% smaller` : 'WebP'})...`
                : `Space-optimized ${reductionPercent > 0 ? `(${reductionPercent}% / ${savedKb} KB saved)` : ''}. Uploading WebP to Cloudinary...`,
            type: 'info',
          });

          const uploadData = new FormData();
          uploadData.append('file', optimizedFile);
          uploadData.append('slug', listingFormData.slug || 'general');
          uploadData.append('tag', type);

          const res = await fetch('/api/upload', { method: 'POST', body: uploadData });
          const data = await res.json();
          if (data.success) {
            uploadedCount += 1;
            totalBytes += data.image?.bytes || 0;
            if (type === 'hero') {
              setListingFormData((prev) => ({ ...prev, cloudinaryHero: data.image }));
            } else {
              setListingFormData((prev) => ({
                ...prev,
                cloudinaryPhotos: [...(prev.cloudinaryPhotos || []), data.image],
              }));
            }
          } else {
            lastError = data.error || 'Upload failed';
          }
        } catch (fileErr) {
          console.error(fileErr);
          lastError = fileErr?.message || 'Error optimizing or uploading image';
        }
      }

      if (uploadedCount === total) {
        const totalKb = Math.round(totalBytes / 1024);
        setStatusMessage({
          text:
            total > 1
              ? `✓ Uploaded ${uploadedCount} WebP photos (${totalKb} KB total) to Cloudinary!`
              : `✓ WebP optimized (${totalKb} KB) & saved to Cloudinary!`,
          type: 'success',
        });
      } else if (uploadedCount > 0) {
        setStatusMessage({
          text: `Uploaded ${uploadedCount} of ${total} photos (${lastError}).`,
          type: 'error',
        });
      } else {
        setStatusMessage({
          text: `Upload failed: ${lastError || 'Could not upload to Cloudinary'}`,
          type: 'error',
        });
      }
    } finally {
      setUploading(false);
    }
  };

  const handleListingImageUpload = async (e, type = 'gallery') => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    try {
      await uploadListingFiles(files, type);
    } finally {
      e.target.value = '';
    }
  };

  const reorderListingGalleryPhotos = (fromIdx, toIdx) => {
    if (fromIdx === null || toIdx === null || fromIdx === toIdx) return;
    setListingFormData((prev) => {
      const photos = [...(prev.cloudinaryPhotos || [])];
      if (fromIdx < 0 || fromIdx >= photos.length || toIdx < 0 || toIdx >= photos.length) {
        return prev;
      }
      const [moved] = photos.splice(fromIdx, 1);
      photos.splice(toIdx, 0, moved);
      return { ...prev, cloudinaryPhotos: photos };
    });
  };

  const handleReorderListings = async (fromSlug, toSlug) => {
    if (!fromSlug || !toSlug || fromSlug === toSlug || savingOrder) return;
    const fromIdx = listings.findIndex((item) => item.slug === fromSlug);
    const toIdx = listings.findIndex((item) => item.slug === toSlug);
    if (fromIdx === -1 || toIdx === -1) return;

    const previousListings = listings;
    const reordered = [...listings];
    const [moved] = reordered.splice(fromIdx, 1);
    reordered.splice(toIdx, 0, moved);
    const nextListings = reordered.map((item, idx) => ({ ...item, sortOrder: idx }));

    setListings(nextListings);
    setSavingOrder(true);
    setOrderFeedback('Saving order…');

    try {
      const res = await fetch('/api/listings', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ order: nextListings.map((item) => item.slug) }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to save order');
      }
      setOrderFeedback('✓ Order saved');
      setTimeout(() => {
        setOrderFeedback((prev) => (prev === '✓ Order saved' ? '' : prev));
      }, 2500);
    } catch (err) {
      console.error('Failed to persist listing order:', err);
      setListings(previousListings);
      setOrderFeedback(`Order save failed: ${err.message}`);
    } finally {
      setSavingOrder(false);
    }
  };

  const removeListingGalleryPhoto = (index) => {
    setListingFormData((prev) => ({
      ...prev,
      cloudinaryPhotos: prev.cloudinaryPhotos.filter((_, i) => i !== index),
    }));
  };

  // ── Blog Actions ──
  const handleEditBlog = (item) => {
    setSelectedBlogSlug(item.slug);
    setBlogFormData({
      title: item.title || '',
      slug: item.slug || '',
      tag: item.tag || 'Uluwatu Living',
      author: item.author || 'Bali Luxe Team',
      excerpt: item.excerpt || '',
      body: item.body || '',
      coverImage: item.coverImage || null,
      publishedAt: item.publishedAt || new Date().toISOString(),
    });
    setStatusMessage({ text: '', type: '' });
    setIsBlogDrawerOpen(true);
  };

  const handleCreateNewBlog = () => {
    setSelectedBlogSlug('__new__');
    setBlogFormData({
      ...EMPTY_BLOG,
      slug: `post-${Date.now().toString().slice(-4)}`,
      publishedAt: new Date().toISOString(),
    });
    setStatusMessage({ text: '', type: '' });
    setIsBlogDrawerOpen(true);
  };

  const handleBlogTitleChange = (newTitle) => {
    setBlogFormData((prev) => {
      const updated = { ...prev, title: newTitle };
      if (selectedBlogSlug === '__new__') {
        updated.slug = slugify(newTitle) || `post-${Date.now().toString().slice(-4)}`;
      }
      return updated;
    });
  };

  const handleSaveBlog = async (e) => {
    e.preventDefault();
    setSaving(true);
    setStatusMessage({ text: 'Publishing story to MongoDB Atlas...', type: 'info' });

    try {
      const isNew = selectedBlogSlug === '__new__';
      const endpoint = isNew ? '/api/blogs' : `/api/blogs/${blogFormData.slug}`;
      const method = isNew ? 'POST' : 'PUT';

      const res = await fetch(endpoint, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(blogFormData),
      });

      const data = await res.json();
      if (data.success) {
        setStatusMessage({ text: '✓ Story published to MongoDB Atlas & Journal!', type: 'success' });
        await fetchBlogs();
        setSelectedBlogSlug(blogFormData.slug);
      } else {
        setStatusMessage({ text: `Publish error: ${data.error}`, type: 'error' });
      }
    } catch (err) {
      setStatusMessage({ text: 'Connection error while saving story', type: 'error' });
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteBlog = async (slug) => {
    if (!confirm(`Are you sure you want to permanently delete "${slug}"?`)) return;

    try {
      const res = await fetch(`/api/blogs/${slug}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        setIsBlogDrawerOpen(false);
        setSelectedBlogSlug(null);
        await fetchBlogs();
      } else {
        alert(`Delete failed: ${data.error}`);
      }
    } catch (err) {
      alert('Error connecting to delete endpoint');
    }
  };

  const handleBlogCoverUpload = async (e) => {
    const rawFile = e.target.files?.[0];
    if (!rawFile) return;

    setUploading(true);
    setStatusMessage({ text: 'Optimizing cover photo (WebP conversion & compression)...', type: 'info' });

    try {
      // 1. Client-side space optimization and WebP conversion
      const { file: optimizedFile, originalSize, optimizedSize, reductionPercent } = await preOptimizeImageClient(rawFile);
      
      const savedKb = Math.max(0, Math.round((originalSize - optimizedSize) / 1024));
      setStatusMessage({ 
        text: `Space-optimized ${reductionPercent > 0 ? `(${reductionPercent}% / ${savedKb} KB saved)` : ''}. Uploading WebP to Cloudinary...`, 
        type: 'info' 
      });

      // 2. Transmit pre-optimized WebP
      const uploadData = new FormData();
      uploadData.append('file', optimizedFile);
      uploadData.append('slug', blogFormData.slug || 'journal');
      uploadData.append('tag', 'blog');

      const res = await fetch('/api/upload', { method: 'POST', body: uploadData });
      const data = await res.json();
      if (data.success) {
        setBlogFormData((prev) => ({ ...prev, coverImage: data.image }));
        setStatusMessage({
          text: `✓ WebP optimized (${data.image.format.toUpperCase()} ${Math.round(data.image.bytes / 1024)} KB) & saved to Cloudinary!`,
          type: 'success'
        });
      } else {
        setStatusMessage({ text: `Upload failed: ${data.error}`, type: 'error' });
      }
    } catch (err) {
      console.error(err);
      setStatusMessage({ text: 'Error optimizing or uploading cover photo', type: 'error' });
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  return (
    <div className="admin-shell" data-lenis-prevent>
      {isSidebarOpen && (
        <div
          className="admin-sidebar-backdrop"
          onClick={() => setIsSidebarOpen(false)}
          aria-hidden="true"
        />
      )}
      {/* ── Openable / Collapsible Charcoal Sidebar Drawer (Axiom Reference) ── */}
      <aside className={`admin-sidebar ${isSidebarOpen ? 'expanded' : 'collapsed'}`}>
        {/* Brand & Drawer Toggle */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: isSidebarOpen ? 'space-between' : 'center', width: '100%', gap: '8px' }}>
          {isSidebarOpen && (
            <Link href="/" title="Bali Luxe Home" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none', marginLeft: '10px' }}>
              <img
                src="/images/logo-light.png"
                alt="Bali Luxe Management"
                style={{ height: '42px', width: 'auto', maxWidth: '148px', objectFit: 'contain', display: 'block' }}
              />
            </Link>
          )}

          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="admin-sidebar-toggle"
            title={isSidebarOpen ? 'Collapse side drawer' : 'Open side drawer'}
          >
            {isSidebarOpen ? <PanelLeftClose size={16} /> : <PanelLeftOpen size={16} />}
          </button>
        </div>

        <div className="admin-sidebar-divider" aria-hidden="true" />

        {/* Sidebar Search Input (when expanded) */}
        {isSidebarOpen && (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              background: 'var(--admin-sidebar-surface-1)',
              border: '1px solid var(--admin-sidebar-border)',
              borderRadius: '8px',
              padding: '6px 12px',
              width: '100%',
              margin: '2px 0',
            }}
          >
            <Search size={14} color="#9ca3af" />
            <input
              type="text"
              placeholder="Search... ⌘K"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                background: 'transparent',
                border: 'none',
                outline: 'none',
                color: '#ffffff',
                fontSize: '13px',
                width: '100%',
              }}
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#9ca3af', padding: 0 }}
              >
                <X size={12} />
              </button>
            )}
          </div>
        )}

        {/* Section 1: MAIN MENU */}
        <div className="admin-nav-group">
          {isSidebarOpen && <span className="admin-sidebar-section-label">MAIN MENU</span>}
          <button
            onClick={() => {
              setActiveTab('listings');
              setSearchQuery('');
            }}
            className={`admin-nav-item ${activeTab === 'listings' ? 'active' : ''}`}
            title="Properties & Units"
          >
            <Building2 size={18} />
            {isSidebarOpen && <span>Properties &amp; Units</span>}
          </button>

          <button
            onClick={() => {
              setActiveTab('blogs');
              setSearchQuery('');
            }}
            className={`admin-nav-item ${activeTab === 'blogs' ? 'active' : ''}`}
            title="Journal & Stories"
          >
            <Feather size={18} />
            {isSidebarOpen && <span>Journal &amp; Stories</span>}
          </button>

          <button
            onClick={() => {
              setActiveTab('subscribers');
              setSearchQuery('');
            }}
            className={`admin-nav-item ${activeTab === 'subscribers' ? 'active' : ''}`}
            title="Guest List & Leads"
          >
            <Mail size={18} />
            {isSidebarOpen && <span>Guest List &amp; Leads ({enquiries.length})</span>}
          </button>
        </div>

        <div className="admin-sidebar-divider" style={{ margin: '4px 0' }} aria-hidden="true" />

        {/* Section 2: PORTFOLIO FILTERS */}
        <div className="admin-nav-group" style={{ marginTop: '4px' }}>
          {isSidebarOpen && <span className="admin-sidebar-section-label">QUICK FILTERS</span>}
          <button
            onClick={() => {
              setActiveTab('listings');
              setListingFilter('all');
            }}
            className={`admin-subnav-item ${activeTab === 'listings' && listingFilter === 'all' ? 'active' : ''}`}
            title="All Units"
          >
            <Layers size={17} />
            {isSidebarOpen && <span>All Portfolio ({listings.length})</span>}
          </button>

          <button
            onClick={() => {
              setActiveTab('listings');
              setListingFilter('for-rent');
            }}
            className={`admin-subnav-item ${activeTab === 'listings' && listingFilter === 'for-rent' ? 'active' : ''}`}
            title="Rentals"
          >
            <Key size={17} />
            {isSidebarOpen && <span>Rentals ({listingStats.rentCount})</span>}
          </button>

          <button
            onClick={() => {
              setActiveTab('listings');
              setListingFilter('for-sale');
            }}
            className={`admin-subnav-item ${activeTab === 'listings' && listingFilter === 'for-sale' ? 'active' : ''}`}
            title="For Sale"
          >
            <Home size={17} />
            {isSidebarOpen && <span>For Sale ({listingStats.saleCount})</span>}
          </button>

          <button
            onClick={() => {
              setActiveTab('subscribers');
              setEnquiryFilter('newsletter');
              setSearchQuery('');
            }}
            className={`admin-subnav-item ${activeTab === 'subscribers' && enquiryFilter === 'newsletter' ? 'active' : ''}`}
            title="Subscribers"
          >
            <Sparkles size={17} />
            {isSidebarOpen && <span>Subscribers ({enquiries.filter((e) => e.kind === 'newsletter').length})</span>}
          </button>
        </div>

        {/* Section 3: PORTAL ACCESS & USER CARD */}
        <div style={{ marginTop: 'auto' }} className="admin-nav-group">
          {isSidebarOpen && <span className="admin-sidebar-section-label">PORTAL</span>}
          <a href="/" target="_blank" rel="noreferrer" className="admin-nav-item" title="View Public Website">
            <Globe size={18} />
            {isSidebarOpen && <span>Live Website ↗</span>}
          </a>

          {/* User Profile Card & Sign Out */}
          {isSidebarOpen ? (
            <div
              style={{
                marginTop: '10px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '8px',
                background: '#1a1d25',
                border: '1px solid #282d39',
                borderRadius: '12px',
                padding: '10px 12px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', overflow: 'hidden' }}>
                <div
                  style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    background: '#252934',
                    border: '1px solid #363d4e',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#f7f5ee',
                    fontWeight: 700,
                    fontSize: '13px',
                    flexShrink: 0,
                  }}
                >
                  <User size={15} />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
                  <span style={{ color: '#ffffff', fontSize: '12px', fontWeight: 700, whiteSpace: 'nowrap' }}>
                    Admin Staff
                  </span>
                  <span style={{ color: '#7c8496', fontSize: '11px', whiteSpace: 'nowrap' }}>
                    admin@baliluxe.com
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleLogout}
                title="Sign Out"
                style={{
                  background: 'transparent',
                  border: '1px solid #2c3240',
                  borderRadius: '8px',
                  width: '30px',
                  height: '30px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#8c93a0',
                  cursor: 'pointer',
                  flexShrink: 0,
                  transition: 'all 0.15s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = '#282d3a';
                  e.currentTarget.style.color = '#ffffff';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'transparent';
                  e.currentTarget.style.color = '#8c93a0';
                }}
              >
                <LogOut size={13} />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={handleLogout}
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                background: '#1c2029',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#f7f5ee',
                border: '1px solid #282d39',
                cursor: 'pointer',
                margin: '10px auto 0',
              }}
              title="Sign Out (Admin Staff)"
            >
              <LogOut size={15} />
            </button>
          )}
        </div>
      </aside>

      {/* ── Main Dashboard Canvas ── */}
      <div className="admin-canvas">
        {/* Top Header */}
        <header className="admin-topbar">
          <div className="admin-topbar-title">
            <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 'var(--space-3)' }}>
              {!isSidebarOpen && (
                <button
                  onClick={() => setIsSidebarOpen(true)}
                  className="admin-action-pill"
                  title="Open Side Drawer"
                  aria-label="Open Side Drawer"
                >
                  <PanelLeftOpen size={16} />
                </button>
              )}
              <h1>Management Portal</h1>
              {/* Tab Switcher */}
              <div className="admin-tabs-bar" role="tablist" aria-label="Portal sections">
                <button
                  role="tab"
                  aria-selected={activeTab === 'listings'}
                  onClick={() => {
                    setActiveTab('listings');
                    setSearchQuery('');
                  }}
                  className={`admin-tab-btn ${activeTab === 'listings' ? 'active' : ''}`}
                >
                  <Building2 size={15} />
                  Properties ({listings.length})
                </button>
                <button
                  role="tab"
                  aria-selected={activeTab === 'blogs'}
                  onClick={() => {
                    setActiveTab('blogs');
                    setSearchQuery('');
                  }}
                  className={`admin-tab-btn ${activeTab === 'blogs' ? 'active' : ''}`}
                >
                  <Feather size={15} />
                  Journal &amp; Stories ({blogs.length})
                </button>
                <button
                  role="tab"
                  aria-selected={activeTab === 'subscribers'}
                  onClick={() => {
                    setActiveTab('subscribers');
                    setSearchQuery('');
                  }}
                  className={`admin-tab-btn ${activeTab === 'subscribers' ? 'active' : ''}`}
                >
                  <Mail size={15} />
                  Guest List &amp; Subscribers ({enquiries.length})
                </button>
              </div>
            </div>
          </div>

          <div className="admin-topbar-actions">
            <div className="admin-search-box">
              <Search size={15} color="#8c93a0" />
              <input
                type="text"
                placeholder={
                  activeTab === 'listings'
                    ? 'Search any unit...'
                    : activeTab === 'blogs'
                    ? 'Search journal stories...'
                    : 'Search by email, name or source...'
                }
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#8c93a0' }}
                >
                  <X size={13} />
                </button>
              )}
            </div>

            {activeTab === 'listings' ? (
              <button onClick={handleCreateNewListing} className="admin-add-btn">
                <Plus size={16} />
                Add Unit
              </button>
            ) : activeTab === 'blogs' ? (
              <button onClick={handleCreateNewBlog} className="admin-add-btn">
                <Plus size={16} />
                New Story
              </button>
            ) : (
              <button onClick={handleExportCsv} className="admin-add-btn">
                <Download size={15} />
                Export CSV
              </button>
            )}

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '6px 14px',
                background: '#ffffff',
                border: '1px solid #e8e2d5',
                borderRadius: '999px',
                fontSize: '12px',
                fontWeight: 700,
                color: '#121316',
              }}
            >
              <span
                style={{
                  width: '7px',
                  height: '7px',
                  borderRadius: '50%',
                  background: '#16a34a',
                  boxShadow: '0 0 6px rgba(22, 163, 74, 0.4)',
                }}
              />
              Atlas Sync
            </div>

            <button
              type="button"
              onClick={handleLogout}
              className="admin-action-pill"
              title="Sign out of Management Portal"
            >
              <LogOut size={14} />
              <span>Sign Out</span>
            </button>
          </div>
        </header>

        {/* ════════════════════════════════════════════════════════════════════
            TAB 1: LISTINGS / PROPERTIES VIEW (3-Tone Minimal Styling)
            ════════════════════════════════════════════════════════════════════ */}
        {activeTab === 'listings' && (
          <>
            {/* Quick Stats Row */}
            <section className="admin-stats-grid">
              <div className="admin-stat-card">
                <div className="admin-stat-header">
                  <span className="admin-stat-label">
                    <Building2 size={16} /> Total Portfolio
                  </span>
                  <span className="admin-stat-tag">Atlas</span>
                </div>
                <div className="admin-stat-value">{listingStats.total} Units</div>
              </div>

              <div className="admin-stat-card">
                <div className="admin-stat-header">
                  <span className="admin-stat-label">
                    <Key size={16} /> Rentals
                  </span>
                  <span className="admin-stat-tag">Monthly</span>
                </div>
                <div className="admin-stat-value">{listingStats.rentCount} Villas</div>
              </div>

              <div className="admin-stat-card">
                <div className="admin-stat-header">
                  <span className="admin-stat-label">
                    <Home size={16} /> For Sale &amp; Land
                  </span>
                  <span className="admin-stat-tag">Prime</span>
                </div>
                <div className="admin-stat-value">{listingStats.saleCount} Estates</div>
              </div>

              <div className="admin-stat-card">
                <div className="admin-stat-header">
                  <span className="admin-stat-label">
                    <Sparkles size={16} /> Cloudinary CDN
                  </span>
                  <span className="admin-stat-tag">f_auto</span>
                </div>
                <div className="admin-stat-value">{listingStats.totalPhotos}+ Media</div>
              </div>
            </section>

            {/* Units Section */}
            <section style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div className="admin-units-header">
                <div className="admin-units-title">
                  <h2>Active Units</h2>
                  <span>
                    Showing <strong>{filteredListings.length}</strong> active units
                    {orderFeedback ? (
                      <>
                        {' · '}
                        <strong style={{ color: orderFeedback.startsWith('Order save failed') ? '#9e3b2e' : '#121418' }}>
                          {orderFeedback}
                        </strong>
                      </>
                    ) : searchQuery.trim() ? (
                      ' · Clear search to drag & reorder'
                    ) : filteredListings.length > 1 ? (
                      ' · Drag cards to reorder'
                    ) : null}
                  </span>
                </div>

                <div style={{ display: 'flex', gap: '8px' }}>
                  <button
                    onClick={() => setListingFilter('all')}
                    className={`admin-filter-pill ${listingFilter === 'all' ? 'active' : ''}`}
                  >
                    All ({listings.length})
                  </button>
                  <button
                    onClick={() => setListingFilter('for-rent')}
                    className={`admin-filter-pill ${listingFilter === 'for-rent' ? 'active' : ''}`}
                  >
                    For Rent ({listingStats.rentCount})
                  </button>
                  <button
                    onClick={() => setListingFilter('for-sale')}
                    className={`admin-filter-pill ${listingFilter === 'for-sale' ? 'active' : ''}`}
                  >
                    For Sale ({listingStats.saleCount})
                  </button>
                </div>
              </div>

              <div className="admin-cards-grid">
                {filteredListings.map((unit, unitIndex) => {
                  const heroSrc = unit.cloudinaryHero?.publicId || unit.hero || 'cld-sample-5';
                  const isRent = unit.status === 'for-rent';
                  const liveUrl = isRent ? `/our-villas/${unit.slug}` : `/villas-for-sale/${unit.slug}`;
                  const canReorderUnits = !searchQuery.trim() && !savingOrder && filteredListings.length > 1;
                  const isDraggingUnit = draggedUnitSlug === unit.slug;
                  const isDragOverUnit = dragOverUnitSlug === unit.slug && draggedUnitSlug !== unit.slug;

                  return (
                    <article
                      key={unit.slug}
                      draggable={canReorderUnits}
                      onDragStart={(e) => {
                        if (!canReorderUnits) return;
                        setDraggedUnitSlug(unit.slug);
                        e.dataTransfer.effectAllowed = 'move';
                        e.dataTransfer.setData('text/plain', unit.slug);
                      }}
                      onDragOver={(e) => {
                        if (!canReorderUnits || !draggedUnitSlug || draggedUnitSlug === unit.slug) return;
                        e.preventDefault();
                        e.dataTransfer.dropEffect = 'move';
                        if (dragOverUnitSlug !== unit.slug) setDragOverUnitSlug(unit.slug);
                      }}
                      onDragLeave={() => {
                        if (dragOverUnitSlug === unit.slug) setDragOverUnitSlug(null);
                      }}
                      onDrop={(e) => {
                        if (!canReorderUnits) return;
                        e.preventDefault();
                        const sourceSlug = draggedUnitSlug || e.dataTransfer.getData('text/plain');
                        setDraggedUnitSlug(null);
                        setDragOverUnitSlug(null);
                        handleReorderListings(sourceSlug, unit.slug);
                      }}
                      onDragEnd={() => {
                        setDraggedUnitSlug(null);
                        setDragOverUnitSlug(null);
                      }}
                      className={`admin-unit-card ${selectedListingSlug === unit.slug && isListingDrawerOpen ? 'selected' : ''} ${isDraggingUnit ? 'is-dragging' : ''} ${isDragOverUnit ? 'is-drag-over' : ''}`}
                    >
                      <div className="admin-unit-thumb">
                        {canReorderUnits && (
                          <span
                            className="admin-drag-handle"
                            title="Drag card to change display order"
                            aria-label={`Drag to reorder, position ${unitIndex + 1}`}
                          >
                            <GripVertical size={13} />
                            <span>#{unitIndex + 1}</span>
                          </span>
                        )}
                        <span className="admin-unit-badge">
                          <span
                            style={{
                              width: '6px',
                              height: '6px',
                              borderRadius: '50%',
                              background: '#121418',
                            }}
                          />
                          {isRent ? 'For Rent' : 'For Sale'}
                        </span>

                        <ListingImage
                          src={heroSrc}
                          alt={unit.title}
                          width={600}
                          height={400}
                          crop={{ type: 'auto', source: true }}
                        />
                      </div>

                      <div className="admin-unit-content">
                        <div className="admin-unit-title-row">
                          <h3 className="admin-unit-title">{unit.title}</h3>
                        </div>

                        <div className="admin-unit-loc">
                          {unit.location
                            ? `${unit.location}${unit.tagline ? ` • ${unit.tagline}` : ''}`
                            : unit.tagline || 'Uluwatu, Bali • Private Sanctuary'}
                        </div>

                        <div className="admin-unit-specs">
                          {unit.area && (
                            <span>
                              <Maximize2 size={13} color="#717786" /> {unit.area}
                            </span>
                          )}
                          {unit.beds !== null && unit.beds !== undefined && (
                            <span>
                              <Bed size={13} color="#717786" /> {unit.beds} {unit.beds === 1 ? 'Bed' : 'Beds'}
                            </span>
                          )}
                          {unit.baths !== null && unit.baths !== undefined && (
                            <span>
                              <Bath size={13} color="#717786" /> {unit.baths} {unit.baths === 1 ? 'Bath' : 'Baths'}
                            </span>
                          )}
                        </div>

                        <div className="admin-unit-footer">
                          <div className="admin-unit-price">{unit.price}</div>

                          <div className="admin-unit-actions">
                            <button onClick={() => handleEditListing(unit)} className="admin-action-pill">
                              Edit Unit
                            </button>
                            <button
                              type="button"
                              onClick={() => openAvailabilityModal(unit)}
                              className="admin-action-pill"
                              title="Manage Blocked / Booked Dates"
                            >
                              <Calendar size={13} /> Dates
                            </button>
                            <a href={liveUrl} target="_blank" rel="noreferrer" className="admin-action-pill" title="View on Live Site">
                              <ExternalLink size={13} />
                            </a>
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
                {filteredListings.length === 0 && (
                  <div className="admin-empty-state" style={{ gridColumn: '1 / -1' }}>
                    <p>
                      {loadingListings
                        ? 'Loading properties from database…'
                        : 'No properties match your current search or filter.'}
                    </p>
                    {!loadingListings && (
                      <div style={{ display: 'flex', gap: 'var(--space-3)', flexWrap: 'wrap', justifyContent: 'center' }}>
                        {(searchQuery || listingFilter !== 'all') && (
                          <button
                            type="button"
                            onClick={() => { setSearchQuery(''); setListingFilter('all'); }}
                            className="admin-action-pill"
                          >
                            Reset Filters
                          </button>
                        )}
                        <button type="button" onClick={handleCreateNewListing} className="admin-add-btn">
                          <Plus size={16} /> Add First Unit
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </section>
          </>
        )}

        {/* ════════════════════════════════════════════════════════════════════
            TAB 2: JOURNAL & BLOGS VIEW (3-Tone Minimal Styling)
            ════════════════════════════════════════════════════════════════════ */}
        {activeTab === 'blogs' && (
          <>
            {/* Blog Stats Row — Minimal 3-Color Tone */}
            <section className="admin-stats-grid">
              <div className="admin-stat-card">
                <div className="admin-stat-header">
                  <span className="admin-stat-label">
                    <Feather size={16} /> Published Stories
                  </span>
                  <span className="admin-stat-tag">Journal</span>
                </div>
                <div className="admin-stat-value">{blogs.length} Stories</div>
              </div>

              <div className="admin-stat-card">
                <div className="admin-stat-header">
                  <span className="admin-stat-label">
                    <Tag size={16} /> Categories
                  </span>
                  <span className="admin-stat-tag">Topics</span>
                </div>
                <div className="admin-stat-value">{allBlogTags.length} Tags</div>
              </div>

              <div className="admin-stat-card">
                <div className="admin-stat-header">
                  <span className="admin-stat-label">
                    <Sparkles size={16} /> Cover Photography
                  </span>
                  <span className="admin-stat-tag">Cloudinary</span>
                </div>
                <div className="admin-stat-value">{blogs.filter((b) => b.coverImage).length} Set</div>
              </div>

              <div className="admin-stat-card">
                <div className="admin-stat-header">
                  <span className="admin-stat-label">
                    <BookOpen size={16} /> Latest Article
                  </span>
                  <span className="admin-stat-tag">Recent</span>
                </div>
                <div className="admin-stat-value" style={{ fontSize: '18px', lineHeight: 1.3, marginTop: '8px' }}>
                  {blogs[0]?.title ? blogs[0].title.slice(0, 22) + '…' : 'None yet'}
                </div>
              </div>
            </section>

            {/* Blog Posts Section */}
            <section style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div className="admin-units-header">
                <div className="admin-units-title">
                  <h2>Journal Stories</h2>
                  <span>
                    Manage published stories or add new editorial pieces to <strong>/blog</strong>
                  </span>
                </div>

                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  <button
                    onClick={() => setBlogTagFilter('all')}
                    className={`admin-filter-pill ${blogTagFilter === 'all' ? 'active' : ''}`}
                  >
                    All ({blogs.length})
                  </button>
                  {allBlogTags.map((t) => (
                    <button
                      key={t}
                      onClick={() => setBlogTagFilter(t)}
                      className={`admin-filter-pill ${blogTagFilter === t ? 'active' : ''}`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div className="admin-cards-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
                {filteredBlogs.map((post) => (
                  <article
                    key={post.slug}
                    className={`admin-unit-card ${selectedBlogSlug === post.slug && isBlogDrawerOpen ? 'selected' : ''}`}
                  >
                    <div className="admin-unit-thumb" style={{ height: '170px' }}>
                      {post.coverImage ? (
                        <ListingImage
                          src={post.coverImage.publicId}
                          alt={post.title}
                          width={600}
                          height={340}
                          crop={{ type: 'auto', source: true }}
                        />
                      ) : (
                        <div style={{ width: '100%', height: '100%', background: '#1c2029', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <Feather size={36} color="#7c8496" />
                        </div>
                      )}
                    </div>

                    <div className="admin-unit-content">
                      <div className="admin-unit-loc" style={{ marginBottom: '6px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <Tag size={12} color="#121418" />
                        <span style={{ fontWeight: 700, color: '#121316' }}>{post.tag || 'Story'}</span>
                        <span style={{ margin: '0 4px', color: '#ded7c8' }}>•</span>
                        <Calendar size={12} color="#717786" />
                        <span>{post.publishedAt ? new Date(post.publishedAt).toLocaleDateString('en-GB') : 'Draft'}</span>
                      </div>

                      <h3 className="admin-unit-title" style={{ fontSize: '17px', marginBottom: '8px' }}>
                        {post.title}
                      </h3>

                      <p style={{ fontSize: '13px', color: '#6a6f7d', lineClamp: 2, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', lineHeight: 1.5, marginBottom: '16px' }}>
                        {post.excerpt || post.body?.slice(0, 100) + '…'}
                      </p>

                      <div className="admin-unit-footer" style={{ marginTop: 'auto' }}>
                        <span style={{ fontSize: '12px', color: '#8c93a0' }}>
                          By {post.author || 'Bali Luxe Team'}
                        </span>

                        <div className="admin-unit-actions">
                          <button onClick={() => handleEditBlog(post)} className="admin-action-pill">
                            Edit Story
                          </button>
                          <a
                            href={`/blog/${post.slug}`}
                            target="_blank"
                            rel="noreferrer"
                            className="admin-action-pill"
                            title="View on Live Site"
                          >
                            <ExternalLink size={13} />
                          </a>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}

                {filteredBlogs.length === 0 && (
                  <div className="admin-empty-state" style={{ gridColumn: '1 / -1' }}>
                    <p>
                      {loadingBlogs
                        ? 'Loading journal stories…'
                        : 'No stories match your current search or filter.'}
                    </p>
                    {!loadingBlogs && (
                      <div style={{ display: 'flex', gap: 'var(--space-3)', flexWrap: 'wrap', justifyContent: 'center' }}>
                        {searchQuery && (
                          <button type="button" onClick={() => setSearchQuery('')} className="admin-action-pill">
                            Clear Search
                          </button>
                        )}
                        <button type="button" onClick={handleCreateNewBlog} className="admin-add-btn">
                          <Plus size={16} /> Create First Story
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </section>
          </>
        )}

        {/* ════════════════════════════════════════════════════════════════════
            TAB 3: GUEST LIST & SUBSCRIBERS VIEW
            ════════════════════════════════════════════════════════════════════ */}
        {activeTab === 'subscribers' && (
          <>
            {/* Stats Grid */}
            <section className="admin-stats-grid">
              <div className="admin-stat-card">
                <div className="admin-stat-header">
                  <span className="admin-stat-label">
                    <Mail size={16} /> Total Guest List
                  </span>
                  <span className="admin-stat-tag">All Records</span>
                </div>
                <div className="admin-stat-value">{enquiries.length} Subscribers</div>
              </div>

              <div className="admin-stat-card">
                <div className="admin-stat-header">
                  <span className="admin-stat-label">
                    <Sparkles size={16} /> Popup VIP List
                  </span>
                  <span className="admin-stat-tag">10s Modal</span>
                </div>
                <div className="admin-stat-value">
                  {enquiries.filter((e) => e.source === '10s_auto_popup' || (e.kind === 'newsletter' && !e.source)).length} Leads
                </div>
              </div>

              <div className="admin-stat-card">
                <div className="admin-stat-header">
                  <span className="admin-stat-label">
                    <User size={16} /> Direct Inquiries
                  </span>
                  <span className="admin-stat-tag">Enquiries</span>
                </div>
                <div className="admin-stat-value">
                  {enquiries.filter((e) => e.kind !== 'newsletter').length} Inquiries
                </div>
              </div>

              <div className="admin-stat-card">
                <div className="admin-stat-header">
                  <span className="admin-stat-label">
                    <Building2 size={16} /> Database Target
                  </span>
                  <span className="admin-stat-tag">Active</span>
                </div>
                <div className="admin-stat-value" style={{ fontSize: '18px', lineHeight: 1.3, marginTop: '8px' }}>
                  MongoDB Atlas
                </div>
              </div>
            </section>

            {/* Filter pills & Export row */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '20px',
                flexWrap: 'wrap',
                gap: '12px',
              }}
            >
              <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                <button
                  type="button"
                  onClick={() => setEnquiryFilter('all')}
                  style={{
                    padding: '6px 14px',
                    borderRadius: '999px',
                    border: enquiryFilter === 'all' ? '1px solid #121316' : '1px solid #e8e2d5',
                    background: enquiryFilter === 'all' ? '#121316' : '#ffffff',
                    color: enquiryFilter === 'all' ? '#ffffff' : '#6a6f7d',
                    fontSize: '12px',
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  All ({enquiries.length})
                </button>
                <button
                  type="button"
                  onClick={() => setEnquiryFilter('newsletter')}
                  style={{
                    padding: '6px 14px',
                    borderRadius: '999px',
                    border: enquiryFilter === 'newsletter' ? '1px solid #121316' : '1px solid #e8e2d5',
                    background: enquiryFilter === 'newsletter' ? '#121316' : '#ffffff',
                    color: enquiryFilter === 'newsletter' ? '#ffffff' : '#6a6f7d',
                    fontSize: '12px',
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  Subscribers ({enquiries.filter((e) => e.kind === 'newsletter').length})
                </button>
                <button
                  type="button"
                  onClick={() => setEnquiryFilter('enquiry')}
                  style={{
                    padding: '6px 14px',
                    borderRadius: '999px',
                    border: enquiryFilter === 'enquiry' ? '1px solid #121316' : '1px solid #e8e2d5',
                    background: enquiryFilter === 'enquiry' ? '#121316' : '#ffffff',
                    color: enquiryFilter === 'enquiry' ? '#ffffff' : '#6a6f7d',
                    fontSize: '12px',
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  Direct Enquiries ({enquiries.filter((e) => e.kind !== 'newsletter').length})
                </button>
              </div>

              <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                <button
                  type="button"
                  onClick={fetchEnquiries}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '7px 14px',
                    background: '#ffffff',
                    border: '1px solid #e8e2d5',
                    borderRadius: '8px',
                    fontSize: '12px',
                    fontWeight: 600,
                    color: '#4a505e',
                    cursor: 'pointer',
                  }}
                  title="Reload list from database"
                >
                  <RefreshCw size={13} />
                  Refresh
                </button>
                <button
                  type="button"
                  onClick={handleExportCsv}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '7px 14px',
                    background: '#121316',
                    border: '1px solid #121316',
                    borderRadius: '8px',
                    fontSize: '12px',
                    fontWeight: 600,
                    color: '#ffffff',
                    cursor: 'pointer',
                  }}
                >
                  <Download size={13} />
                  Download CSV ({filteredEnquiries.length})
                </button>
              </div>
            </div>

            {/* Subscribers Table Card */}
            <div
              style={{
                background: '#ffffff',
                borderRadius: '16px',
                border: '1px solid #e8e2d5',
                overflow: 'hidden',
                boxShadow: '0 2px 10px rgba(0,0,0,0.02)',
              }}
            >
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '13px' }}>
                <thead>
                  <tr style={{ background: '#fbfaf8', borderBottom: '1px solid #e8e2d5' }}>
                    <th style={{ padding: '14px 20px', fontWeight: 700, color: '#121316' }}>SUBSCRIBER EMAIL</th>
                    <th style={{ padding: '14px 20px', fontWeight: 700, color: '#121316' }}>CATEGORY</th>
                    <th style={{ padding: '14px 20px', fontWeight: 700, color: '#121316' }}>SOURCE</th>
                    <th style={{ padding: '14px 20px', fontWeight: 700, color: '#121316' }}>DATE ADDED</th>
                    <th style={{ padding: '14px 20px', fontWeight: 700, color: '#121316', textAlign: 'right' }}>ACTIONS</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredEnquiries.map((item) => (
                    <tr
                      key={item._id || item.id || item.email}
                      style={{ borderBottom: '1px solid #f0ece3', transition: 'background 0.15s ease' }}
                    >
                      <td style={{ padding: '14px 20px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <a
                            href={`mailto:${item.email}`}
                            style={{ fontWeight: 600, color: '#121316', textDecoration: 'none' }}
                          >
                            {item.email}
                          </a>
                          <button
                            type="button"
                            onClick={() => handleCopyEmail(item.email)}
                            style={{
                              background: 'none',
                              border: 'none',
                              cursor: 'pointer',
                              color: copiedEmail === item.email ? '#16a34a' : '#8c93a0',
                              padding: '2px',
                            }}
                            title="Copy email address"
                          >
                            {copiedEmail === item.email ? <Check size={14} /> : <Copy size={14} />}
                          </button>
                        </div>
                        {item.name && item.name !== 'Guest Subscriber' && item.name !== 'Guest List Subscriber' && (
                          <div style={{ fontSize: '11px', color: '#6a6f7d', marginTop: '2px' }}>
                            {item.name} {item.phone ? `• ${item.phone}` : ''}
                          </div>
                        )}
                        {item.message && (
                          <div style={{ fontSize: '12px', color: '#4a505e', marginTop: '4px', fontStyle: 'italic', maxWidth: '380px' }}>
                            &ldquo;{item.message}&rdquo;
                          </div>
                        )}
                      </td>
                      <td style={{ padding: '14px 20px' }}>
                        {item.kind === 'newsletter' ? (
                          <span
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              padding: '3px 10px',
                              borderRadius: '999px',
                              background: '#ecfdf5',
                              color: '#065f46',
                              fontSize: '11px',
                              fontWeight: 700,
                              textTransform: 'uppercase',
                              letterSpacing: '0.04em',
                            }}
                          >
                            Guest List
                          </span>
                        ) : (
                          <span
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              padding: '3px 10px',
                              borderRadius: '999px',
                              background: '#eff6ff',
                              color: '#1e40af',
                              fontSize: '11px',
                              fontWeight: 700,
                              textTransform: 'uppercase',
                              letterSpacing: '0.04em',
                            }}
                          >
                            Enquiry
                          </span>
                        )}
                      </td>
                      <td style={{ padding: '14px 20px', color: '#4a505e' }}>
                        <span style={{ fontSize: '12px', background: '#f5f3ee', padding: '3px 8px', borderRadius: '4px' }}>
                          {item.source === '10s_auto_popup'
                            ? '10s Auto Popup'
                            : item.source === 'homepage_banner'
                            ? 'Homepage Banner'
                            : item.source === 'subscribe_form'
                            ? 'Subscribe Form'
                            : item.source || 'Website Form'}
                        </span>
                      </td>
                      <td style={{ padding: '14px 20px', color: '#6a6f7d', fontSize: '12px' }}>
                        {item.createdAt ? new Date(item.createdAt).toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' }) : 'Recent'}
                      </td>
                      <td style={{ padding: '14px 20px', textAlign: 'right' }}>
                        <button
                          type="button"
                          onClick={() => handleDeleteEnquiry(item._id, item.email)}
                          style={{
                            background: '#fef2f2',
                            border: '1px solid #fee2e2',
                            color: '#dc2626',
                            padding: '6px 10px',
                            borderRadius: '6px',
                            cursor: 'pointer',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '4px',
                            fontSize: '11px',
                            fontWeight: 600,
                          }}
                          title="Delete from list"
                        >
                          <Trash2 size={13} />
                          Remove
                        </button>
                      </td>
                    </tr>
                  ))}

                  {filteredEnquiries.length === 0 && (
                    <tr>
                      <td colSpan={5} style={{ padding: 'var(--space-6)', textAlign: 'center' }}>
                        <div className="admin-empty-state" style={{ border: 'none', padding: 'var(--space-4)' }}>
                          <p>
                            {loadingEnquiries
                              ? 'Loading subscribers and enquiries…'
                              : 'No subscribers or enquiries match your current filter.'}
                          </p>
                          {!loadingEnquiries && (searchQuery || enquiryFilter !== 'all') && (
                            <button
                              type="button"
                              onClick={() => { setSearchQuery(''); setEnquiryFilter('all'); }}
                              className="admin-action-pill"
                            >
                              Show All Records
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>

      {/* ════════════════════════════════════════════════════════════════════
          SLIDE-OVER DRAWER: LISTING EDITOR
          ════════════════════════════════════════════════════════════════════ */}
      {isListingDrawerOpen && (
        <div className="admin-drawer-overlay" onClick={() => setIsListingDrawerOpen(false)}>
          <div className="admin-drawer-panel" onClick={(e) => e.stopPropagation()}>
            <div className="admin-drawer-header">
              <div>
                <span style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px', color: '#121418' }}>
                  {selectedListingSlug === '__new__' ? 'New Portfolio Unit' : 'Unit Editor'}
                </span>
                <h3 style={{ marginTop: '2px' }}>
                  {selectedListingSlug === '__new__' ? 'Add New Listing' : listingFormData.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setIsListingDrawerOpen(false)}
                style={{
                  width: '34px',
                  height: '34px',
                  borderRadius: '50%',
                  border: '1px solid #e8e2d5',
                  background: '#f7f4ee',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  color: '#121316',
                }}
              >
                <X size={16} />
              </button>
            </div>

            {statusMessage.text && (
              <div
                style={{
                  margin: '16px 28px 0',
                  padding: '12px 16px',
                  borderRadius: '10px',
                  fontSize: '13px',
                  fontWeight: 600,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  background: statusMessage.type === 'error' ? '#fee2e2' : '#f7f4ee',
                  color: statusMessage.type === 'error' ? '#991b1b' : '#121316',
                  border: '1px solid ' + (statusMessage.type === 'error' ? '#fca5a5' : '#e8e2d5'),
                }}
              >
                {statusMessage.type === 'success' ? <CheckCircle2 size={16} color="#16a34a" /> : <AlertCircle size={16} />}
                <span>{statusMessage.text}</span>
              </div>
            )}

            <form id="admin-listing-form" onSubmit={handleSaveListing} className="admin-drawer-body">
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px' }}>
                <div className="admin-form-group" style={{ gridColumn: 'span 2' }}>
                  <label>Title</label>
                  <input
                    type="text"
                    required
                    className="admin-form-input"
                    value={listingFormData.title}
                    onChange={(e) => setListingFormData({ ...listingFormData, title: e.target.value })}
                  />
                </div>

                <div className="admin-form-group">
                  <label>Slug (URL Key)</label>
                  <input
                    type="text"
                    required
                    disabled={selectedListingSlug !== '__new__'}
                    className="admin-form-input"
                    value={listingFormData.slug}
                    onChange={(e) => setListingFormData({ ...listingFormData, slug: e.target.value })}
                    style={{ background: selectedListingSlug !== '__new__' ? '#efebe1' : '#f7f4ee' }}
                  />
                </div>

                <div className="admin-form-group">
                  <label>Status / Category</label>
                  <select
                    className="admin-form-input"
                    value={listingFormData.status}
                    onChange={(e) => setListingFormData({ ...listingFormData, status: e.target.value })}
                  >
                    <option value="for-rent">For Rent (Monthly)</option>
                    <option value="for-sale">For Sale (Freehold)</option>
                  </select>
                </div>

                <div className="admin-form-group">
                  <label>Price Display</label>
                  <input
                    type="text"
                    className="admin-form-input"
                    value={listingFormData.price}
                    placeholder="e.g. IDR 25M / month"
                    onChange={(e) => setListingFormData({ ...listingFormData, price: e.target.value })}
                  />
                </div>

                <div className="admin-form-group">
                  <label>Location</label>
                  <input
                    type="text"
                    className="admin-form-input"
                    value={listingFormData.location}
                    placeholder="e.g. Melasti, Uluwatu, Bali"
                    onChange={(e) => setListingFormData({ ...listingFormData, location: e.target.value })}
                  />
                </div>

                <div className="admin-form-group">
                  <label>Bedrooms</label>
                  <input
                    type="number"
                    className="admin-form-input"
                    value={listingFormData.beds}
                    onChange={(e) => setListingFormData({ ...listingFormData, beds: e.target.value ? Number(e.target.value) : '' })}
                  />
                </div>

                <div className="admin-form-group">
                  <label>Bathrooms</label>
                  <input
                    type="number"
                    className="admin-form-input"
                    value={listingFormData.baths}
                    onChange={(e) => setListingFormData({ ...listingFormData, baths: e.target.value ? Number(e.target.value) : '' })}
                  />
                </div>

                <div className="admin-form-group" style={{ gridColumn: 'span 2' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                    <input
                      type="checkbox"
                      checked={Boolean(listingFormData.isLand)}
                      onChange={(e) => setListingFormData({ ...listingFormData, isLand: e.target.checked })}
                      style={{ width: '16px', height: '16px', accentColor: 'var(--admin-text)' }}
                    />
                    <span>Land / Plot Listing (categorized under Land on Sales page)</span>
                  </label>
                </div>

                <div className="admin-form-group" style={{ gridColumn: 'span 2' }}>
                  <label>Headline Tagline</label>
                  <textarea
                    rows={2}
                    className="admin-form-input"
                    value={listingFormData.tagline}
                    placeholder="Short lead summary shown below property specs"
                    onChange={(e) => setListingFormData({ ...listingFormData, tagline: e.target.value })}
                  />
                </div>

                <div className="admin-form-group" style={{ gridColumn: 'span 2' }}>
                  <label>Extended Overview Description</label>
                  <textarea
                    rows={3}
                    className="admin-form-input"
                    value={listingFormData.description}
                    placeholder="Optional detailed paragraph shown below tagline on the property page..."
                    onChange={(e) => setListingFormData({ ...listingFormData, description: e.target.value })}
                  />
                </div>

                {/* Section: Amenities */}
                <div className="admin-form-section" style={{ gridColumn: 'span 2' }}>
                  <div className="admin-form-section-head">
                    <div>
                      <span className="admin-form-section-title">
                        <Sparkles size={14} /> Amenities ({listingFormData.amenities?.length || 0})
                      </span>
                      <span className="admin-form-section-sub">
                        Toggle quick amenities or add custom items (leave empty for default villa amenities)
                      </span>
                    </div>
                    <button
                      type="button"
                      className="admin-action-pill"
                      onClick={() =>
                        setListingFormData((prev) => ({
                          ...prev,
                          amenities: PRESET_AMENITIES.slice(0, 6),
                        }))
                      }
                    >
                      Load Defaults
                    </button>
                  </div>

                  <div className="admin-amenity-chips">
                    {PRESET_AMENITIES.map((amenity) => {
                      const active = (listingFormData.amenities || []).some(
                        (a) => a.toLowerCase() === amenity.toLowerCase()
                      );
                      return (
                        <button
                          key={amenity}
                          type="button"
                          onClick={() => toggleAmenity(amenity)}
                          className={`admin-amenity-chip ${active ? 'active' : ''}`}
                        >
                          {active && <Check size={12} />}
                          <span>{amenity}</span>
                        </button>
                      );
                    })}
                  </div>

                  {(listingFormData.amenities || []).filter(
                    (a) => !PRESET_AMENITIES.some((p) => p.toLowerCase() === a.toLowerCase())
                  ).length > 0 && (
                    <div className="admin-amenity-custom-list">
                      {(listingFormData.amenities || []).map((amenity, idx) => {
                        const isPreset = PRESET_AMENITIES.some(
                          (p) => p.toLowerCase() === amenity.toLowerCase()
                        );
                        if (isPreset) return null;
                        return (
                          <span key={`${amenity}-${idx}`} className="admin-amenity-chip active">
                            <span>{amenity}</span>
                            <button
                              type="button"
                              onClick={() => removeAmenity(idx)}
                              aria-label={`Remove ${amenity}`}
                              className="admin-chip-remove"
                            >
                              <X size={11} />
                            </button>
                          </span>
                        );
                      })}
                    </div>
                  )}

                  <div style={{ display: 'flex', gap: '8px', marginTop: '10px' }}>
                    <input
                      type="text"
                      className="admin-form-input"
                      value={customAmenityInput}
                      placeholder="Add custom amenity (e.g. Rooftop Deck, Ice Bath)"
                      onChange={(e) => setCustomAmenityInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          addCustomAmenity();
                        }
                      }}
                    />
                    <button
                      type="button"
                      onClick={addCustomAmenity}
                      className="admin-action-pill"
                      style={{ flexShrink: 0, padding: '0 14px' }}
                    >
                      <Plus size={13} /> Add
                    </button>
                  </div>
                </div>

                {/* Section: Measurement & Specifications */}
                <div className="admin-form-section" style={{ gridColumn: 'span 2' }}>
                  <div className="admin-form-section-head">
                    <div>
                      <span className="admin-form-section-title">
                        <Maximize2 size={14} /> Measurement &amp; Specifications
                      </span>
                      <span className="admin-form-section-sub">
                        Controls the Measurement table &amp; title badges on the property page
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={addMeasurementRow}
                      className="admin-action-pill"
                    >
                      <Plus size={13} /> Add Row
                    </button>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px' }}>
                    <div className="admin-form-group">
                      <label>Living Space / Area</label>
                      <input
                        type="text"
                        className="admin-form-input"
                        value={listingFormData.area}
                        placeholder="e.g. 250 m²"
                        onChange={(e) => setListingFormData({ ...listingFormData, area: e.target.value })}
                      />
                    </div>
                    <div className="admin-form-group">
                      <label>Land Size</label>
                      <input
                        type="text"
                        className="admin-form-input"
                        value={listingFormData.landArea}
                        placeholder="e.g. 400 m²"
                        onChange={(e) => setListingFormData({ ...listingFormData, landArea: e.target.value })}
                      />
                    </div>
                    <div className="admin-form-group">
                      <label>Building Size</label>
                      <input
                        type="text"
                        className="admin-form-input"
                        value={listingFormData.buildArea}
                        placeholder="e.g. 280 m²"
                        onChange={(e) => setListingFormData({ ...listingFormData, buildArea: e.target.value })}
                      />
                    </div>
                    <div className="admin-form-group">
                      <label>Property Reference</label>
                      <input
                        type="text"
                        className="admin-form-input"
                        value={listingFormData.propertyRef}
                        placeholder={`BL-${(listingFormData.slug || 'UNIT').toUpperCase()}`}
                        onChange={(e) => setListingFormData({ ...listingFormData, propertyRef: e.target.value })}
                      />
                    </div>
                    <div className="admin-form-group">
                      <label>Classification</label>
                      <input
                        type="text"
                        className="admin-form-input"
                        value={listingFormData.classification}
                        placeholder={listingFormData.status === 'for-sale' ? 'Freehold Villa' : 'Private Villa'}
                        onChange={(e) => setListingFormData({ ...listingFormData, classification: e.target.value })}
                      />
                    </div>
                    <div className="admin-form-group">
                      <label>Title / Ownership</label>
                      <input
                        type="text"
                        className="admin-form-input"
                        value={listingFormData.tenure}
                        placeholder={listingFormData.status === 'for-sale' ? 'Freehold / Clean Deed' : 'Verified Sanctuary'}
                        onChange={(e) => setListingFormData({ ...listingFormData, tenure: e.target.value })}
                      />
                    </div>
                    <div className="admin-form-group" style={{ gridColumn: 'span 2' }}>
                      <label>Management Standard</label>
                      <input
                        type="text"
                        className="admin-form-input"
                        value={listingFormData.managementStandard}
                        placeholder="Managed by Bali Luxe Management HQ"
                        onChange={(e) => setListingFormData({ ...listingFormData, managementStandard: e.target.value })}
                      />
                    </div>
                  </div>

                  {(listingFormData.measurements || []).length > 0 && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '12px' }}>
                      {(listingFormData.measurements || []).map((row, idx) => (
                        <div key={idx} className="admin-repeat-row">
                          <input
                            type="text"
                            className="admin-form-input"
                            value={row.label}
                            placeholder="Label (e.g. Pool Size)"
                            onChange={(e) => updateMeasurementRow(idx, 'label', e.target.value)}
                          />
                          <input
                            type="text"
                            className="admin-form-input"
                            value={row.value}
                            placeholder="Value (e.g. 12m × 4m Infinity)"
                            onChange={(e) => updateMeasurementRow(idx, 'value', e.target.value)}
                          />
                          <button
                            type="button"
                            onClick={() => removeMeasurementRow(idx)}
                            className="admin-repeat-remove"
                            aria-label="Remove measurement row"
                          >
                            <X size={14} />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Section: Location Details & Proximity Highlights */}
                <div className="admin-form-section" style={{ gridColumn: 'span 2' }}>
                  <div className="admin-form-section-head">
                    <div>
                      <span className="admin-form-section-title">
                        <MapPin size={14} /> Location Section &amp; Highlights
                      </span>
                      <span className="admin-form-section-sub">
                        Edit area summary &amp; proximity cards shown under Location
                      </span>
                    </div>
                    <div style={{ display: 'flex', gap: '6px' }}>
                      {(listingFormData.locationHighlights || []).length === 0 && (
                        <button
                          type="button"
                          onClick={() =>
                            setListingFormData((prev) => ({
                              ...prev,
                              locationHighlights: DEFAULT_LOCATION_HIGHLIGHTS.map((h) => ({ ...h })),
                            }))
                          }
                          className="admin-action-pill"
                        >
                          Load Defaults
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={addLocationHighlight}
                        className="admin-action-pill"
                      >
                        <Plus size={13} /> Add Card
                      </button>
                    </div>
                  </div>

                  <div className="admin-form-group" style={{ marginBottom: '10px' }}>
                    <label>Location Overview Text</label>
                    <textarea
                      rows={2}
                      className="admin-form-input"
                      value={listingFormData.locationDescription}
                      placeholder={`Situated in ${listingFormData.location || 'Uluwatu, Bali'} — close to beaches, dining, and private beach clubs with direct Bali Luxe concierge support.`}
                      onChange={(e) => setListingFormData({ ...listingFormData, locationDescription: e.target.value })}
                    />
                  </div>

                  {(listingFormData.locationHighlights || []).length > 0 && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      {(listingFormData.locationHighlights || []).map((card, idx) => (
                        <div key={idx} className="admin-repeat-row">
                          <input
                            type="text"
                            className="admin-form-input"
                            value={card.title}
                            placeholder="Title (e.g. Prime Coastal Access)"
                            onChange={(e) => updateLocationHighlight(idx, 'title', e.target.value)}
                          />
                          <input
                            type="text"
                            className="admin-form-input"
                            value={card.subtitle}
                            placeholder="Distance / Detail (e.g. 5 mins to Melasti Beach)"
                            onChange={(e) => updateLocationHighlight(idx, 'subtitle', e.target.value)}
                          />
                          <button
                            type="button"
                            onClick={() => removeLocationHighlight(idx)}
                            className="admin-repeat-remove"
                            aria-label="Remove location highlight"
                          >
                            <X size={14} />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Guest Favourite / Review Tag Controls */}
                <div className="admin-form-group" style={{ gridColumn: 'span 2', borderTop: '1px solid var(--admin-border)', paddingTop: 'var(--space-4)' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                    <input
                      type="checkbox"
                      checked={listingFormData.isGuestFavorite !== false}
                      onChange={(e) => setListingFormData({ ...listingFormData, isGuestFavorite: e.target.checked })}
                      style={{ width: '16px', height: '16px', accentColor: 'var(--admin-text)' }}
                    />
                    <span>Show Guest Favourite / Review Tag on Property Page</span>
                  </label>
                </div>

                {listingFormData.isGuestFavorite !== false && (
                  <>
                    <div className="admin-form-group">
                      <label>Rating Score</label>
                      <input
                        type="text"
                        className="admin-form-input"
                        value={listingFormData.rating ?? '4.92'}
                        placeholder="e.g. 4.92"
                        onChange={(e) => setListingFormData({ ...listingFormData, rating: e.target.value })}
                      />
                    </div>
                    <div className="admin-form-group">
                      <label>Review Count</label>
                      <input
                        type="text"
                        className="admin-form-input"
                        value={listingFormData.reviewCount ?? '131'}
                        placeholder="e.g. 131"
                        onChange={(e) => setListingFormData({ ...listingFormData, reviewCount: e.target.value })}
                      />
                    </div>
                    <div className="admin-form-group" style={{ gridColumn: 'span 2' }}>
                      <label>Review Tag Highlight Note</label>
                      <input
                        type="text"
                        className="admin-form-input"
                        value={listingFormData.reviewNote ?? ''}
                        placeholder="One of our most loved villas in Bali, according to guests."
                        onChange={(e) => setListingFormData({ ...listingFormData, reviewNote: e.target.value })}
                      />
                    </div>
                  </>
                )}
              </div>

              {/* Cloudinary Section */}
              <div style={{ borderTop: '1px solid #f2ede4', paddingTop: '20px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
                  <Sparkles size={16} color="#121418" />
                  <span style={{ fontSize: '14px', fontWeight: 700, color: '#121316' }}>
                    Cloudinary Media Assets
                  </span>
                </div>

                {/* Hero Asset */}
                <div style={{ marginBottom: '20px', background: '#f7f4ee', padding: '16px', borderRadius: '14px', border: '1px solid #e8e2d5' }}>
                  <div style={{ fontSize: '12px', fontWeight: 600, color: '#555b68', marginBottom: '10px' }}>
                    Hero Photo (Optimized via CldImage)
                  </div>
                  <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                    <div style={{ width: '130px', height: '85px', borderRadius: '10px', overflow: 'hidden', background: '#e2dacd', flexShrink: 0 }}>
                      <ListingImage
                        src={listingFormData.cloudinaryHero?.publicId || 'cld-sample-5'}
                        alt="Hero preview"
                        width={260}
                        height={170}
                        crop={{ type: 'auto', source: true }}
                      />
                    </div>
                    <div>
                      <div style={{ fontSize: '11px', color: '#717786', marginBottom: '8px', wordBreak: 'break-all' }}>
                        ID: {listingFormData.cloudinaryHero?.publicId || 'default'}
                      </div>
                      <label className="admin-action-pill" style={{ cursor: 'pointer' }}>
                        <Upload size={13} />
                        {uploading ? 'Uploading...' : 'Upload New Hero'}
                        <input
                          type="file"
                          accept="image/*"
                          disabled={uploading}
                          onChange={(e) => handleListingImageUpload(e, 'hero')}
                          style={{ display: 'none' }}
                        />
                      </label>
                    </div>
                  </div>
                </div>

                {/* Gallery Photos */}
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px', gap: '8px' }}>
                    <div>
                      <span style={{ fontSize: '12px', fontWeight: 600, color: '#555b68', display: 'block' }}>
                        Gallery Photos ({listingFormData.cloudinaryPhotos?.length || 0})
                      </span>
                      <span style={{ fontSize: '11px', color: '#717786' }}>
                        Drag thumbnails to reorder · Drop or select multiple files
                      </span>
                    </div>
                    <label className="admin-action-pill" style={{ cursor: 'pointer', flexShrink: 0 }}>
                      <Upload size={13} />
                      {uploading ? 'Uploading...' : '+ Add Photos'}
                      <input
                        type="file"
                        accept="image/*"
                        multiple
                        disabled={uploading}
                        onChange={(e) => handleListingImageUpload(e, 'gallery')}
                        style={{ display: 'none' }}
                      />
                    </label>
                  </div>

                  <div
                    className={`admin-gallery-dropzone ${isGalleryFileDropActive ? 'is-file-drop' : ''}`}
                    onDragOver={(e) => {
                      if (draggedPhotoIdx === null && e.dataTransfer?.types?.includes('Files')) {
                        e.preventDefault();
                        e.dataTransfer.dropEffect = 'copy';
                        if (!isGalleryFileDropActive) setIsGalleryFileDropActive(true);
                      }
                    }}
                    onDragLeave={(e) => {
                      if (!e.currentTarget.contains(e.relatedTarget)) {
                        setIsGalleryFileDropActive(false);
                      }
                    }}
                    onDrop={(e) => {
                      if (draggedPhotoIdx === null && e.dataTransfer?.files?.length > 0) {
                        e.preventDefault();
                        setIsGalleryFileDropActive(false);
                        if (!uploading) {
                          uploadListingFiles(e.dataTransfer.files, 'gallery');
                        }
                      }
                    }}
                  >
                    <div className="admin-gallery-grid">
                      {listingFormData.cloudinaryPhotos?.map((photo, idx) => {
                        const photoKey = photo.publicId || photo.url || `photo-${idx}`;
                        const isDraggingPhoto = draggedPhotoIdx === idx;
                        const isDragOverPhoto = dragOverPhotoIdx === idx && draggedPhotoIdx !== idx;

                        return (
                          <div
                            key={photoKey}
                            draggable={!uploading}
                            onDragStart={(e) => {
                              if (uploading) return;
                              setDraggedPhotoIdx(idx);
                              e.dataTransfer.effectAllowed = 'move';
                              e.dataTransfer.setData('text/plain', String(idx));
                            }}
                            onDragOver={(e) => {
                              if (draggedPhotoIdx === null || draggedPhotoIdx === idx) return;
                              e.preventDefault();
                              e.stopPropagation();
                              e.dataTransfer.dropEffect = 'move';
                              if (dragOverPhotoIdx !== idx) setDragOverPhotoIdx(idx);
                            }}
                            onDragLeave={() => {
                              if (dragOverPhotoIdx === idx) setDragOverPhotoIdx(null);
                            }}
                            onDrop={(e) => {
                              if (draggedPhotoIdx === null) return;
                              e.preventDefault();
                              e.stopPropagation();
                              const fromIdx = draggedPhotoIdx;
                              setDraggedPhotoIdx(null);
                              setDragOverPhotoIdx(null);
                              reorderListingGalleryPhotos(fromIdx, idx);
                            }}
                            onDragEnd={() => {
                              setDraggedPhotoIdx(null);
                              setDragOverPhotoIdx(null);
                            }}
                            title="Drag to reorder photo"
                            className={`admin-gallery-item ${isDraggingPhoto ? 'is-dragging' : ''} ${isDragOverPhoto ? 'is-drag-over' : ''}`}
                          >
                            <ListingImage
                              src={photo.publicId || photo.url}
                              alt={`Gallery item ${idx + 1}`}
                              width={160}
                              height={120}
                              crop={{ type: 'auto', source: true }}
                            />
                            <span className="admin-gallery-order-pill">
                              <GripVertical size={10} />
                              {idx + 1}
                            </span>
                            <button
                              type="button"
                              onClick={() => removeListingGalleryPhoto(idx)}
                              className="admin-gallery-remove-btn"
                              aria-label={`Remove photo ${idx + 1}`}
                            >
                              <X size={12} />
                            </button>
                          </div>
                        );
                      })}
                    </div>
                    {(listingFormData.cloudinaryPhotos?.length || 0) === 0 && (
                      <div className="admin-gallery-empty">
                        Drop multiple images here or click &ldquo;+ Add Photos&rdquo;
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </form>

            <div className="admin-drawer-footer">
              <div style={{ display: 'flex', gap: '10px' }}>
                <button
                  type="submit"
                  form="admin-listing-form"
                  disabled={saving}
                  className="admin-add-btn"
                  style={{ padding: '10px 24px' }}
                >
                  <Save size={15} />
                  {saving ? 'Saving...' : 'Save to Atlas'}
                </button>

                <a
                  href={listingFormData.status === 'for-sale' ? `/villas-for-sale/${listingFormData.slug}` : `/our-villas/${listingFormData.slug}`}
                  target="_blank"
                  rel="noreferrer"
                  className="admin-action-pill"
                  style={{ padding: '10px 18px' }}
                >
                  <ExternalLink size={14} /> View Live
                </a>
              </div>

              {selectedListingSlug && selectedListingSlug !== '__new__' && (
                <button
                  type="button"
                  onClick={() => handleDeleteListing(listingFormData.slug)}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#991b1b',
                    fontSize: '13px',
                    fontWeight: 600,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}
                >
                  <Trash2 size={15} /> Delete Unit
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ════════════════════════════════════════════════════════════════════
          SLIDE-OVER DRAWER: BLOG / STORY EDITOR
          ════════════════════════════════════════════════════════════════════ */}
      {isBlogDrawerOpen && (
        <div className="admin-drawer-overlay" onClick={() => setIsBlogDrawerOpen(false)}>
          <div className="admin-drawer-panel" onClick={(e) => e.stopPropagation()}>
            <div className="admin-drawer-header">
              <div>
                <span style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px', color: '#121418' }}>
                  {selectedBlogSlug === '__new__' ? 'New Editorial Piece' : 'Edit Story'}
                </span>
                <h3 style={{ marginTop: '2px' }}>
                  {selectedBlogSlug === '__new__' ? 'Publish New Story' : blogFormData.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setIsBlogDrawerOpen(false)}
                style={{
                  width: '34px',
                  height: '34px',
                  borderRadius: '50%',
                  border: '1px solid #e8e2d5',
                  background: '#f7f4ee',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  color: '#121316',
                }}
              >
                <X size={16} />
              </button>
            </div>

            {statusMessage.text && (
              <div
                style={{
                  margin: '16px 28px 0',
                  padding: '12px 16px',
                  borderRadius: '10px',
                  fontSize: '13px',
                  fontWeight: 600,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  background: statusMessage.type === 'error' ? '#fee2e2' : '#f7f4ee',
                  color: statusMessage.type === 'error' ? '#991b1b' : '#121316',
                  border: '1px solid ' + (statusMessage.type === 'error' ? '#fca5a5' : '#e8e2d5'),
                }}
              >
                {statusMessage.type === 'success' ? <CheckCircle2 size={16} color="#16a34a" /> : <AlertCircle size={16} />}
                <span>{statusMessage.text}</span>
              </div>
            )}

            <form id="admin-blog-form" onSubmit={handleSaveBlog} className="admin-drawer-body">
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px' }}>
                <div className="admin-form-group" style={{ gridColumn: 'span 2' }}>
                  <label>Story Title</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Living With the Tide: Choosing a Melasti Bay Address"
                    className="admin-form-input"
                    value={blogFormData.title}
                    onChange={(e) => handleBlogTitleChange(e.target.value)}
                  />
                </div>

                <div className="admin-form-group">
                  <label>URL Slug</label>
                  <input
                    type="text"
                    required
                    disabled={selectedBlogSlug !== '__new__'}
                    className="admin-form-input"
                    value={blogFormData.slug}
                    onChange={(e) => setBlogFormData({ ...blogFormData, slug: e.target.value })}
                    style={{ background: selectedBlogSlug !== '__new__' ? '#efebe1' : '#f7f4ee' }}
                  />
                </div>

                <div className="admin-form-group">
                  <label>Category / Topic</label>
                  <input
                    type="text"
                    className="admin-form-input"
                    placeholder="e.g. Uluwatu Living, Real Estate, Design"
                    value={blogFormData.tag}
                    onChange={(e) => setBlogFormData({ ...blogFormData, tag: e.target.value })}
                  />
                </div>

                <div className="admin-form-group">
                  <label>Author</label>
                  <input
                    type="text"
                    className="admin-form-input"
                    value={blogFormData.author}
                    onChange={(e) => setBlogFormData({ ...blogFormData, author: e.target.value })}
                  />
                </div>

                <div className="admin-form-group">
                  <label>Publish Date</label>
                  <input
                    type="date"
                    className="admin-form-input"
                    value={blogFormData.publishedAt ? blogFormData.publishedAt.slice(0, 10) : ''}
                    onChange={(e) =>
                      setBlogFormData({
                        ...blogFormData,
                        publishedAt: e.target.value ? new Date(e.target.value).toISOString() : new Date().toISOString(),
                      })
                    }
                  />
                </div>

                <div className="admin-form-group" style={{ gridColumn: 'span 2' }}>
                  <label>Summary / Excerpt</label>
                  <textarea
                    rows={2}
                    className="admin-form-input"
                    placeholder="Brief 1-2 sentence lead shown on the /blog index card."
                    value={blogFormData.excerpt}
                    onChange={(e) => setBlogFormData({ ...blogFormData, excerpt: e.target.value })}
                  />
                </div>

                <div className="admin-form-group" style={{ gridColumn: 'span 2' }}>
                  <label>Article Body</label>
                  <textarea
                    rows={8}
                    className="admin-form-input"
                    placeholder="Write your story here. Separate paragraphs with a blank line."
                    value={blogFormData.body}
                    onChange={(e) => setBlogFormData({ ...blogFormData, body: e.target.value })}
                  />
                </div>
              </div>

              {/* Cover Image Upload (Cloudinary) */}
              <div style={{ borderTop: '1px solid #f2ede4', paddingTop: '20px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
                  <Sparkles size={16} color="#121418" />
                  <span style={{ fontSize: '14px', fontWeight: 700, color: '#121316' }}>
                    Cloudinary Cover Photography
                  </span>
                </div>

                <div style={{ display: 'flex', gap: '16px', alignItems: 'center', background: '#f7f4ee', padding: '16px', borderRadius: '14px', border: '1px solid #e8e2d5' }}>
                  <div style={{ width: '130px', height: '85px', borderRadius: '10px', overflow: 'hidden', background: '#e2dacd', flexShrink: 0 }}>
                    {blogFormData.coverImage ? (
                      <ListingImage
                        src={blogFormData.coverImage.publicId}
                        alt="Cover preview"
                        width={260}
                        height={170}
                        crop={{ type: 'auto', source: true }}
                      />
                    ) : (
                      <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#717786' }}>
                        <Feather size={24} />
                      </div>
                    )}
                  </div>

                  <div>
                    <div style={{ fontSize: '11px', color: '#717786', marginBottom: '8px', wordBreak: 'break-all' }}>
                      ID: {blogFormData.coverImage?.publicId || 'No cover image set yet'}
                    </div>
                    <label className="admin-action-pill" style={{ cursor: 'pointer' }}>
                      <Upload size={13} />
                      {uploading ? 'Uploading...' : 'Upload Cover'}
                      <input
                        type="file"
                        accept="image/*"
                        disabled={uploading}
                        onChange={handleBlogCoverUpload}
                        style={{ display: 'none' }}
                      />
                    </label>
                  </div>
                </div>
              </div>
            </form>

            <div className="admin-drawer-footer">
              <div style={{ display: 'flex', gap: '10px' }}>
                <button
                  type="submit"
                  form="admin-blog-form"
                  disabled={saving}
                  className="admin-add-btn"
                  style={{ padding: '10px 24px' }}
                >
                  <Save size={15} />
                  {saving ? 'Publishing...' : 'Publish to Atlas'}
                </button>

                <a
                  href={`/blog/${blogFormData.slug}`}
                  target="_blank"
                  rel="noreferrer"
                  className="admin-action-pill"
                  style={{ padding: '10px 18px' }}
                >
                  <ExternalLink size={14} /> View Live Story
                </a>
              </div>

              {selectedBlogSlug && selectedBlogSlug !== '__new__' && (
                <button
                  type="button"
                  onClick={() => handleDeleteBlog(blogFormData.slug)}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: '#991b1b',
                    fontSize: '13px',
                    fontWeight: 600,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}
                >
                  <Trash2 size={15} /> Delete Story
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ════════════════════════════════════════════════════════════════════
          AVAILABILITY / BLOCKED DATES MODAL
          ════════════════════════════════════════════════════════════════════ */}
      {calendarUnit && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 120,
            background: 'rgba(15, 18, 24, 0.55)',
            backdropFilter: 'blur(4px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
          }}
          onClick={() => setCalendarUnit(null)}
        >
          <div
            style={{
              width: '100%',
              maxWidth: '420px',
              background: '#ffffff',
              borderRadius: '18px',
              padding: '24px',
              boxShadow: '0 24px 60px rgba(0, 0, 0, 0.25)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
              <div>
                <div style={{ fontSize: '16px', fontWeight: 700, color: '#0f1218' }}>
                  Manage Blocked Dates
                </div>
                <div style={{ fontSize: '12.5px', color: '#6b7280' }}>
                  {calendarUnit.title}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setCalendarUnit(null)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#6b7280' }}
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </div>

            <BookingCalendar
              mode="admin"
              blockedDates={calendarBlockedDates}
              onToggleBlocked={handleToggleAdminDate}
            />

            {/* Freeze Max Guests Cap */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginTop: '16px',
                padding: '12px 14px',
                background: '#f8f5f0',
                borderRadius: '12px',
                border: '1px solid #e5dfd3',
              }}
            >
              <div>
                <div style={{ fontSize: '13px', fontWeight: 700, color: '#0f1218' }}>Max Guests Cap</div>
                <div style={{ fontSize: '11.5px', color: '#6b7280' }}>Customers cannot exceed this limit</div>
              </div>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '10px' }}>
                <button
                  type="button"
                  onClick={() => setCalendarMaxGuests((c) => Math.max(1, c - 1))}
                  className="admin-action-pill"
                  aria-label="Decrease max guests"
                  style={{ width: '30px', height: '30px', padding: 0, justifyContent: 'center' }}
                >
                  −
                </button>
                <span data-testid="admin-max-guests-val" style={{ fontSize: '14px', fontWeight: 700, minWidth: '24px', textAlign: 'center', color: '#0f1218' }}>
                  {calendarMaxGuests}
                </span>
                <button
                  type="button"
                  onClick={() => setCalendarMaxGuests((c) => Math.min(30, c + 1))}
                  className="admin-action-pill"
                  aria-label="Increase max guests"
                  style={{ width: '30px', height: '30px', padding: 0, justifyContent: 'center' }}
                >
                  +
                </button>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '18px', gap: '10px' }}>
              <span style={{ fontSize: '12px', color: '#6b7280' }}>
                {calendarBlockedDates.length} date(s) blocked
              </span>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button
                  type="button"
                  onClick={() => setCalendarBlockedDates([])}
                  className="admin-action-pill"
                >
                  Clear All
                </button>
                <button
                  type="button"
                  onClick={saveAvailabilityDates}
                  disabled={savingCalendar}
                  className="admin-add-btn"
                  style={{ padding: '8px 18px' }}
                >
                  <Save size={14} />
                  {savingCalendar ? 'Saving...' : 'Save Dates'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
