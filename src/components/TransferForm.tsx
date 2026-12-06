"use client";

import { useState } from "react";
import { Plane, Calendar, Users, MapPin, MessageCircle, Mail, Car, User, Navigation, CheckCircle2 } from "lucide-react";
import { siteConfig, kenyaPickupLocations, CUSTOM_LOCATION_OPTION } from "@/lib/site";

import { useCurrency } from "./CurrencyProvider";

export default function TransferForm() {
  const [activeTab, setActiveTab] = useState("airport");
  const { convertPrice } = useCurrency();
  
  // Dummy form state for the visual
  const [formData, setFormData] = useState({
    airport: "J.K.I.A Terminal 1A/1E (VIP Desk)",
    pickupLocation: "Nairobi City Center",
    customPickupLocation: "",
    destination: "",
    date: "",
    endDate: "",
    flight: "",
    guests: "2",
    luggage: "4",
    vehicle: "Safari 4x4 Cruiser",
    delivery: "Self-Pickup (Office)",
    itinerary: ""
  });

  const baseMinKsh = 4500;
  const baseMaxKsh = 5800;
  const minPrice = convertPrice(baseMinKsh);
  const maxPrice = convertPrice(baseMaxKsh);

  const handleWhatsApp = () => {
    if (!siteConfig.whatsapp) return;
    
    const resolvedPickup =
      formData.pickupLocation === CUSTOM_LOCATION_OPTION
        ? formData.customPickupLocation.trim() || "Custom Location (TBD)"
        : formData.pickupLocation;

    let text = "";
    if (activeTab === "airport") {
      text = `Hello Stevinson Adventure Safari! I'd like to reserve an airport transfer.\n\n*From:* ${formData.airport}\n*To:* ${formData.destination || "Nairobi City"}\n*Date:* ${formData.date}\n*Flight:* ${formData.flight || "TBD"}\n*Guests:* ${formData.guests}`;
    } else if (activeTab === "self-drive") {
      text = `Hello Stevinson Adventure Safari! I'd like to inquire about a Self-Drive vehicle.\n\n*Vehicle:* ${formData.vehicle}\n*Dates:* ${formData.date} to ${formData.endDate}\n*Pickup:* ${resolvedPickup}\n*Delivery:* ${formData.delivery}`;
    } else {
      text = `Hello Stevinson Adventure Safari! I'd like to book a Chauffeured Safari Guide.\n\n*Vehicle:* ${formData.vehicle}\n*Dates:* ${formData.date} to ${formData.endDate}\n*Pickup:* ${resolvedPickup}\n*Itinerary:* ${formData.itinerary || "Not Decided"}`;
    }
    
    const whatsappUrl = `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(text)}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="w-full bg-white rounded-xl shadow-2xl overflow-hidden border border-neutral-200/60 font-sans">
      
      {/* Top Tabs */}
      <div className="grid grid-cols-3 sm:flex sm:flex-row w-full bg-[#1a2119] text-white/70 text-[11px] sm:text-[11px] font-bold tracking-wider sm:tracking-widest uppercase">
        <button 
          onClick={() => setActiveTab("airport")}
          className={`py-2.5 sm:py-5 px-1 sm:px-2 flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 transition-all ${activeTab === "airport" ? "bg-white text-[#2b3524]" : "hover:bg-white/10"}`}
        >
          <Plane className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
          <span className="sm:hidden text-center leading-tight">Airport</span>
          <span className="hidden sm:inline">Airport Transfer (JKIA / Wilson)</span>
        </button>
        <button 
          onClick={() => setActiveTab("self-drive")}
          className={`py-2.5 sm:py-5 px-1 sm:px-2 flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 transition-all ${activeTab === "self-drive" ? "bg-white text-[#2b3524]" : "hover:bg-white/10"}`}
        >
          <Car className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
          <span className="sm:hidden text-center leading-tight">Self-Drive</span>
          <span className="hidden sm:inline">Self-Drive & Safari 4x4</span>
        </button>
        <button 
          onClick={() => setActiveTab("chauffeur")}
          className={`py-2.5 sm:py-5 px-1 sm:px-2 flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 transition-all ${activeTab === "chauffeur" ? "bg-white text-[#2b3524]" : "hover:bg-white/10"}`}
        >
          <User className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
          <span className="sm:hidden text-center leading-tight">Chauffeur</span>
          <span className="hidden sm:inline">Chauffeured & Safari Guide</span>
        </button>
      </div>

      {/* Form Body */}
      <div className="p-3.5 sm:p-8">
        
        {/* Input Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-2.5 sm:gap-6">
          
          {/* -------------------- AIRPORT TRANSFER FIELDS -------------------- */}
          {activeTab === "airport" && (
            <>
              {/* Pickup */}
              <div className="relative border border-neutral-200 rounded-lg p-2.5 sm:p-3 hover:border-[#d66b44] transition-colors group cursor-text">
                <label className="flex items-center gap-1.5 text-[10px] font-bold text-neutral-500 uppercase tracking-wider mb-0.5 sm:mb-1">
                  <Plane className="w-3 h-3 text-[#d66b44]" /> Pickup Location
                </label>
                <select 
                  className="w-full bg-transparent text-sm font-semibold text-[#2b3524] outline-none appearance-none cursor-pointer"
                  onChange={(e) => setFormData({...formData, airport: e.target.value})}
                >
                  <option>J.K.I.A Terminal 1A/1E (VIP Desk)</option>
                  <option>Wilson Airport</option>
                </select>
                <p className="text-[10px] text-neutral-400 mt-0.5 sm:mt-1">Flight monitor active (Free)</p>
              </div>

              {/* Destination */}
              <div className="relative border border-neutral-200 rounded-lg p-2.5 sm:p-3 hover:border-[#d66b44] transition-colors group">
                <label className="flex items-center gap-1.5 text-[10px] font-bold text-neutral-500 uppercase tracking-wider mb-0.5 sm:mb-1">
                  <MapPin className="w-3 h-3 text-[#d66b44]" /> Destination
                </label>
                <input 
                  type="text" 
                  placeholder="Nairobi City / Luxury Hotel" 
                  className="w-full bg-transparent text-sm font-semibold text-[#2b3524] placeholder:text-[#2b3524]/60 outline-none"
                  onChange={(e) => setFormData({...formData, destination: e.target.value})}
                />
                <p className="text-[10px] text-neutral-400 mt-0.5 sm:mt-1">Express expressway routing</p>
              </div>

              {/* Date & Flight */}
              <div className="relative border border-neutral-200 rounded-lg p-2.5 sm:p-3 hover:border-[#d66b44] transition-colors group">
                <label className="flex items-center gap-1.5 text-[10px] font-bold text-neutral-500 uppercase tracking-wider mb-0.5 sm:mb-1">
                  <Calendar className="w-3 h-3 text-[#d66b44]" /> Date & Flight No.
                </label>
                <div className="flex gap-2">
                  <input 
                    type="date" 
                    className="w-1/2 bg-transparent text-sm font-semibold text-[#2b3524] outline-none"
                    onChange={(e) => setFormData({...formData, date: e.target.value})}
                  />
                  <input 
                    type="text" 
                    placeholder="KQ 101" 
                    className="w-1/2 bg-transparent text-sm font-semibold text-[#2b3524] placeholder:text-[#2b3524]/60 outline-none"
                    onChange={(e) => setFormData({...formData, flight: e.target.value})}
                  />
                </div>
                <p className="text-[10px] text-neutral-400 mt-0.5 sm:mt-1">Free 90-minute customs buffer</p>
              </div>

              {/* Guests & Luggage */}
              <div className="relative border border-neutral-200 rounded-lg p-2.5 sm:p-3 hover:border-[#d66b44] transition-colors group cursor-text">
                <label className="flex items-center gap-1.5 text-[10px] font-bold text-neutral-500 uppercase tracking-wider mb-0.5 sm:mb-1">
                  <Users className="w-3 h-3 text-[#d66b44]" /> Guests & Luggage
                </label>
                <div className="flex items-center text-sm font-semibold text-[#2b3524]">
                  <select className="bg-transparent outline-none appearance-none cursor-pointer pr-2" defaultValue="2" onChange={(e) => setFormData({...formData, guests: e.target.value})}>
                    <option value="1">1 Guest</option>
                    <option value="2">2 Guests</option>
                    <option value="3">3 Guests</option>
                    <option value="4">4 Guests</option>
                    <option value="5+">5+ Guests</option>
                  </select>
                  <span className="text-neutral-300 mx-2">|</span>
                  <select className="bg-transparent outline-none appearance-none cursor-pointer" defaultValue="4" onChange={(e) => setFormData({...formData, luggage: e.target.value})}>
                    <option value="1">1 Bag</option>
                    <option value="2">2 Bags</option>
                    <option value="4">4 Safari Duffels</option>
                    <option value="5+">5+ Bags</option>
                  </select>
                </div>
                <p className="text-[10px] text-neutral-400 mt-0.5 sm:mt-1">+ Standard Size Speciality</p>
              </div>
            </>
          )}

          {/* -------------------- SELF-DRIVE FIELDS -------------------- */}
          {activeTab === "self-drive" && (
            <>
              {/* Pickup Location */}
              <div className="relative border border-neutral-200 rounded-lg p-2.5 sm:p-3 hover:border-[#d66b44] transition-colors group cursor-text">
                <label className="flex items-center gap-1.5 text-[10px] font-bold text-neutral-500 uppercase tracking-wider mb-0.5 sm:mb-1">
                  <MapPin className="w-3 h-3 text-[#d66b44]" /> Starting Location
                </label>
                <select 
                  value={formData.pickupLocation}
                  className="w-full bg-white text-sm font-semibold text-[#2b3524] outline-none cursor-pointer"
                  onChange={(e) => setFormData({...formData, pickupLocation: e.target.value})}
                >
                  {kenyaPickupLocations.map((loc) => (
                    <option key={loc} value={loc} className="bg-white text-[#2b3524]">{loc}</option>
                  ))}
                  <option value={CUSTOM_LOCATION_OPTION} className="bg-white text-[#2b3524]">{CUSTOM_LOCATION_OPTION}</option>
                </select>
                {formData.pickupLocation === CUSTOM_LOCATION_OPTION ? (
                  <input
                    type="text"
                    placeholder="Type town, hotel, or address..."
                    value={formData.customPickupLocation}
                    onChange={(e) => setFormData({...formData, customPickupLocation: e.target.value})}
                    className="mt-1.5 w-full border-t border-neutral-200 pt-1.5 bg-transparent text-xs font-medium text-[#2b3524] placeholder:text-neutral-400 outline-none"
                  />
                ) : (
                  <p className="text-[10px] text-neutral-400 mt-0.5 sm:mt-1">Select across Kenya or type custom</p>
                )}
              </div>

              {/* Vehicle Type */}
              <div className="relative border border-neutral-200 rounded-lg p-2.5 sm:p-3 hover:border-[#d66b44] transition-colors group cursor-text">
                <label className="flex items-center gap-1.5 text-[10px] font-bold text-neutral-500 uppercase tracking-wider mb-0.5 sm:mb-1">
                  <Car className="w-3 h-3 text-[#d66b44]" /> Vehicle Preference
                </label>
                <select 
                  className="w-full bg-transparent text-sm font-semibold text-[#2b3524] outline-none appearance-none cursor-pointer"
                  onChange={(e) => setFormData({...formData, vehicle: e.target.value})}
                >
                  <option>Safari 4x4 Cruiser</option>
                  <option>Executive SUV (Prado)</option>
                  <option>Family Minivan</option>
                  <option>Economy Sedan</option>
                </select>
                <p className="text-[10px] text-neutral-400 mt-0.5 sm:mt-1">Fully serviced & insured</p>
              </div>

              {/* Dates */}
              <div className="relative border border-neutral-200 rounded-lg p-2.5 sm:p-3 hover:border-[#d66b44] transition-colors group">
                <label className="flex items-center gap-1.5 text-[10px] font-bold text-neutral-500 uppercase tracking-wider mb-0.5 sm:mb-1">
                  <Calendar className="w-3 h-3 text-[#d66b44]" /> Rental Dates
                </label>
                <div className="flex gap-2 items-center">
                  <input 
                    type="date" 
                    className="w-[45%] bg-transparent text-[13px] font-semibold text-[#2b3524] outline-none"
                    onChange={(e) => setFormData({...formData, date: e.target.value})}
                  />
                  <span className="text-neutral-300 w-[10%] text-center">to</span>
                  <input 
                    type="date" 
                    className="w-[45%] bg-transparent text-[13px] font-semibold text-[#2b3524] outline-none"
                    onChange={(e) => setFormData({...formData, endDate: e.target.value})}
                  />
                </div>
                <p className="text-[10px] text-neutral-400 mt-0.5 sm:mt-1">Unlimited mileage available</p>
              </div>

              {/* Delivery */}
              <div className="relative border border-neutral-200 rounded-lg p-2.5 sm:p-3 hover:border-[#d66b44] transition-colors group cursor-text">
                <label className="flex items-center gap-1.5 text-[10px] font-bold text-neutral-500 uppercase tracking-wider mb-0.5 sm:mb-1">
                  <CheckCircle2 className="w-3 h-3 text-[#d66b44]" /> Delivery Option
                </label>
                <select 
                  className="w-full bg-transparent text-sm font-semibold text-[#2b3524] outline-none appearance-none cursor-pointer"
                  onChange={(e) => setFormData({...formData, delivery: e.target.value})}
                >
                  <option>Self-Pickup (Office)</option>
                  <option>Deliver to My Hotel</option>
                  <option>Deliver to Airport</option>
                  <option>Deliver Outside Nairobi (Custom Location)</option>
                </select>
                <p className="text-[10px] text-neutral-400 mt-0.5 sm:mt-1">Convenient handover</p>
              </div>
            </>
          )}

          {/* -------------------- CHAUFFEUR FIELDS -------------------- */}
          {activeTab === "chauffeur" && (
            <>
              {/* Pickup Location */}
              <div className="relative border border-neutral-200 rounded-lg p-2.5 sm:p-3 hover:border-[#d66b44] transition-colors group cursor-text">
                <label className="flex items-center gap-1.5 text-[10px] font-bold text-neutral-500 uppercase tracking-wider mb-0.5 sm:mb-1">
                  <MapPin className="w-3 h-3 text-[#d66b44]" /> Pickup Location
                </label>
                <select 
                  value={formData.pickupLocation}
                  className="w-full bg-white text-sm font-semibold text-[#2b3524] outline-none cursor-pointer"
                  onChange={(e) => setFormData({...formData, pickupLocation: e.target.value})}
                >
                  {kenyaPickupLocations.map((loc) => (
                    <option key={loc} value={loc} className="bg-white text-[#2b3524]">{loc}</option>
                  ))}
                  <option value={CUSTOM_LOCATION_OPTION} className="bg-white text-[#2b3524]">{CUSTOM_LOCATION_OPTION}</option>
                </select>
                {formData.pickupLocation === CUSTOM_LOCATION_OPTION ? (
                  <input
                    type="text"
                    placeholder="Type town, hotel, or address..."
                    value={formData.customPickupLocation}
                    onChange={(e) => setFormData({...formData, customPickupLocation: e.target.value})}
                    className="mt-1.5 w-full border-t border-neutral-200 pt-1.5 bg-transparent text-xs font-medium text-[#2b3524] placeholder:text-neutral-400 outline-none"
                  />
                ) : (
                  <p className="text-[10px] text-neutral-400 mt-0.5 sm:mt-1">Select across Kenya or type custom</p>
                )}
              </div>

              {/* Vehicle Type */}
              <div className="relative border border-neutral-200 rounded-lg p-2.5 sm:p-3 hover:border-[#d66b44] transition-colors group cursor-text">
                <label className="flex items-center gap-1.5 text-[10px] font-bold text-neutral-500 uppercase tracking-wider mb-0.5 sm:mb-1">
                  <Car className="w-3 h-3 text-[#d66b44]" /> Vehicle Preference
                </label>
                <select 
                  className="w-full bg-transparent text-sm font-semibold text-[#2b3524] outline-none appearance-none cursor-pointer"
                  onChange={(e) => setFormData({...formData, vehicle: e.target.value})}
                >
                  <option>Custom Safari 4x4 Cruiser</option>
                  <option>VIP Executive SUV</option>
                  <option>Spacious Safari Minivan</option>
                </select>
                <p className="text-[10px] text-neutral-400 mt-0.5 sm:mt-1">Expert driver-guide assigned</p>
              </div>

              {/* Dates */}
              <div className="relative border border-neutral-200 rounded-lg p-2.5 sm:p-3 hover:border-[#d66b44] transition-colors group">
                <label className="flex items-center gap-1.5 text-[10px] font-bold text-neutral-500 uppercase tracking-wider mb-0.5 sm:mb-1">
                  <Calendar className="w-3 h-3 text-[#d66b44]" /> Safari / Tour Dates
                </label>
                <div className="flex gap-2 items-center">
                  <input 
                    type="date" 
                    className="w-[45%] bg-transparent text-[13px] font-semibold text-[#2b3524] outline-none"
                    onChange={(e) => setFormData({...formData, date: e.target.value})}
                  />
                  <span className="text-neutral-300 w-[10%] text-center">to</span>
                  <input 
                    type="date" 
                    className="w-[45%] bg-transparent text-[13px] font-semibold text-[#2b3524] outline-none"
                    onChange={(e) => setFormData({...formData, endDate: e.target.value})}
                  />
                </div>
                <p className="text-[10px] text-neutral-400 mt-0.5 sm:mt-1">Full day / Multi-day</p>
              </div>

              {/* Itinerary */}
              <div className="relative border border-neutral-200 rounded-lg p-2.5 sm:p-3 hover:border-[#d66b44] transition-colors group cursor-text">
                <label className="flex items-center gap-1.5 text-[10px] font-bold text-neutral-500 uppercase tracking-wider mb-0.5 sm:mb-1">
                  <Navigation className="w-3 h-3 text-[#d66b44]" /> Intended Route / Parks
                </label>
                <input 
                  type="text" 
                  placeholder="e.g. Masai Mara, Amboseli" 
                  className="w-full bg-transparent text-sm font-semibold text-[#2b3524] placeholder:text-[#2b3524]/60 outline-none"
                  onChange={(e) => setFormData({...formData, itinerary: e.target.value})}
                />
                <p className="text-[10px] text-neutral-400 mt-0.5 sm:mt-1">We can help you plan!</p>
              </div>
            </>
          )}

        </div>

        {/* Bottom Action Bar */}
        <div className="mt-4 sm:mt-8 pt-3.5 sm:pt-6 border-t border-neutral-100 flex flex-col md:flex-row items-start md:items-center justify-between gap-3.5 sm:gap-6">
          
          {/* Status / Notice */}
          <div className="flex items-start gap-3 sm:gap-4 max-w-lg w-full">
            <div className="hidden sm:flex w-10 h-10 rounded-full bg-[#f7f5f0] items-center justify-center shrink-0 border border-neutral-200">
              <span className="w-4 h-4 rounded-full bg-[#d66b44]"></span>
            </div>
            <div className="w-full">
              {activeTab === "airport" ? (
                <>
                  <div className="flex items-baseline justify-between sm:justify-start gap-2 flex-wrap">
                    <span className="text-[11px] sm:text-xs font-bold text-neutral-500 uppercase tracking-wider sm:tracking-widest">Price Estimate:</span>
                    <span className="text-base sm:text-lg font-serif font-bold text-[#2b3524]">{minPrice.symbol}{minPrice.amount} - {maxPrice.symbol}{maxPrice.amount}</span>
                    <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200/60">Flat Rate</span>
                  </div>
                  <p className="text-[10px] sm:text-xs text-neutral-500 mt-0.5 sm:mt-1 leading-snug sm:leading-relaxed">
                    Includes inside-terminal meet & greet, parking, tolls & luggage assistance. No hidden extras.
                  </p>
                </>
              ) : activeTab === "self-drive" ? (
                <>
                  <div className="flex items-baseline justify-between sm:justify-start gap-2 flex-wrap">
                    <span className="text-[11px] sm:text-xs font-bold text-neutral-500 uppercase tracking-wider sm:tracking-widest">Self-Drive Fleet:</span>
                    <span className="text-base sm:text-lg font-serif font-bold text-[#2b3524]">Check Fleet Section</span>
                  </div>
                  <p className="text-[10px] sm:text-xs text-neutral-500 mt-0.5 sm:mt-1 leading-snug sm:leading-relaxed">
                    View fleet below for daily rates. Comprehensive insurance and 24/7 roadside assistance included. For deliveries outside Nairobi, round-trip fuel and a distance-based driver fee are calculated and confirmed after booking.
                  </p>
                </>
              ) : (
                <>
                  <div className="flex items-baseline justify-between sm:justify-start gap-2 flex-wrap">
                    <span className="text-[11px] sm:text-xs font-bold text-neutral-500 uppercase tracking-wider sm:tracking-widest">Bespoke Safari:</span>
                    <span className="text-base sm:text-lg font-serif font-bold text-[#2b3524]">Custom Quote</span>
                  </div>
                  <p className="text-[10px] sm:text-xs text-neutral-500 mt-0.5 sm:mt-1 leading-snug sm:leading-relaxed">
                    Chauffeur & guide rates depend on itinerary. For pickups outside Nairobi, round-trip fuel and a distance-based driver fee are calculated and confirmed after booking.
                  </p>
                </>
              )}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-row w-full md:w-auto gap-2 sm:gap-3 shrink-0">
            <button 
              onClick={handleWhatsApp}
              className="flex-1 md:flex-none flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-6 py-3 sm:py-3.5 bg-[#25D366] hover:bg-[#1ebd5b] text-white text-xs sm:text-sm font-bold tracking-wide rounded transition-all shadow-md shadow-[#25D366]/20 active:scale-[0.98]"
            >
              <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
              <span>Reserve via WhatsApp</span>
            </button>
            <a 
              href={`mailto:${siteConfig.email}`}
              className="flex-none flex items-center justify-center gap-1.5 px-3 sm:px-6 py-3 sm:py-3.5 bg-white border border-neutral-200 hover:border-neutral-300 hover:bg-neutral-50 text-[#2b3524] text-xs sm:text-sm font-bold tracking-wide rounded transition-all active:scale-[0.98]"
            >
              <Mail className="w-4 h-4 text-neutral-400 shrink-0" />
              <span>Email</span>
            </a>
          </div>

        </div>

      </div>
    </div>
  );
}
