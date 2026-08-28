import React, { useState, useEffect } from 'react';
import { EventData, TicketTier } from '../../types';
import { 
  X, 
  Plus, 
  Trash2, 
  Calendar, 

  DollarSign, 
  
  Image as ImageIcon,
  CheckCircle2,
} from 'lucide-react';

interface EventFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  eventToEdit: EventData | null;
  onSaveEvent: (savedEvent: EventData) => void;
}

const PRESET_BANNERS = [
  {
    name: 'Tech Main Stage (Official)',
    url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBHrubz7j-1VUVvsmMFg7QdB2-y4ZxiwwQom_Un8wN5AJ16QL5E2u4BgjLF6ZKLclWhl4CAWHJTWmkN21VyUDvhH-PMZPuvvHVr9kszvFSaa3oarbhzO-IgCu2kt8cZdeEc5iFwo_82fUOz3LSrcyl9z6yy4-k9ZWYa8zYNbnczXZ9TBoxJ7oqxa17WGQy4BZQsx5kNSbe9T44DmP93BHHRh1eQ-Q0LGVyWIl3ikKM5pTH4-86Y8hrzFA'
  },
  {
    name: 'Keynote Arena',
    url: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200&auto=format&fit=crop&q=80'
  },
  {
    name: 'Spatial Computing Hall',
    url: 'https://images.unsplash.com/photo-1593508512255-86ab42a8e620?w=1200&auto=format&fit=crop&q=80'
  },
  {
    name: 'Cloud & DevOps Stage',
    url: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=1200&auto=format&fit=crop&q=80'
  },
  {
    name: 'Expo & Startup Floor',
    url: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1200&auto=format&fit=crop&q=80'
  }
];

