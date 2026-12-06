import { useMemo, useState } from 'react';
import {
  FileText,
  Globe,
  Layers,
  MapPin,
  ScanSearch,
  Send,
  ShieldCheck,
  SlidersHorizontal,
} from 'lucide-react';

interface ProjectMockupPreviewProps {
  projectId: string;
}

interface GrievanceSample {
  id: string;
  label: string;
  text: string;
  department: string;
  priority: 'High' | 'Medium' | 'Routine';
  ward: string;
  entities: string[];
  activeCell: number;
}

const GRIEVANCE_PRESETS: GrievanceSample[] = [
  {
    id: 'water',
    label: 'English · Water',
    text: 'Main street water pipeline leakage near Ward 12 since yesterday morning.',
    department: 'Water Supply Dept.',
    priority: 'High',
    ward: 'Ward 12',
    entities: ['pipeline leakage', 'Ward 12', 'yesterday morning'],
    activeCell: 5,
  },
  {
    id: 'roads-hi',
    label: 'Hindi · सड़क / Streetlight',
    text: 'वार्ड 7 के मुख्य चौराहे पर तीन दिनों से स्ट्रीट लाइट बंद है और गड्ढों से यातायात बाधित है।',
    department: 'Public Works & Lighting',
    priority: 'High',
    ward: 'Ward 07',
    entities: ['वार्ड 7', 'स्ट्रीट लाइट', 'तीन दिनों से'],
    activeCell: 2,
  },
  {
    id: 'sanitation-hinglish',
    label: 'Hinglish · Sanitation',
    text: 'Sector 4 market ke paas garbage collection 4 din se pending hai, bad smell badh rahi hai.',
    department: 'Municipal Sanitation',
    priority: 'Medium',
    ward: 'Sector 04',
    entities: ['Sector 4 market', 'garbage collection', '4 din'],
    activeCell: 9,
  },
];

