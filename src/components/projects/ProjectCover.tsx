import { ProjectItem } from '../../data/projects';

interface ProjectCoverProps {
  project: ProjectItem;
  className?: string;
  compact?: boolean;
}

/**
 * Renders an authentic project screenshot when supplied, or a domain-specific
 * bespoke vector architectural illustration tailored to each project's concept.
 */
export function ProjectCover({ project, className = '', compact = false }: ProjectCoverProps) {
  if (project.screenshotUrl) {
    return (
      <div className={`relative overflow-hidden bg-bg-dark ${className}`}>
        <img
          src={project.screenshotUrl}
          alt={`${project.name} application interface`}
          loading="lazy"
          className="w-full h-full object-cover"
        />
      </div>
    );
  }

  const isDarkCanvas =
    project.index % 2 === 1 ||
    project.coverMotif === 'risk-scoring' ||
    project.coverMotif === 'civic-routing';

  const bg = isDarkCanvas ? '#111A30' : '#FFFFFF';
  const gridStroke = isDarkCanvas ? 'rgba(190, 200, 255, 0.12)' : 'rgba(214, 219, 231, 0.8)';
  const nodeFill = isDarkCanvas ? '#1B2640' : '#F3F5FA';
  const ink = isDarkCanvas ? '#F3F5FA' : '#111A30';
  const muted = isDarkCanvas ? '#BEC8FF' : '#535E75';

  return (
    <div
      className={`relative overflow-hidden select-none border-b ${
        isDarkCanvas ? 'border-line-dark bg-bg-dark' : 'border-line-light bg-surface-white'
      } ${className}`}
    >
      <svg
        viewBox="0 0 640 360"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full block"
        role="img"
        aria-label={`Illustrative architecture cover for ${project.name}`}
      >
        <rect width="640" height="360" fill={bg} />

        {/* Subtle technical grid */}
        <g stroke={gridStroke} strokeWidth="1">
          <path d="M0 72H640M0 144H640M0 216H640M0 288H640" />
          <path d="M128 0V360M256 0V360M384 0V360M512 0V360" />
        </g>

        {/* Motif Artwork */}
        {project.coverMotif === 'civic-routing' && (
          <g>
            <circle cx="190" cy="180" r="64" fill={nodeFill} stroke="#3548F4" strokeWidth="2" />
            <circle cx="190" cy="180" r="96" stroke="#BEC8FF" strokeOpacity="0.28" strokeDasharray="5 5" />
            <path d="M254 180H352" stroke="#3548F4" strokeWidth="2.5" />
            <path d="M352 180C384 180 390 108 424 108H470" stroke="#BEC8FF" strokeWidth="2" />
            <path d="M352 180H470" stroke="#3548F4" strokeWidth="2" />
            <path d="M352 180C384 180 390 252 424 252H470" stroke="#FF806B" strokeWidth="2" />
            <rect x="470" y="88" width="110" height="40" rx="8" fill={nodeFill} stroke="#BEC8FF" strokeOpacity="0.4" />
            <rect x="470" y="160" width="110" height="40" rx="8" fill="#3548F4" />
            <rect x="470" y="232" width="110" height="40" rx="8" fill={nodeFill} stroke="#FF806B" />
            <circle cx="190" cy="152" r="6" fill="#FF806B" />
            <text x="158" y="185" fill={ink} fontFamily="monospace" fontWeight="600" fontSize="14">CITIZEN</text>
            <text x="488" y="112" fill={muted} fontFamily="monospace" fontSize="11">SCHEMES</text>
            <text x="488" y="184" fill="#FFFFFF" fontFamily="monospace" fontSize="11">AI ASSIST</text>
            <text x="484" y="256" fill="#FF806B" fontFamily="monospace" fontSize="11">ESCALATE</text>
          </g>
        )}

        {project.coverMotif === 'risk-scoring' && (
          <g>
            <rect x="78" y="76" width="234" height="208" rx="14" fill={nodeFill} stroke="#2B395B" strokeWidth="1.5" />
            <path d="M104 116H272M104 146H240M104 176H260M104 206H196" stroke="#BEC8FF" strokeOpacity="0.45" strokeWidth="3" strokeLinecap="round" />
            <rect x="104" y="232" width="110" height="26" rx="13" fill="#3548F4" fillOpacity="0.22" stroke="#3548F4" />
            <text x="120" y="249" fill="#BEC8FF" fontFamily="monospace" fontSize="11">NLP SCAN</text>
            <path d="M312 180H372" stroke="#3548F4" strokeWidth="2.5" strokeDasharray="4 4" />
            {/* Risk Gauge 0-100 */}
            <path d="M396 226 A92 92 0 0 1 564 226" stroke="#2B395B" strokeWidth="14" strokeLinecap="round" />
            <path d="M396 226 A92 92 0 0 1 522 142" stroke="#3548F4" strokeWidth="14" strokeLinecap="round" />
            <path d="M522 142 A92 92 0 0 1 564 226" stroke="#FF806B" strokeWidth="14" strokeLinecap="round" />
            <text x="436" y="218" fill={ink} fontFamily="monospace" fontWeight="700" fontSize="34">0–100</text>
            <text x="436" y="246" fill="#FF806B" fontFamily="monospace" fontSize="12">RISK SCORE</text>
          </g>
        )}

        {project.coverMotif === 'flood-telemetry' && (
          <g>
            <path d="M64 236 C150 184 230 264 320 212 C410 160 490 232 576 178" stroke="#3548F4" strokeWidth="3.5" fill="none" />
            <path d="M64 268 C160 226 240 288 334 244 C424 204 504 256 576 216" stroke="#BEC8FF" strokeWidth="2" fill="none" />
            <line x1="64" y1="154" x2="576" y2="154" stroke="#FF806B" strokeWidth="1.5" strokeDasharray="6 6" />
            <circle cx="320" cy="212" r="8" fill="#3548F4" />
            <circle cx="490" cy="196" r="10" fill="#FF806B" />
            <circle cx="490" cy="196" r="22" stroke="#FF806B" strokeOpacity="0.45" strokeWidth="1.5" />
            <rect x="404" y="96" width="166" height="36" rx="8" fill={nodeFill} stroke="#FF806B" />
            <text x="424" y="118" fill="#FF806B" fontFamily="monospace" fontSize="12">ALERT THRESHOLD</text>
          </g>
        )}

        {project.coverMotif === 'org-schema' && (
          <g>
            <rect x="235" y="64" width="170" height="54" rx="10" fill="#3548F4" />
            <text x="275" y="96" fill="#FFFFFF" fontFamily="monospace" fontSize="13">WORKFORCE</text>
            <path d="M320 118V154M165 154H475M165 154V188M320 154V188M475 154V188" stroke="#3548F4" strokeWidth="2" />
            <rect x="95" y="188" width="140" height="72" rx="10" fill={nodeFill} stroke={gridStroke} strokeWidth="2" />
            <rect x="250" y="188" width="140" height="72" rx="10" fill={nodeFill} stroke="#3548F4" strokeWidth="1.5" />
            <rect x="405" y="188" width="140" height="72" rx="10" fill={nodeFill} stroke={gridStroke} strokeWidth="2" />
            <circle cx="165" cy="224" r="12" fill="#BEC8FF" />
            <circle cx="320" cy="224" r="12" fill="#FF806B" />
            <circle cx="475" cy="224" r="12" fill="#3548F4" />
          </g>
        )}

        {project.coverMotif === 'campus-grid' && (
          <g>
            <rect x="110" y="80" width="190" height="90" rx="12" fill={nodeFill} stroke="#3548F4" strokeWidth="2" />
            <rect x="340" y="80" width="190" height="90" rx="12" fill={nodeFill} stroke={gridStroke} strokeWidth="2" />
            <rect x="110" y="194" width="190" height="90" rx="12" fill={nodeFill} stroke={gridStroke} strokeWidth="2" />
            <rect x="340" y="194" width="190" height="90" rx="12" fill="#3548F4" />
            <circle cx="320" cy="182" r="22" fill="#111A30" stroke="#FF806B" strokeWidth="2.5" />
            <circle cx="320" cy="182" r="7" fill="#FF806B" />
            <text x="142" y="130" fill={ink} fontFamily="monospace" fontSize="13">ACADEMICS</text>
            <text x="372" y="130" fill={muted} fontFamily="monospace" fontSize="13">NOTICES</text>
            <text x="142" y="244" fill={muted} fontFamily="monospace" fontSize="13">RECORDS</text>
            <text x="372" y="244" fill="#FFFFFF" fontFamily="monospace" fontSize="13">CAMPUS HUB</text>
          </g>
        )}

        {project.coverMotif === 'dispatch-route' && (
          <g>
            <path d="M96 258 L210 258 L210 156 L380 156 L380 104 L526 104" stroke="#3548F4" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M96 122 L290 122 L290 242 L526 242" stroke="#BEC8FF" strokeOpacity="0.45" strokeWidth="2" strokeDasharray="5 5" />
            <circle cx="96" cy="258" r="14" fill="#3548F4" />
            <circle cx="526" cy="104" r="16" fill="#FF806B" />
            <circle cx="526" cy="104" r="30" stroke="#FF806B" strokeOpacity="0.4" strokeWidth="2" />
            <rect x="240" y="136" width="116" height="40" rx="8" fill={nodeFill} stroke="#3548F4" />
            <text x="256" y="160" fill={ink} fontFamily="monospace" fontSize="12">DISPATCH</text>
          </g>
        )}

        {project.coverMotif === 'infra-nodes' && (
          <g>
            <polygon points="320,68 500,152 500,248 320,296 140,248 140,152" fill={nodeFill} stroke="#3548F4" strokeWidth="2" />
            <line x1="320" y1="68" x2="320" y2="296" stroke="#BEC8FF" strokeOpacity="0.35" strokeWidth="1.5" />
            <line x1="140" y1="152" x2="500" y2="248" stroke="#BEC8FF" strokeOpacity="0.35" strokeWidth="1.5" />
            <line x1="500" y1="152" x2="140" y2="248" stroke="#BEC8FF" strokeOpacity="0.35" strokeWidth="1.5" />
            <circle cx="320" cy="182" r="14" fill="#3548F4" />
            <circle cx="140" cy="152" r="9" fill="#FF806B" />
            <circle cx="500" cy="248" r="9" fill="#BEC8FF" />
            <circle cx="320" cy="68" r="9" fill="#BEC8FF" />
          </g>
        )}

        {project.coverMotif === 'clinic-schedule' && (
          <g>
            <rect x="92" y="76" width="456" height="208" rx="14" fill={nodeFill} stroke={gridStroke} strokeWidth="2" />
            <rect x="122" y="114" width="124" height="36" rx="8" fill="#3548F4" />
            <rect x="262" y="114" width="124" height="36" rx="8" fill="#BEC8FF" fillOpacity="0.35" />
            <rect x="122" y="166" width="180" height="36" rx="8" fill="#FF806B" fillOpacity="0.88" />
            <rect x="318" y="166" width="194" height="36" rx="8" fill="#3548F4" fillOpacity="0.2" stroke="#3548F4" />
            <rect x="122" y="218" width="240" height="36" rx="8" fill="#BEC8FF" fillOpacity="0.25" />
            <text x="144" y="137" fill="#FFFFFF" fontFamily="monospace" fontSize="12">09:00 SLOT</text>
            <text x="144" y="189" fill="#111A30" fontFamily="monospace" fontSize="12">CONFIRMED QUEUE</text>
          </g>
        )}

        {project.coverMotif === 'food-network' && (
          <g>
            <circle cx="150" cy="126" r="24" fill="#3548F4" />
            <circle cx="150" cy="234" r="24" fill={nodeFill} stroke="#3548F4" strokeWidth="2" />
            <circle cx="320" cy="180" r="34" fill="#FF806B" />
            <circle cx="490" cy="126" r="24" fill={nodeFill} stroke="#BEC8FF" strokeWidth="2" />
            <circle cx="490" cy="234" r="24" fill="#3548F4" />
            <path d="M174 126C240 126 250 180 286 180M174 234C240 234 250 180 286 180M354 180C390 180 400 126 466 126M354 180C390 180 400 234 466 234" stroke="#3548F4" strokeWidth="2.2" />
            <text x="294" y="184" fill="#111A30" fontFamily="monospace" fontWeight="700" fontSize="12">SHARE</text>
          </g>
        )}

        {project.coverMotif === 'india-corridors' && (
          <g>
            <path d="M126 112 Q240 68 324 148 T514 232" stroke="#3548F4" strokeWidth="3.5" strokeDasharray="8 6" fill="none" />
            <circle cx="126" cy="112" r="12" fill="#FF806B" />
            <circle cx="324" cy="148" r="14" fill="#3548F4" />
            <circle cx="514" cy="232" r="12" fill="#BEC8FF" stroke="#3548F4" strokeWidth="2" />
            <rect x="242" y="180" width="164" height="44" rx="10" fill={nodeFill} stroke="#3548F4" />
            <text x="262" y="206" fill={ink} fontFamily="monospace" fontSize="12">ROUTE ASSIST</text>
          </g>
        )}

        {/* Architectural Index Corner */}
        {!compact && (
          <g>
            <text x="28" y="40" fill={muted} fontFamily="monospace" fontSize="12" letterSpacing="2">
              {String(project.index).padStart(2, '0')} · {project.category.toUpperCase()}
            </text>
            <text x="28" y="332" fill={muted} fontFamily="monospace" fontSize="11" opacity="0.75">
              ILLUSTRATIVE ARCHITECTURE COVER
            </text>
          </g>
        )}
      </svg>
    </div>
  );
}