export const EventFormModal: React.FC<EventFormModalProps> = ({
  isOpen,
  onClose,
  eventToEdit,
  onSaveEvent
}) => {
  const isEditing = !!eventToEdit;
  const [activeTab, setActiveTab] = useState<'basics' | 'tickets' | 'highlights'>('basics');

  // Basics Form State
  const [title, setTitle] = useState('');
  const [tagline, setTagline] = useState('');
  const [category, setCategory] = useState('Conference');
  const [isOfficial, setIsOfficial] = useState(true);
  const [startDate, setStartDate] = useState('Oct 14, 2026');
  const [endDate, setEndDate] = useState('Oct 16, 2026');
  const [timeRange, setTimeRange] = useState('9:00 AM - 6:00 PM PST');
  const [venueName, setVenueName] = useState('Moscone Center');
  const [location, setLocation] = useState('San Francisco, CA');
  const [fullAddress, setFullAddress] = useState('747 Howard St, San Francisco, CA 94103');
  const [heroImage, setHeroImage] = useState(PRESET_BANNERS[0].url);
  const [networkingImage, setNetworkingImage] = useState(
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCZpT0nQla4m2DuyzLa0-kCj6fkstCKpAx3TCAd6WzLrJDFixpb55TPl0fkmBJRPweKySbY9gFJ5OaAf7F8ti06iGVCdArUK7UIUVEI9nh0TP23tKlmZZdoqjSX0w7DwhXJrBYE5GJL03dp9MljrI6aPiJC-GOuLjwtRH1eRXpOKIGrKnW-llL97JHwTRBKGkg2RI7E3EBN9w1DnU4kWkAZ_y_u-SnmVdpc5T-z6kpqh8TeNyjmYXJA3w'
  );

  // Content & Highlights State
  const [aboutParagraph1, setAboutParagraph1] = useState('');
  const [aboutParagraph2, setAboutParagraph2] = useState('');
  const [speakersCount, setSpeakersCount] = useState('50+ Keynote Speakers');
  const [speakersDesc, setSpeakersDesc] = useState('Learn from world-renowned leaders across big tech and breakthrough startups.');
  const [workshopsTitle, setWorkshopsTitle] = useState('Interactive Technical Workshops');
  const [workshopsDesc, setWorkshopsDesc] = useState('Hands-on sessions focusing on applied AI models, cloud security, and spatial tools.');
  const [networkingTitle, setNetworkingTitle] = useState('Global Tech Networking');
  const [networkingDesc, setNetworkingDesc] = useState('Connect with over 10,000 engineers, founders, and venture executives.');

  // Ticket Tiers State
  const [ticketTiers, setTicketTiers] = useState<TicketTier[]>([]);

  // Speakers State


  // Custom Image URL Input
  const [customImageInput, setCustomImageInput] = useState('');

  useEffect(() => {
    if (eventToEdit) {
      setTitle(eventToEdit.title);
      setTagline(eventToEdit.tagline??'');
      setCategory(eventToEdit.category);
      setStartDate(eventToEdit.startDate);
      setEndDate(eventToEdit.endDate);
      setTimeRange(eventToEdit.timeRange);
      setVenueName(eventToEdit.venueName);
      setLocation(eventToEdit.location);
      setFullAddress(eventToEdit.fullAddress);
      setHeroImage(eventToEdit.heroImage);
      setAboutParagraph1(eventToEdit.aboutText[0] || '');
      setAboutParagraph2(eventToEdit.aboutText[1] || '');
  
      setTicketTiers(JSON.parse(JSON.stringify(eventToEdit.ticketTiers)));

    } else {
      // Default template for a new event
      setTitle('Future AI Summit 2026');
      setTagline('The Premier Global Conference on Autonomous Agents, Foundation Models & Spatial UI');
      setCategory('Conference');
      setIsOfficial(true);
      setStartDate('Nov 18, 2026');
      setEndDate('Nov 20, 2026');
      setTimeRange('9:00 AM - 5:30 PM PST');
      setVenueName('San Jose Convention Center');
      setLocation('San Jose, CA');
      setFullAddress('150 W San Carlos St, San Jose, CA 95113');
      setHeroImage(PRESET_BANNERS[1].url);
      setAboutParagraph1('Future AI Summit 2026 brings together over 8,000 artificial intelligence researchers, platform builders, and product visionaries.');
      setAboutParagraph2('Explore deep-dive technical tracks, live benchmark evaluations, and multi-agent system orchestrations.');
      setSpeakersCount('40+ AI Luminaries');
      setSpeakersDesc('Keynotes from top labs, foundation model creators, and engineering leaders.');
      setWorkshopsTitle('Live Model Tuning Labs');
      setWorkshopsDesc('Build and deploy production reasoning agents in dedicated GPU workshops.');
      setNetworkingTitle('VIP & Founder Mixer');
      setNetworkingDesc('Curated high-signal networking dinners with venture partners and CTOs.');

      setTicketTiers([
        {
          id: 'standard-pass',
          name: 'Developer Pass',
          price: 299,
          badge: 'Standard',

          remainingSeats: 250,
          totalCapacity: 300,
          perks: ['Full 3-Day Keynote Access', 'Developer Expo & Labs Floor', 'Conference Swag & Catering']
        },
        {
          id: 'pro-pass',
          name: 'Pro Workshop Pass',
          price: 549,
          badge: 'Most Popular',
       
          remainingSeats: 120,
          totalCapacity: 150,
          perks: ['Everything in Developer Pass', 'Hands-On Hands-On GPU Labs', 'Recorded Sessions On-Demand', 'Fast-Track Badge Pickup']
        },
        {
          id: 'vip-pass',
          name: 'Executive All-Access',
          price: 999,
          badge: 'Exclusive',
  
          remainingSeats: 45,
          totalCapacity: 50,
          perks: ['All Pro Workshop Perks', 'Reserved Front-Row Seating', 'VIP Lounge & Speaker Dinners', '1-on-1 Mentorship Sessions']
        }
      ]);

 
    }
  }, [eventToEdit, isOpen]);

  if (!isOpen) return null;


  const handleAddTier = () => {
    const newTierId = `tier-${Date.now()}`;
    setTicketTiers([
      ...ticketTiers,
      {
        id: newTierId,
        name: 'New Ticket Tier',
        price: 199,
        badge: '',
    
        remainingSeats: 100,
        totalCapacity: 100,
        perks: ['Access to Stage Sessions', 'Digital Materials']
      }
    ]);
  };

  const handleUpdateTier = (index: number, field: keyof TicketTier, value: any) => {
    const updated = [...ticketTiers];
    updated[index] = { ...updated[index], [field]: value };
    setTicketTiers(updated);
  };

  const handleRemoveTier = (index: number) => {
    if (ticketTiers.length <= 1) {
      alert('An event must have at least one ticket tier.');
      return;
    }
    setTicketTiers(ticketTiers.filter((_, i) => i !== index));
  };

  const handleAddPerk = (tierIndex: number) => {
    const updated = [...ticketTiers];
    setTicketTiers(updated);
  };

  const handleUpdatePerk = (tierIndex: number, perkIndex: number, text: string) => {
    const updated = [...ticketTiers];
    setTicketTiers(updated);
  };

  const handleRemovePerk = (tierIndex: number, perkIndex: number) => {
    const updated = [...ticketTiers];
    const tier = updated[tierIndex];
    if (!tier) return;
    tier.perks = tier.perks?.filter((_, i) => i !== perkIndex);
    setTicketTiers(updated);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim()) {
      alert('Event title is required.');
      return;
    }

    const savedEvent: EventData = {
      id: eventToEdit ? eventToEdit.id : `evt-${Date.now()}`,
      title: title.trim(),
      tagline: tagline.trim(),
      category: category,
      startDate: startDate,
      endDate: endDate,
      timeRange: timeRange,
      venueName: venueName,
      location: location,
      fullAddress: fullAddress,
      heroImage: heroImage,
      aboutText: [
        aboutParagraph1 || 'Welcome to this premier technology gathering.',
        aboutParagraph2 || 'Engage with industry leaders, participate in workshops, and expand your professional network.'
      ],
  
      ticketTiers: ticketTiers.map((tier) => ({
        ...tier,
        remainingSeats: Number(tier.remainingSeats) || 100,
        totalCapacity: Number(tier.totalCapacity) || Number(tier.remainingSeats) || 100,
        price: Number(tier.price) || 0
      })),
    
    };

    onSaveEvent(savedEvent);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto animate-in fade-in duration-150">
      <div className="bg-white rounded-3xl max-w-4xl w-full border border-slate-200 shadow-2xl overflow-hidden my-6 flex flex-col max-h-[90vh]">
    
        <div className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between border-b border-slate-800 shrink-0">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs bg-[#6366F1] text-white px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">
                {isEditing ? 'Edit Mode' : 'New Summit'}
              </span>
              <span className="text-xs text-slate-400">Organizer Event Studio</span>
            </div>
            <h2 className="font-bold text-xl text-white tracking-tight mt-0.5">
              {isEditing ? `Edit: ${eventToEdit.title}` : 'Create New Technology Event'}
            </h2>
          </div>

          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-slate-800 hover:bg-slate-700 flex items-center justify-center text-slate-300 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

   
        <div className="bg-slate-50 border-b border-slate-200 px-6 flex items-center gap-2 overflow-x-auto shrink-0">
          {[
            { id: 'basics', label: '1. Basic Info & Banner', icon: Calendar },
            { id: 'tickets', label: '2. Tickets & Pricing', icon: DollarSign },
            { id: 'highlights', label: '3. Content & Highlights', icon: ImageIcon },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as any)}
                className={`py-3 px-3.5 text-xs font-bold border-b-2 flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
                  isActive
                    ? 'border-[#6366F1] text-[#6366F1] bg-white'
                    : 'border-transparent text-slate-600 hover:text-slate-900 hover:bg-slate-100/60'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

    
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-6">

          {activeTab === 'basics' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <label className="block text-xs font-bold text-slate-900 uppercase tracking-wider mb-1">
                    Event Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. Tech Meetup 2026: AI & Spatial Computing"
                    className="w-full text-sm px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#6366F1] focus:bg-white font-medium"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-xs font-bold text-slate-900 uppercase tracking-wider mb-1">
                    Tagline / Short Summary *
                  </label>
                  <input
                    type="text"
                    required
                    value={tagline}
                    onChange={(e) => setTagline(e.target.value)}
                    placeholder="e.g. Connect with world leaders shaping the future of autonomous systems and spatial web."
                    className="w-full text-sm px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#6366F1] focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-900 uppercase tracking-wider mb-1">
                    Category
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full text-sm px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#6366F1] focus:bg-white font-medium"
                  >
                    <option>Conference</option>
                    <option>Developer Summit</option>
                    <option>Spatial Design</option>
                    <option>Cloud & DevOps</option>
                    <option>Hackathon</option>
                    <option>Web3 & Security</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-900 uppercase tracking-wider mb-1">
                    Badge Status
                  </label>
                  <div className="flex items-center gap-3 pt-2">
                    <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={isOfficial}
                        onChange={(e) => setIsOfficial(e.target.checked)}
                        className="rounded text-[#6366F1] focus:ring-[#6366F1] w-4 h-4"
                      />
                      <span>Mark as Verified / Official Conference</span>
                    </label>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-900 uppercase tracking-wider mb-1">
                    Start Date *
                  </label>
                  <input
                    type="text"
                    required
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    placeholder="e.g. Oct 14, 2026"
                    className="w-full text-sm px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#6366F1] focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-900 uppercase tracking-wider mb-1">
                    End Date *
                  </label>
                  <input
                    type="text"
                    required
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    placeholder="e.g. Oct 16, 2026"
                    className="w-full text-sm px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#6366F1] focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-900 uppercase tracking-wider mb-1">
                    Daily Schedule Time Range
                  </label>
                  <input
                    type="text"
                    value={timeRange}
                    onChange={(e) => setTimeRange(e.target.value)}
                    placeholder="e.g. 9:00 AM - 6:00 PM PST"
                    className="w-full text-sm px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#6366F1] focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-900 uppercase tracking-wider mb-1">
                    City & State *
                  </label>
                  <input
                    type="text"
                    required
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g. San Francisco, CA"
                    className="w-full text-sm px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#6366F1] focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-900 uppercase tracking-wider mb-1">
                    Venue Center Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={venueName}
                    onChange={(e) => setVenueName(e.target.value)}
                    placeholder="e.g. Moscone Center"
                    className="w-full text-sm px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#6366F1] focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-900 uppercase tracking-wider mb-1">
                    Full Physical Address
                  </label>
                  <input
                    type="text"
                    value={fullAddress}
                    onChange={(e) => setFullAddress(e.target.value)}
                    placeholder="e.g. 747 Howard St, San Francisco, CA 94103"
                    className="w-full text-sm px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#6366F1] focus:bg-white"
                  />
                </div>
              </div>

          
              <div className="pt-2 border-t border-slate-200">
                <label className="block text-xs font-bold text-slate-900 uppercase tracking-wider mb-2">
                  Event Hero Banner Image
                </label>

                {/* Banner Preview */}
                <div className="h-44 rounded-2xl overflow-hidden bg-slate-900 relative border border-slate-200 mb-3 shadow-xs">
                  <img
                    src={heroImage}
                    alt="Hero Preview"
                    className="w-full h-full object-cover opacity-90"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-white text-xs font-semibold">
                    Current Banner Preview
                  </div>
                </div>

                {/* Preset Banner Selector */}
                <div className="space-y-2">
                  <span className="text-xs text-slate-600 font-semibold">
                    Choose from curated summit presets:
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {PRESET_BANNERS.map((preset, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setHeroImage(preset.url)}
                        className={`p-2 rounded-xl border text-left text-xs transition-all cursor-pointer flex items-center gap-2 ${
                          heroImage === preset.url
                            ? 'border-[#6366F1] bg-indigo-50/70 text-[#4648d4] font-bold ring-1 ring-[#6366F1]'
                            : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                        }`}
                      >
                        <ImageIcon className="w-3.5 h-3.5 shrink-0" />
                        <span className="truncate">{preset.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Custom Image URL */}
                <div className="mt-3">
                  <span className="text-xs text-slate-600 font-semibold block mb-1">
                    Or paste custom image URL:
                  </span>
                  <div className="flex gap-2">
                    <input
                      type="url"
                      placeholder="https://images.example.com/banner.jpg"
                      value={customImageInput}
                      onChange={(e) => setCustomImageInput(e.target.value)}
                      className="flex-1 text-xs px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#6366F1]"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        if (customImageInput.trim()) {
                          setHeroImage(customImageInput.trim());
                        }
                      }}
                      className="bg-slate-900 text-white text-xs font-semibold px-3 py-2 rounded-xl hover:bg-slate-800 cursor-pointer"
                    >
                      Apply URL
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

         
          {activeTab === 'tickets' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-base text-slate-900">
                    Ticket Tiers, Pricing & Capacity
                  </h3>
                  <p className="text-xs text-slate-500">
                    Define access tiers, pricing amounts, available ticket limits, and attendee perks.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleAddTier}
                  className="bg-[#6366F1] text-white text-xs font-bold px-3.5 py-2 rounded-xl hover:bg-[#4f52c1] transition-colors flex items-center gap-1.5 shadow-xs cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Ticket Tier</span>
                </button>
              </div>

              <div className="space-y-4">
                {ticketTiers.map((tier, tIdx) => (
                  <div
                    key={tier.id}
                    className="p-5 rounded-2xl border border-slate-200 bg-slate-50/50 space-y-4 relative"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="w-6 h-6 rounded-full bg-[#6366F1] text-white text-xs font-bold flex items-center justify-center">
                          {tIdx + 1}
                        </span>
                        <h4 className="font-bold text-sm text-slate-900">{tier.name}</h4>
                      </div>

                      <div className="flex items-center gap-2">

                        <button
                          type="button"
                          onClick={() => handleRemoveTier(tIdx)}
                          className="text-rose-500 hover:text-rose-700 p-1 rounded-lg hover:bg-rose-50 cursor-pointer"
                          title="Delete this ticket tier"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                      <div>
                        <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">
                          Tier Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={tier.name}
                          onChange={(e) => handleUpdateTier(tIdx, 'name', e.target.value)}
                          placeholder="e.g. VIP All Access"
                          className="w-full text-xs px-3 py-2 bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-[#6366F1] font-semibold"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">
                          Price ($ USD) *
                        </label>
                        <div className="relative">
                          <span className="absolute left-3 top-2 text-xs text-slate-400 font-bold">$</span>
                          <input
                            type="number"
                            required
                            min="0"
                            value={tier.price}
                            onChange={(e) => handleUpdateTier(tIdx, 'price', Number(e.target.value))}
                            className="w-full text-xs pl-7 pr-3 py-2 bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-[#6366F1] font-bold"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">
                          Remaining Passes *
                        </label>
                        <input
                          type="number"
                          min="0"
                          value={tier.remainingSeats ?? 100}
                          onChange={(e) => handleUpdateTier(tIdx, 'remainingSeats', Number(e.target.value))}
                          className="w-full text-xs px-3 py-2 bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-[#6366F1]"
                        />
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold text-slate-700 uppercase mb-1">
                          Badge Label
                        </label>
                        <input
                          type="text"
                          value={tier.badge || ''}
                          onChange={(e) => handleUpdateTier(tIdx, 'badge', e.target.value)}
                          placeholder="e.g. Popular, 15% Off"
                          className="w-full text-xs px-3 py-2 bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-[#6366F1]"
                        />
                      </div>
                    </div>

           
                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-[11px] font-bold text-slate-700 uppercase">
                          Attendee Perks
                        </span>
                        <button
                          type="button"
                          onClick={() => handleAddPerk(tIdx)}
                          className="text-[11px] font-semibold text-[#6366F1] hover:underline cursor-pointer flex items-center gap-1"
                        >
                          <Plus className="w-3 h-3" /> Add Perk
                        </button>
                      </div>

                      <div className="space-y-1.5">
                        {(tier.perks || []).map((perk, pIdx) => (
                          <div key={pIdx} className="flex items-center gap-2">
                            <span className="text-emerald-600 font-bold text-xs">✓</span>
                            <input
                              type="text"
                              value={perk}
                              onChange={(e) => handleUpdatePerk(tIdx, pIdx, e.target.value)}
                              className="flex-1 text-xs px-3 py-1.5 bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#6366F1]"
                            />
                            <button
                              type="button"
                              onClick={() => handleRemovePerk(tIdx, pIdx)}
                              className="text-slate-400 hover:text-rose-500 p-1 cursor-pointer"
                            >
                              ✕
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        
          {activeTab === 'highlights' && (
            <div className="space-y-6">
              <div>
                <h3 className="font-bold text-base text-slate-900">
                  Event Content, Description & Highlights
                </h3>
                <p className="text-xs text-slate-500">
                  Provide in-depth overview text and the 3 core highlight feature cards displayed on the public landing page.
                </p>
              </div>

              {/* About Text */}
              <div className="space-y-3">
                <label className="block text-xs font-bold text-slate-900 uppercase tracking-wider">
                  About Event Paragraphs
                </label>
                <textarea
                  rows={3}
                  value={aboutParagraph1}
                  onChange={(e) => setAboutParagraph1(e.target.value)}
                  placeholder="Primary overview paragraph about the conference..."
                  className="w-full text-xs px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#6366F1] focus:bg-white"
                />
                <textarea
                  rows={3}
                  value={aboutParagraph2}
                  onChange={(e) => setAboutParagraph2(e.target.value)}
                  placeholder="Secondary paragraph describing themes and target audience..."
                  className="w-full text-xs px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-[#6366F1] focus:bg-white"
                />
              </div>

     
              <div className="pt-3 border-t border-slate-200 space-y-4">
                <label className="block text-xs font-bold text-slate-900 uppercase tracking-wider">
                  Public Highlight Feature Cards
                </label>

          
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2">
                  <span className="text-xs font-bold text-[#6366F1]">Card 1: Keynote Speakers</span>
                  <input
                    type="text"
                    value={speakersCount}
                    onChange={(e) => setSpeakersCount(e.target.value)}
                    placeholder="e.g. 50+ Keynote Speakers"
                    className="w-full text-xs px-3 py-2 bg-white border border-slate-200 rounded-lg font-semibold"
                  />
                  <input
                    type="text"
                    value={speakersDesc}
                    onChange={(e) => setSpeakersDesc(e.target.value)}
                    placeholder="Short description..."
                    className="w-full text-xs px-3 py-2 bg-white border border-slate-200 rounded-lg"
                  />
                </div>

          
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2">
                  <span className="text-xs font-bold text-[#6366F1]">Card 2: Workshops & Labs</span>
                  <input
                    type="text"
                    value={workshopsTitle}
                    onChange={(e) => setWorkshopsTitle(e.target.value)}
                    placeholder="e.g. Interactive Workshops"
                    className="w-full text-xs px-3 py-2 bg-white border border-slate-200 rounded-lg font-semibold"
                  />
                  <input
                    type="text"
                    value={workshopsDesc}
                    onChange={(e) => setWorkshopsDesc(e.target.value)}
                    placeholder="Short description..."
                    className="w-full text-xs px-3 py-2 bg-white border border-slate-200 rounded-lg"
                  />
                </div>

               
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2">
                  <span className="text-xs font-bold text-[#6366F1]">Card 3: Global Networking Session</span>
                  <input
                    type="text"
                    value={networkingTitle}
                    onChange={(e) => setNetworkingTitle(e.target.value)}
                    placeholder="e.g. Global Networking"
                    className="w-full text-xs px-3 py-2 bg-white border border-slate-200 rounded-lg font-semibold"
                  />
                  <input
                    type="text"
                    value={networkingDesc}
                    onChange={(e) => setNetworkingDesc(e.target.value)}
                    placeholder="Short description..."
                    className="w-full text-xs px-3 py-2 bg-white border border-slate-200 rounded-lg"
                  />
                </div>
              </div>
            </div>
          )}
            
          {/* Modal Footer Controls */}
          <div className="pt-4 border-t border-slate-200 flex items-center justify-between shrink-0">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-xl cursor-pointer"
            >
              Cancel
            </button>

            <div className="flex items-center gap-2">
              {activeTab === 'basics' ? (
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab('tickets');
                  }}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold px-4 py-2.5 rounded-xl cursor-pointer"
                >
                  Next Step →
                </button>
              ) : null}

              <button
                type="submit"
                className="bg-[#6366F1] hover:bg-[#4f52c1] text-white text-xs font-bold px-6 py-2.5 rounded-xl shadow-xs transition-all cursor-pointer flex items-center gap-1.5"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>{isEditing ? 'Save Event Updates' : 'Publish & Launch Event'}</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