function simulateTriage(rawText: string) {
  const text = rawText.toLowerCase();
  let department = 'General Civic Desk';
  let priority: 'High' | 'Medium' | 'Routine' = 'Medium';
  let activeCell = 6;
  const entities: string[] = [];

  if (
    text.includes('water') ||
    text.includes('pipe') ||
    text.includes('paani') ||
    text.includes('पानी') ||
    text.includes('leak')
  ) {
    department = 'Water Supply Dept.';
    priority = 'High';
    activeCell = 5;
    entities.push('Water Infrastructure');
  } else if (
    text.includes('light') ||
    text.includes('road') ||
    text.includes('pothole') ||
    text.includes('सड़क') ||
    text.includes('लाइट')
  ) {
    department = 'Public Works & Lighting';
    priority = 'High';
    activeCell = 2;
    entities.push('Street Lighting / Roadway');
  } else if (
    text.includes('garbage') ||
    text.includes('waste') ||
    text.includes('clean') ||
    text.includes('kachra') ||
    text.includes('कचरा')
  ) {
    department = 'Municipal Sanitation';
    priority = 'Medium';
    activeCell = 9;
    entities.push('Waste Collection');
  } else if (text.includes('electric') || text.includes('power') || text.includes('बिजली')) {
    department = 'Electricity Grid Cell';
    priority = 'High';
    activeCell = 4;
    entities.push('Power Outage');
  } else {
    priority = 'Routine';
    entities.push('Citizen Request');
  }

  const wardMatch = rawText.match(/(?:ward|sector|वार्ड)\s*#?\s*\d+/i);
  const ward = wardMatch ? wardMatch[0] : 'Central Zone';
  if (wardMatch) entities.push(wardMatch[0]);

  if (text.includes('urgent') || text.includes('leak') || text.includes('accident') || text.includes('बंद')) {
    priority = 'High';
  }

  const hashBase = Array.from(rawText).reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  const txId = `HLF-2026-${(1040 + (hashBase % 8900)).toString(16).toUpperCase()}`;

  return { department, priority, ward, entities, activeCell, txId };
}

interface StudentProfile {
  id: string;
  label: string;
  note: string;
  subjects: { name: string; score: number; classAvg: number }[];
}

const SAMPLE_STUDENTS: StudentProfile[] = [
  {
    id: 'cohort-a',
    label: 'Sample Profile A',
    note: 'Illustrative extracted record showing strong analytical balance.',
    subjects: [
      { name: 'AI Foundations', score: 86, classAvg: 74 },
      { name: 'Data Structures', score: 81, classAvg: 71 },
      { name: 'Database Systems', score: 89, classAvg: 76 },
      { name: 'Linear Algebra', score: 79, classAvg: 69 },
    ],
  },
  {
    id: 'cohort-b',
    label: 'Sample Profile B',
    note: 'Illustrative record highlighting coding & algorithmic strength.',
    subjects: [
      { name: 'AI Foundations', score: 78, classAvg: 74 },
      { name: 'Data Structures', score: 92, classAvg: 71 },
      { name: 'Database Systems', score: 82, classAvg: 76 },
      { name: 'Linear Algebra', score: 73, classAvg: 69 },
    ],
  },
  {
    id: 'cohort-c',
    label: 'Sample Profile C',
    note: 'Illustrative record flagging targeted support needed in systems math.',
    subjects: [
      { name: 'AI Foundations', score: 72, classAvg: 74 },
      { name: 'Data Structures', score: 68, classAvg: 71 },
      { name: 'Database Systems', score: 77, classAvg: 76 },
      { name: 'Linear Algebra', score: 58, classAvg: 69 },
    ],
  },
];

export function ProjectMockupPreview({ projectId }: ProjectMockupPreviewProps) {
  const [geoPromptIdx, setGeoPromptIdx] = useState(0);
  const [sliderPct, setSliderPct] = useState(56);
  const [showDetections, setShowDetections] = useState(true);

  const [selectedPresetId, setSelectedPresetId] = useState<string>('water');
  const [customComplaint, setCustomComplaint] = useState<string>(GRIEVANCE_PRESETS[0].text);

  const [studentIdx, setStudentIdx] = useState(0);
  const [compareClassAvg, setCompareClassAvg] = useState(true);

  const triageResult = useMemo(() => simulateTriage(customComplaint), [customComplaint]);

  if (projectId === 'geolens-ai') {
    const scenarios = [
      {
        label: '01 · Urban Corridor Change',
        query: 'Identify structural expansion along the northern transit corridor.',
        pipeline: 'Transformers VLM → Change Detection Head → FastAPI JSON',
        output:
          'Highlights newly paved corridor geometry and emerging structural footprints between T0 baseline and T1 capture.',
        boxA: { x: 64, y: 42, w: 68, h: 48, tag: 'NEW BUILD DELTA' },
        boxB: { x: 152, y: 88, w: 54, h: 42, tag: 'TRANSIT LINK' },
      },
      {
        label: '02 · Surface Water Shift',
        query: 'Detect shoreline expansion and inundated peri-urban sectors.',
        pipeline: 'PyTorch Segmentation → Temporal Mask Diff → Spatial Summary',
        output:
          'Compares baseline channel bounds against seasonal monsoon spread for rapid drainage and planning triage.',
        boxA: { x: 34, y: 88, w: 86, h: 52, tag: 'WATERBODY EXPANSION' },
        boxB: { x: 132, y: 36, w: 60, h: 38, tag: 'EMBANKMENT' },
      },
      {
        label: '03 · Built-Up Cluster Audit',
        query: 'Locate high-density roof clusters adjacent to arterial highway.',
        pipeline: 'PyTorch Vision Encoder → Object Detection → VLM Captioning',
        output:
          'Pairs bounding detections with a human-readable spatial briefing ready for municipal & space-tech analysts.',
        boxA: { x: 112, y: 54, w: 72, h: 54, tag: 'DENSE CLUSTER' },
        boxB: { x: 42, y: 34, w: 50, h: 40, tag: 'ARTERIAL NODE' },
      },
    ];
    const active = scenarios[geoPromptIdx];

    return (
      <div className="rounded-xl border border-border bg-[#0A0D13] p-5 text-[#F4EFE6]">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#293142] pb-3">
          <div className="flex items-center gap-2 font-mono text-[11px] text-[#C8A27A]">
            <ScanSearch className="h-3.5 w-3.5" />
            <span>GeoLens-AI · Interactive Concept Sandbox</span>
          </div>
          <span className="rounded-full border border-[#6E8FA6]/40 bg-[#111621] px-2.5 py-0.5 font-mono text-[10px] text-[#6E8FA6]">
            Interactive Simulation (Illustrative UI, not live satellite feed)
          </span>
        </div>

        <div className="grid gap-4 md:grid-cols-12">
          <div className="rounded-lg border border-[#293142] bg-[#111621] p-4 md:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[10px] uppercase tracking-wider text-[#939BAA]">
                Before / After Change Comparator
              </span>
              <button
                type="button"
                onClick={() => setShowDetections((prev) => !prev)}
                className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] transition-colors ${
                  showDetections
                    ? 'border-[#C8A27A]/60 bg-[#221D18] text-[#DEC09A]'
                    : 'border-[#293142] bg-[#0B0E14] text-[#939BAA]'
                }`}
              >
                {showDetections ? 'Detections: ON' : 'Detections: OFF'}
              </button>
            </div>

            <div className="relative mt-3 aspect-[4/3] overflow-hidden rounded-lg border border-[#C8A27A]/35 bg-[#07090E]">
              {/* Base T0 Layer */}
              <svg viewBox="0 0 240 180" className="absolute inset-0 h-full w-full" aria-hidden="true">
                <rect width="240" height="180" fill="#080B11" />
                <path
                  d="M0 45H240M0 90H240M0 135H240M60 0V180M120 0V180M180 0V180"
                  stroke="#1B2230"
                  strokeWidth="0.7"
                />
                <path
                  d="M16 142C62 120 96 68 144 82C184 94 208 58 228 44"
                  stroke="#3E5668"
                  strokeWidth="2"
                  fill="none"
                />
                <rect x="44" y="40" width="36" height="26" fill="#17202D" stroke="#293142" />
                <rect x="138" y="96" width="32" height="24" fill="#17202D" stroke="#293142" />
              </svg>

              {/* T1 Post-Change Clipped Layer */}
              <div
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - sliderPct}% 0 0)` }}
              >
                <svg viewBox="0 0 240 180" className="h-full w-full" aria-hidden="true">
                  <rect width="240" height="180" fill="#0B1018" />
                  <path
                    d="M0 45H240M0 90H240M0 135H240M60 0V180M120 0V180M180 0V180"
                    stroke="#293142"
                    strokeWidth="0.75"
                  />
                  <path
                    d="M16 142C62 120 96 68 144 82C184 94 208 58 228 44"
                    stroke="#6E8FA6"
                    strokeWidth="2.5"
                    fill="none"
                  />
                  {/* Newly detected zones */}
                  <rect
                    x={active.boxA.x + 8}
                    y={active.boxA.y + 8}
                    width={active.boxA.w - 16}
                    height={active.boxA.h - 16}
                    fill="#C8A27A"
                    fillOpacity="0.22"
                  />
                  {showDetections ? (
                    <>
                      <rect
                        x={active.boxA.x}
                        y={active.boxA.y}
                        width={active.boxA.w}
                        height={active.boxA.h}
                        stroke="#DEC09A"
                        strokeWidth="1.5"
                        strokeDasharray="4 2"
                        fill="#C8A27A"
                        fillOpacity="0.09"
                      />
                      <rect
                        x={active.boxB.x}
                        y={active.boxB.y}
                        width={active.boxB.w}
                        height={active.boxB.h}
                        stroke="#6E8FA6"
                        strokeWidth="1.25"
                        fill="#6E8FA6"
                        fillOpacity="0.1"
                      />
                    </>
                  ) : null}
                </svg>
              </div>

              {/* Split Hairline */}
              <div
                className="pointer-events-none absolute inset-y-0 w-0.5 bg-[#DEC09A]"
                style={{ left: `${sliderPct}%` }}
              />

              <span className="absolute left-2 top-2 rounded bg-[#0B0E14]/90 px-2 py-0.5 font-mono text-[10px] text-[#DEC09A]">
                T1 Analysis ({active.boxA.tag})
              </span>
              <span className="absolute right-2 top-2 rounded bg-[#0B0E14]/90 px-2 py-0.5 font-mono text-[10px] text-[#939BAA]">
                T0 Baseline
              </span>
            </div>

            <div className="mt-3 flex items-center gap-3">
              <SlidersHorizontal className="h-3.5 w-3.5 shrink-0 text-[#C8A27A]" />
              <label htmlFor="geolens-split" className="sr-only">
                Satellite before and after comparison split
              </label>
              <input
                id="geolens-split"
                type="range"
                min={10}
                max={90}
                value={sliderPct}
                onChange={(e) => setSliderPct(Number(e.target.value))}
                className="h-1.5 w-full cursor-pointer accent-[#C8A27A]"
              />
              <span className="font-mono text-[10px] text-[#C8A27A]">{sliderPct}%</span>
            </div>
          </div>

          <div className="flex flex-col justify-between space-y-3 md:col-span-6">
            <div className="rounded-lg border border-[#293142] bg-[#111621] p-4">
              <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-[#939BAA]">
                Select Natural-Language Mission Query
              </div>
              <div className="flex flex-wrap gap-2">
                {scenarios.map((item, idx) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => setGeoPromptIdx(idx)}
                    className={`rounded border px-2.5 py-1 text-left font-mono text-[11px] transition-colors ${
                      geoPromptIdx === idx
                        ? 'border-[#C8A27A] bg-[#221D18] text-[#F4EFE6]'
                        : 'border-[#293142] bg-[#0B0E14] text-[#939BAA] hover:text-[#F4EFE6]'
                    }`}
                  >
                    {item.label}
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
              <p className="mt-2 text-xs leading-relaxed text-[#D4CEC4]">{active.output}</p>
              <div className="mt-3 flex flex-wrap gap-2 font-mono text-[10px]">
                <span className="rounded border border-[#C8A27A]/35 bg-[#0B0E14] px-2 py-0.5 text-[#C8A27A]">
                  Region A: {active.boxA.tag}
                </span>
                <span className="rounded border border-[#6E8FA6]/35 bg-[#0B0E14] px-2 py-0.5 text-[#6E8FA6]">
                  Region B: {active.boxB.tag}
                </span>
              </div>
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
            <span>Jan Adhikar · Interactive Triage Concept Sandbox</span>
          </div>
          <span className="rounded-full border border-[#6E8FA6]/40 bg-[#111621] px-2.5 py-0.5 font-mono text-[10px] text-[#6E8FA6]">
            Interactive Simulation (Illustrative pipeline logic)
          </span>
        </div>

        <div className="grid gap-4 md:grid-cols-12">
          <div className="rounded-lg border border-[#293142] bg-[#111621] p-4 md:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[10px] uppercase tracking-wider text-[#939BAA]">
                Try Multilingual Citizen Input
              </span>
              <div className="flex flex-wrap gap-1.5 font-mono text-[10px]">
                {GRIEVANCE_PRESETS.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => {
                      setSelectedPresetId(preset.id);
                      setCustomComplaint(preset.text);
                    }}
                    className={`rounded border px-2 py-0.5 transition-colors ${
                      selectedPresetId === preset.id && customComplaint === preset.text
                        ? 'border-[#C8A27A] bg-[#C8A27A] text-[#0B0E14] font-medium'
                        : 'border-[#293142] bg-[#0B0E14] text-[#939BAA] hover:text-[#F4EFE6]'
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            <label htmlFor="jan-adhikar-sim-input" className="sr-only">
              Simulated citizen grievance input
            </label>
            <textarea
              id="jan-adhikar-sim-input"
              rows={2}
              value={customComplaint}
              onChange={(e) => setCustomComplaint(e.target.value)}
              placeholder="Type a complaint in English, Hindi, or Hinglish..."
              className="mt-3 w-full resize-none rounded border border-[#293142] bg-[#0B0E14] p-3 text-xs text-[#F4EFE6] placeholder:text-[#696E78] focus:border-[#C8A27A] focus:outline-none"
            />

            <div className="mt-3 grid gap-2 sm:grid-cols-3 font-mono text-[11px]">
              <div className="rounded border border-[#293142] bg-[#0B0E14] p-2.5">
                <div className="text-[10px] text-[#939BAA]">Classified Dept.</div>
                <div className="mt-0.5 text-[#C8A27A]">{triageResult.department}</div>
              </div>
              <div className="rounded border border-[#293142] bg-[#0B0E14] p-2.5">
                <div className="text-[10px] text-[#939BAA]">Priority Dispatch</div>
                <div className="mt-0.5 text-[#6E8FA6]">{triageResult.priority}</div>
              </div>
              <div className="rounded border border-[#293142] bg-[#0B0E14] p-2.5">
                <div className="text-[10px] text-[#939BAA]">Extracted Zone</div>
                <div className="mt-0.5 text-[#F4EFE6]">{triageResult.ward}</div>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-lg border border-[#293142] bg-[#111621] p-4 md:col-span-5">
            <div>
              <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-[#939BAA]">
                <MapPin className="h-3.5 w-3.5 text-[#C8A27A]" />
                <span>Spatial Density &amp; Fabric Audit</span>
              </div>
              <div className="mt-3 grid grid-cols-4 gap-1.5 rounded border border-[#293142] bg-[#0B0E14] p-3">
                {[0.15, 0.42, 0.25, 0.12, 0.28, 0.5, 0.35, 0.18, 0.14, 0.4, 0.62, 0.25].map(
                  (opacity, idx) => {
                    const isHot = idx === triageResult.activeCell;
                    return (
                      <div
                        key={idx}
                        className={`h-7 rounded-sm border transition-all ${
                          isHot ? 'border-[#DEC09A] ring-1 ring-[#DEC09A]/70' : 'border-[#293142]'
                        }`}
                        style={{
                          backgroundColor: isHot
                            ? 'rgba(222, 192, 154, 0.85)'
                            : `rgba(200, 162, 122, ${opacity})`,
                        }}
                      />
                    );
                  }
                )}
              </div>
            </div>

            <div className="mt-3 rounded border border-[#293142] bg-[#0B0E14] p-2.5 font-mono text-[10px]">
              <div className="flex items-center justify-between text-[#939BAA]">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#C8A27A]" />
                  <span>Simulated Ledger Entry</span>
                </span>
                <span className="text-[#C8A27A]">{triageResult.txId}</span>
              </div>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {triageResult.entities.map((ent) => (
                  <span
                    key={ent}
                    className="rounded bg-[#111621] px-2 py-0.5 text-[10px] text-[#6E8FA6]"
                  >
                    #{ent}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const activeStudent = SAMPLE_STUDENTS[studentIdx];

  return (
    <div className="rounded-xl border border-border bg-[#0A0D13] p-5 text-[#F4EFE6]">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#293142] pb-3">
        <div className="flex items-center gap-2 font-mono text-[11px] text-[#C8A27A]">
          <FileText className="h-3.5 w-3.5" />
          <span>StudentInsight · Interactive Marksheet Explorer</span>
        </div>
        <span className="rounded-full border border-[#6E8FA6]/40 bg-[#111621] px-2.5 py-0.5 font-mono text-[10px] text-[#6E8FA6]">
          Interactive Simulation (Illustrative sample marks, not real student data)
        </span>
      </div>

      <div className="grid gap-4 md:grid-cols-12">
        <div className="rounded-lg border border-[#293142] bg-[#111621] p-4 md:col-span-5">
          <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-[#939BAA]">
            <Layers className="h-3.5 w-3.5 text-[#C8A27A]" />
            <span>Select Parsed PDF Record</span>
          </div>

          <div className="mt-3 space-y-2">
            {SAMPLE_STUDENTS.map((student, idx) => (
              <button
                key={student.id}
                type="button"
                onClick={() => setStudentIdx(idx)}
                className={`flex w-full items-center justify-between rounded border px-3 py-2 text-left font-mono text-[11px] transition-colors ${
                  studentIdx === idx
                    ? 'border-[#C8A27A] bg-[#221D18] text-[#F4EFE6]'
                    : 'border-[#293142] bg-[#0B0E14] text-[#939BAA] hover:text-[#F4EFE6]'
                }`}
              >
                <span>{student.label}</span>
                <Send className="h-3 w-3 text-[#C8A27A]" />
              </button>
            ))}
          </div>

          <p className="mt-3 text-[11px] leading-relaxed text-[#939BAA]">{activeStudent.note}</p>
        </div>

        <div className="rounded-lg border border-[#293142] bg-[#111621] p-4 md:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-[10px] uppercase tracking-wider text-[#939BAA]">
              Extracted Subject Comparison
            </span>
            <button
              type="button"
              onClick={() => setCompareClassAvg((prev) => !prev)}
              className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] transition-colors ${
                compareClassAvg
                  ? 'border-[#6E8FA6]/60 bg-[#0B0E14] text-[#6E8FA6]'
                  : 'border-[#293142] bg-[#0B0E14] text-[#939BAA]'
              }`}
            >
              {compareClassAvg ? 'Class Benchmark: ON' : 'Class Benchmark: OFF'}
            </button>
          </div>

          <div className="mt-3.5 space-y-3">
            {activeStudent.subjects.map((row) => (
              <div key={row.name}>
                <div className="flex justify-between font-mono text-[11px] text-[#D4CEC4]">
                  <span>{row.name}</span>
                  <span className="text-[#C8A27A]">
                    {row.score}/100
                    {compareClassAvg ? ` (Cohort Avg: ${row.classAvg})` : ''}
                  </span>
                </div>
                <div className="relative mt-1.5 h-2.5 overflow-hidden rounded-full bg-[#0B0E14]">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#6E8FA6] to-[#C8A27A] transition-all duration-300"
                    style={{ width: `${row.score}%` }}
                  />
                  {compareClassAvg ? (
                    <div
                      className="absolute inset-y-0 w-0.5 bg-[#F4EFE6]"
                      style={{ left: `${row.classAvg}%` }}
                      title={`Cohort Average: ${row.classAvg}`}
                    />
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

