import { useState } from 'react';
import { FileText, Globe, Layers, MapPin, ScanSearch } from 'lucide-react';

interface ProjectMockupPreviewProps {
  projectId: string;
}

export function ProjectMockupPreview({ projectId }: ProjectMockupPreviewProps) {
  const [geoPromptIdx, setGeoPromptIdx] = useState(0);
  const [grievanceLang, setGrievanceLang] = useState<'EN' | 'HI'>('EN');

  if (projectId === 'geolens-ai') {
    const prompts = [
      {
        query: 'Identify structural changes across the northern corridor.',
        pipeline: 'Transformers VLM → Change Detection Head → FastAPI JSON',
        output: 'Highlights temporal land-cover delta zones and structural footprints.',
      },
      {
        query: 'Detect transport links and primary built-up clusters.',
        pipeline: 'PyTorch Vision Encoder → Object Detection → Spatial Overlay',
        output: 'Returns bounding detections paired with natural-language summary.',
      },
    ];
    const active = prompts[geoPromptIdx];

    return (
      <div className="rounded-xl border border-border bg-[#0A0D13] p-5 text-[#F4EFE6]">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#293142] pb-3">
          <div className="flex items-center gap-2 font-mono text-[11px] text-[#C8A27A]">
            <ScanSearch className="h-3.5 w-3.5" />
            <span>GeoLens-AI · Query Workbench</span>
          </div>
          <span className="rounded-full border border-[#6E8FA6]/40 bg-[#111621] px-2.5 py-0.5 font-mono text-[10px] text-[#6E8FA6]">
            Illustrative UI Mockup (Not a live screenshot)
          </span>
        </div>

        <div className="grid gap-4 md:grid-cols-12">
          <div className="rounded-lg border border-[#293142] bg-[#111621] p-4 md:col-span-5">
            <div className="font-mono text-[10px] uppercase tracking-wider text-[#939BAA]">
              Satellite Frame Viewport
            </div>
            <div className="relative mt-3 flex aspect-[4/3] items-center justify-center overflow-hidden rounded border border-[#C8A27A]/30 bg-[#07090E]">
              <svg viewBox="0 0 240 180" className="h-full w-full" aria-hidden="true">
                <path d="M0 45H240M0 90H240M0 135H240M60 0V180M120 0V180M180 0V180" stroke="#293142" strokeWidth="0.7" />
                <path d="M20 130C60 110 95 60 140 75C180 88 205 55 225 40" stroke="#6E8FA6" strokeWidth="1.5" fill="none" />
                <rect x={geoPromptIdx === 0 ? 74 : 118} y={geoPromptIdx === 0 ? 48 : 66} width="56" height="44" stroke="#C8A27A" strokeWidth="1.4" strokeDasharray="4 3" fill="#C8A27A" fillOpacity="0.08" />
                <circle cx="120" cy="90" r="34" stroke="#C8A27A" strokeOpacity="0.45" strokeWidth="1" fill="none" />
              </svg>
              <span className="absolute bottom-2 left-2 rounded bg-[#0B0E14]/85 px-2 py-0.5 font-mono text-[10px] text-[#C8A27A]">
                ROI Frame · Concept
              </span>
            </div>
          </div>

          <div className="flex flex-col justify-between space-y-3 md:col-span-7">
            <div className="rounded-lg border border-[#293142] bg-[#111621] p-4">
              <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-[#939BAA]">
                Sample Natural-Language Prompts
              </div>
              <div className="flex flex-wrap gap-2">
                {prompts.map((item, idx) => (
                  <button
                    key={item.query}
                    type="button"
                    onClick={() => setGeoPromptIdx(idx)}
                    className={`rounded border px-2.5 py-1 text-left font-mono text-[11px] transition-colors ${
                      geoPromptIdx === idx
                        ? 'border-[#C8A27A] bg-[#221D18] text-[#F4EFE6]'
                        : 'border-[#293142] bg-[#0B0E14] text-[#939BAA] hover:text-[#F4EFE6]'
                    }`}
                  >
                    Prompt 0{idx + 1}
                  </button>
                ))}
              </div>
              <p className="mt-3 rounded border border-[#293142] bg-[#0B0E14] px-3 py-2 font-mono text-xs text-[#F4EFE6]">
                &gt; {active.query}
              </p>
            </div>

            <div className="rounded-lg border border-[#293142] bg-[#111621] p-4">
              <div className="font-mono text-[10px] uppercase tracking-wider text-[#6E8FA6]">
                {active.pipeline}
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#D4CEC4]">
                {active.output}
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (projectId === 'jan-adhikar') {
    return (
      <div className="rounded-xl border border-border bg-[#0A0D13] p-5 text-[#F4EFE6]">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#293142] pb-3">
          <div className="flex items-center gap-2 font-mono text-[11px] text-[#C8A27A]">
            <Globe className="h-3.5 w-3.5" />
            <span>Jan Adhikar · Grievance Triage &amp; Audit Concept</span>
          </div>
          <span className="rounded-full border border-[#6E8FA6]/40 bg-[#111621] px-2.5 py-0.5 font-mono text-[10px] text-[#6E8FA6]">
            Illustrative UI Mockup (Not a live screenshot)
          </span>
        </div>

        <div className="grid gap-4 md:grid-cols-12">
          <div className="rounded-lg border border-[#293142] bg-[#111621] p-4 md:col-span-6">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-wider text-[#939BAA]">
                Multilingual Intake
              </span>
              <div className="inline-flex rounded border border-[#293142] bg-[#0B0E14] p-0.5 font-mono text-[10px]">
                <button
                  type="button"
                  onClick={() => setGrievanceLang('EN')}
                  className={`rounded px-2 py-0.5 ${
                    grievanceLang === 'EN' ? 'bg-[#C8A27A] text-[#0B0E14]' : 'text-[#939BAA]'
                  }`}
                >
                  EN
                </button>
                <button
                  type="button"
                  onClick={() => setGrievanceLang('HI')}
                  className={`rounded px-2 py-0.5 ${
                    grievanceLang === 'HI' ? 'bg-[#C8A27A] text-[#0B0E14]' : 'text-[#939BAA]'
                  }`}
                >
                  HI
                </button>
              </div>
            </div>

            <div className="mt-3 rounded border border-[#293142] bg-[#0B0E14] p-3 text-xs text-[#D4CEC4]">
              {grievanceLang === 'EN'
                ? 'Sample Input: "Main street water pipeline leakage near Ward 12 since yesterday."'
                : 'Sample Input (Hindi): "वार्ड 12 के पास मुख्य सड़क पर कल से पानी की पाइपलाइन लीक हो रही है।"'}
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2 font-mono text-[11px]">
              <div className="rounded border border-[#293142] bg-[#0B0E14] p-2.5">
                <div className="text-[10px] text-[#939BAA]">IndicBERT Class</div>
                <div className="mt-0.5 text-[#C8A27A]">Water Supply</div>
              </div>
              <div className="rounded border border-[#293142] bg-[#0B0E14] p-2.5">
                <div className="text-[10px] text-[#939BAA]">Priority Route</div>
                <div className="mt-0.5 text-[#6E8FA6]">Municipal Dept.</div>
              </div>
            </div>
          </div>

          <div className="rounded-lg border border-[#293142] bg-[#111621] p-4 md:col-span-6">
            <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-[#939BAA]">
              <MapPin className="h-3.5 w-3.5 text-[#C8A27A]" />
              <span>Geospatial Heatmap &amp; Hyperledger Ledger</span>
            </div>
            <div className="mt-3 grid grid-cols-4 gap-1.5 rounded border border-[#293142] bg-[#0B0E14] p-3">
              {[0.15, 0.45, 0.2, 0.1, 0.3, 0.75, 0.55, 0.2, 0.1, 0.4, 0.65, 0.3].map(
                (opacity, idx) => (
                  <div
                    key={idx}
                    className="h-6 rounded-sm border border-[#293142]"
                    style={{ backgroundColor: `rgba(200, 162, 122, ${opacity})` }}
                  />
                )
              )}
            </div>
            <div className="mt-3 flex items-center justify-between font-mono text-[11px] text-[#939BAA]">
              <span>Audit Trail: Hyperledger Fabric</span>
              <span className="text-[#C8A27A]">Status Logged</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-border bg-[#0A0D13] p-5 text-[#F4EFE6]">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#293142] pb-3">
        <div className="flex items-center gap-2 font-mono text-[11px] text-[#C8A27A]">
          <FileText className="h-3.5 w-3.5" />
          <span>StudentInsight · PDF Extraction &amp; Analytics Concept</span>
        </div>
        <span className="rounded-full border border-[#6E8FA6]/40 bg-[#111621] px-2.5 py-0.5 font-mono text-[10px] text-[#6E8FA6]">
          Illustrative UI Mockup (Not a live screenshot)
        </span>
      </div>

      <div className="grid gap-4 md:grid-cols-12">
        <div className="rounded-lg border border-[#293142] bg-[#111621] p-4 md:col-span-5">
          <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-[#939BAA]">
            <Layers className="h-3.5 w-3.5 text-[#C8A27A]" />
            <span>Marksheet PDF Parser</span>
          </div>
          <div className="mt-3 space-y-2 font-mono text-[11px]">
            <div className="rounded border border-[#293142] bg-[#0B0E14] px-3 py-2 text-[#D4CEC4]">
              1. Upload Semester Marksheet (.pdf)
            </div>
            <div className="rounded border border-[#C8A27A]/40 bg-[#221D18] px-3 py-2 text-[#F4EFE6]">
              2. Extract Subject Codes &amp; Marks
            </div>
            <div className="rounded border border-[#293142] bg-[#0B0E14] px-3 py-2 text-[#6E8FA6]">
              3. Store in SQLite via FastAPI
            </div>
          </div>
        </div>

        <div className="rounded-lg border border-[#293142] bg-[#111621] p-4 md:col-span-7">
          <div className="font-mono text-[10px] uppercase tracking-wider text-[#939BAA]">
            Streamlit &amp; Plotly Subject Breakdown (Illustrative Sample)
          </div>
          <div className="mt-3 space-y-2.5">
            {[
              { subject: 'AI Foundations', width: '82%' },
              { subject: 'Data Structures', width: '76%' },
              { subject: 'Database Systems', width: '88%' },
            ].map((row) => (
              <div key={row.subject}>
                <div className="flex justify-between font-mono text-[11px] text-[#D4CEC4]">
                  <span>{row.subject}</span>
                  <span className="text-[#939BAA]">Illustrative bar</span>
                </div>
                <div className="mt-1 h-2 overflow-hidden rounded-full bg-[#0B0E14]">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#6E8FA6] to-[#C8A27A]"
                    style={{ width: row.width }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
