import React, { useState, useMemo } from 'react';
import { InquiryRequest, CostEstimateInput } from '../types';
import { 
  Calculator, Send, CheckCircle2, Building2, MapPin, DollarSign, Calendar, HardHat, FileText, Sparkles, Phone, Mail 
} from 'lucide-react';

interface InquirySectionProps {
  initialService?: string;
  onAddInquiry: (inquiry: InquiryRequest) => void;
}

export const InquirySection: React.FC<InquirySectionProps> = ({
  initialService = '',
  onAddInquiry,
}) => {
  // Calculator State
  const [calcInput, setCalcInput] = useState<CostEstimateInput>({
    projectType: 'commercial',
    areaSqFt: 15000,
    floors: 4,
    finishQuality: 'executive' as any,
    includesInteriorFitout: true,
    includesLandscape: false,
    locationAccess: 'urban',
  });

  // Calculate Cost
  const costCalculation = useMemo(() => {
    let baseRatePerSqFt = 75; // USD base
    if (calcInput.projectType === 'residential') baseRatePerSqFt = 90;
    if (calcInput.projectType === 'industrial') baseRatePerSqFt = 55;
    if (calcInput.projectType === 'renovation') baseRatePerSqFt = 65;
    if (calcInput.projectType === 'civil') baseRatePerSqFt = 80;

    // Finish multiplier
    let finishMultiplier = 1.0;
    if (calcInput.finishQuality === 'executive' as any) finishMultiplier = 1.25;
    if (calcInput.finishQuality === 'luxury' as any) finishMultiplier = 1.65;

    // Floor factor
    const floorFactor = 1 + (calcInput.floors - 1) * 0.04;

    const rate = baseRatePerSqFt * finishMultiplier * floorFactor;
    let baseCost = calcInput.areaSqFt * rate;

    if (calcInput.includesInteriorFitout) baseCost += calcInput.areaSqFt * 20;
    if (calcInput.includesLandscape) baseCost += calcInput.areaSqFt * 5;

    const minCost = Math.round(baseCost * 0.92);
    const maxCost = Math.round(baseCost * 1.12);

    // Duration calculation
    const baseMonths = Math.ceil(Math.sqrt(calcInput.areaSqFt) / 8) + (calcInput.floors * 0.8);
    const durationMonths = Math.max(4, Math.round(baseMonths));

    // Material estimation approximations
    const approxConcreteM3 = Math.round((calcInput.areaSqFt * 0.12)); // m3
    const approxRebarTons = Math.round(approxConcreteM3 * 0.1); // tons

    return {
      minCost,
      maxCost,
      durationMonths,
      approxConcreteM3,
      approxRebarTons,
    };
  }, [calcInput]);

  // Form State
  const [fullName, setFullName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [serviceType, setServiceType] = useState(initialService || 'Commercial & High-Rise Building');
  const [location, setLocation] = useState('Nairobi, Kenya');
  const [preferredDate, setPreferredDate] = useState('Q3 2026');
  const [details, setDetails] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submittedRefId, setSubmittedRefId] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email || !phone) return;

    const refId = 'CNT-' + Math.floor(100000 + Math.random() * 900000);

    const newInquiry: InquiryRequest = {
      id: refId,
      createdAt: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      fullName,
      companyName,
      email,
      phone,
      serviceType,
      projectType: calcInput.projectType,
      location,
      estimatedBudget: `$${costCalculation.minCost.toLocaleString()} - $${costCalculation.maxCost.toLocaleString()}`,
      estimatedAreaSqFt: calcInput.areaSqFt,
      finishLevel: calcInput.finishQuality,
      preferredStartDate: preferredDate,
      details: details || `Inquiry for ${serviceType} project around ${location} with estimated ${calcInput.areaSqFt} sq. ft area.`,
      status: 'Submitted',
      calculatedCostRange: { min: costCalculation.minCost, max: costCalculation.maxCost },
      calculatedMonths: costCalculation.durationMonths,
    };

    onAddInquiry(newInquiry);
    setSubmittedRefId(refId);
    setIsSubmitted(true);
  };

  return (
    <section id="inquiry" className="py-16 bg-slate-50 text-slate-800 border-t border-slate-200 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <h3 className="text-xs font-black uppercase tracking-widest text-orange-500">Smart Estimator & Inquiry</h3>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            PROJECT INQUIRY & COST CALCULATOR
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Obtain an immediate indicative budget & structural duration estimate, or submit your architectural specifications directly to our engineering division.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Interactive Cost Estimator Tool (Left 5 Cols) */}
          <div className="lg:col-span-5 bg-white p-6 sm:p-7 rounded-xl border border-slate-200 shadow-sm space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2 text-slate-900 font-bold text-base">
                <Calculator className="w-5 h-5 text-orange-500" />
                <span>Instant Cost Estimator</span>
              </div>
              <span className="text-[10px] font-mono text-slate-500 bg-slate-100 px-2 py-0.5 rounded border border-slate-200 font-semibold">
                2026 BOQ Rates
              </span>
            </div>

            {/* Inputs */}
            <div className="space-y-4 text-xs">
              {/* Project Type */}
              <div>
                <label className="block text-slate-700 font-semibold mb-1">Development Category</label>
                <select
                  value={calcInput.projectType}
                  onChange={(e) => setCalcInput({ ...calcInput, projectType: e.target.value as any })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-slate-800 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 font-medium"
                >
                  <option value="commercial">Commercial Office & High-Rise Tower</option>
                  <option value="residential">Luxury Residential & Villa Estate</option>
                  <option value="industrial">Warehousing & Logistics Park</option>
                  <option value="renovation">Renovation & Structural Retrofitting</option>
                  <option value="civil">Heavy Civil & Infrastructure</option>
                </select>
              </div>

              {/* Area Slider */}
              <div>
                <div className="flex justify-between font-semibold text-slate-700 mb-1">
                  <span>Built Floor Area (Sq. Ft)</span>
                  <span className="text-orange-600 font-mono font-bold">{calcInput.areaSqFt.toLocaleString()} sq. ft</span>
                </div>
                <input
                  type="range"
                  min="1000"
                  max="150000"
                  step="1000"
                  value={calcInput.areaSqFt}
                  onChange={(e) => setCalcInput({ ...calcInput, areaSqFt: Number(e.target.value) })}
                  className="w-full accent-orange-500 cursor-pointer"
                />
              </div>

              {/* Floors Slider */}
              <div>
                <div className="flex justify-between font-semibold text-slate-700 mb-1">
                  <span>Number of Storeys / Floors</span>
                  <span className="text-orange-600 font-mono font-bold">{calcInput.floors} Storeys</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="20"
                  step="1"
                  value={calcInput.floors}
                  onChange={(e) => setCalcInput({ ...calcInput, floors: Number(e.target.value) })}
                  className="w-full accent-orange-500 cursor-pointer"
                />
              </div>

              {/* Finish Quality */}
              <div>
                <label className="block text-slate-700 font-semibold mb-1">Finish Specification Level</label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setCalcInput({ ...calcInput, finishQuality: 'standard' as any })}
                    className={`py-1.5 rounded-lg text-center font-bold transition-all cursor-pointer ${
                      calcInput.finishQuality === 'standard' as any 
                        ? 'bg-orange-500 text-white shadow-sm' 
                        : 'bg-slate-100 text-slate-600 border border-slate-200 hover:bg-slate-200'
                    }`}
                  >
                    Standard
                  </button>
                  <button
                    type="button"
                    onClick={() => setCalcInput({ ...calcInput, finishQuality: 'executive' as any })}
                    className={`py-1.5 rounded-lg text-center font-bold transition-all cursor-pointer ${
                      calcInput.finishQuality === 'executive' as any 
                        ? 'bg-orange-500 text-white shadow-sm' 
                        : 'bg-slate-100 text-slate-600 border border-slate-200 hover:bg-slate-200'
                    }`}
                  >
                    Executive
                  </button>
                  <button
                    type="button"
                    onClick={() => setCalcInput({ ...calcInput, finishQuality: 'luxury' as any })}
                    className={`py-1.5 rounded-lg text-center font-bold transition-all cursor-pointer ${
                      calcInput.finishQuality === 'luxury' as any 
                        ? 'bg-orange-500 text-white shadow-sm' 
                        : 'bg-slate-100 text-slate-600 border border-slate-200 hover:bg-slate-200'
                    }`}
                  >
                    Luxury
                  </button>
                </div>
              </div>

              {/* Checkboxes */}
              <div className="space-y-2 pt-2 border-t border-slate-100">
                <label className="flex items-center gap-2 cursor-pointer text-slate-700 font-medium">
                  <input
                    type="checkbox"
                    checked={calcInput.includesInteriorFitout}
                    onChange={(e) => setCalcInput({ ...calcInput, includesInteriorFitout: e.target.checked })}
                    className="accent-orange-500"
                  />
                  <span>Include Turnkey Interior Fitout & MEP</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer text-slate-700 font-medium">
                  <input
                    type="checkbox"
                    checked={calcInput.includesLandscape}
                    onChange={(e) => setCalcInput({ ...calcInput, includesLandscape: e.target.checked })}
                    className="accent-orange-500"
                  />
                  <span>Include Exterior Landscaping & Paving</span>
                </label>
              </div>
            </div>

            {/* Live Calculation Output Card */}
            <div className="bg-slate-900 p-5 rounded-xl border border-slate-800 text-white space-y-2.5">
              <span className="text-[10px] font-mono uppercase tracking-wider text-orange-400 font-bold block">
                Indicative Project Estimate
              </span>

              <div className="text-2xl sm:text-3xl font-black text-white font-mono tracking-tight">
                ${costCalculation.minCost.toLocaleString()} - ${costCalculation.maxCost.toLocaleString()}
              </div>

              <div className="grid grid-cols-2 gap-2 text-[11px] font-mono text-slate-300 pt-2 border-t border-slate-800">
                <div>
                  <span className="text-slate-400 block">Est. Duration:</span>
                  <span className="font-bold text-orange-400">{costCalculation.durationMonths} Months</span>
                </div>
                <div>
                  <span className="text-slate-400 block">Est. Concrete:</span>
                  <span className="font-bold text-orange-400">~{costCalculation.approxConcreteM3} m³ C40</span>
                </div>
              </div>

              <p className="text-[10px] text-slate-400 italic">
                *Estimates are indicative based on regional BOQ averages. Final contracts depend on site soil surveys and structural drawings.
              </p>
            </div>
          </div>

          {/* Official Inquiry Form (Right 7 Cols) */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-7 rounded-xl border-t-4 border-orange-500 border-x border-b border-slate-200 shadow-xl space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-orange-500" />
                  <span>Official Project Inquiry & Consultation</span>
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">Direct response from our Engineering & Quantity Surveying division</p>
              </div>
            </div>

            {isSubmitted ? (
              <div className="p-8 text-center space-y-4 bg-slate-50 rounded-xl border border-emerald-200 animate-in zoom-in duration-300">
                <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto border border-emerald-200">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <h4 className="text-2xl font-black text-slate-900">INQUIRY SUBMITTED!</h4>
                <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto">
                  Thank you, <strong className="text-slate-900">{fullName}</strong>. Your project inquiry has been received under Reference ID <span className="font-mono text-orange-600 font-bold">#{submittedRefId}</span>.
                </p>
                <div className="p-4 bg-white rounded-lg border border-slate-200 text-xs text-slate-700 font-mono space-y-1">
                  <p>Estimated Budget Range: ${costCalculation.minCost.toLocaleString()} - ${costCalculation.maxCost.toLocaleString()}</p>
                  <p>Service Division: {serviceType}</p>
                </div>
                <p className="text-xs text-orange-600 font-semibold">
                  A Canton Lead Engineer will review your parameters and contact you via {phone} or {email} within 24 hours.
                </p>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="px-5 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-bold transition-all cursor-pointer"
                >
                  Submit Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
                {/* Name & Company */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-slate-700 font-semibold mb-1">Full Name *</label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Eng. David Mugo"
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-slate-800 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-700 font-semibold mb-1">Company / Organization</label>
                    <input
                      type="text"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      placeholder="e.g. Apex Real Estate Holdings"
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-slate-800 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500"
                    />
                  </div>
                </div>

                {/* Email & Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-slate-700 font-semibold mb-1">Email Address *</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. david@apexcapital.co.ke"
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-slate-800 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-700 font-semibold mb-1">Phone Number *</label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. +254 712 345 678"
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-slate-800 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500"
                    />
                  </div>
                </div>

                {/* Service Division & Location */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-slate-700 font-semibold mb-1">Service Division Required</label>
                    <select
                      value={serviceType}
                      onChange={(e) => setServiceType(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-slate-800 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 font-medium"
                    >
                      <option value="Commercial & High-Rise Building">Commercial & High-Rise Building</option>
                      <option value="Luxury Residential & Housing Estates">Luxury Residential & Housing Estates</option>
                      <option value="Civil & Infrastructure Engineering">Civil & Infrastructure Engineering</option>
                      <option value="Renovation & Structural Retrofitting">Renovation & Structural Retrofitting</option>
                      <option value="Project Management & Consultancy">Project Management & Consultancy</option>
                      <option value="Architectural Design & Interior Fit-outs">Architectural Design & Interior Fit-outs</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-slate-700 font-semibold mb-1">Project Site Location</label>
                    <input
                      type="text"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="e.g. Upper Hill, Nairobi or Mombasa Road"
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-slate-800 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500"
                    />
                  </div>
                </div>

                {/* Details */}
                <div>
                  <label className="block text-slate-700 font-semibold mb-1">
                    Project Scope & Structural Requirements
                  </label>
                  <textarea
                    rows={3}
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder="Describe plot details, soil conditions, structural scope, or specific finishing preferences..."
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-slate-800 focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 resize-none"
                  />
                </div>

                {/* Submit CTA */}
                <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-2 text-slate-500 text-[11px]">
                    <HardHat className="w-4 h-4 text-orange-500 shrink-0" />
                    <span>Free site audit & BOQ review for qualified developers</span>
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto px-6 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-wider rounded-md shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Send className="w-4 h-4 text-orange-400" />
                    <span>Submit Project Inquiry</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
