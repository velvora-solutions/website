import React, { useState, useRef, useEffect } from 'react';
import {
  Search,
  FileCode,
  Layers,
  ShieldCheck,
  Rocket,
  CheckCircle2,
  Cpu,
  Binary,
  Code2,
  BarChart3,
  TrendingUp,
  Workflow,
  Headphones,
  ScanLine,
  Globe,
} from 'lucide-react';
import { SERVICE_STAGES_MAP } from '../data/serviceProcessStages.js';

const STAGE_ICON_MAP = {
  Search,
  FileCode,
  Layers,
  ShieldCheck,
  Rocket,
  Binary,
  ScanLine,
  Headphones,
  Workflow,
  Cpu,
  Globe,
  Code2,
  BarChart3,
  TrendingUp,
};

// Center hub dynamic service branding configuration
const SERVICE_HUB_CONFIG = {
  epublishing: { title: 'ePublishing', sub: 'Production Core' },
  xml: { title: 'XML Services', sub: 'Architecture Core' },
  'digital-accessibility': { title: 'Accessibility', sub: 'Compliance Core' },
  'typesetting-and-design': { title: 'Typesetting', sub: 'Design Core' },
  'math-and-equation-typesetting': { title: 'Math Typeset', sub: 'Precision Core' },
  'metadata-indexing-and-taxonomy': { title: 'Metadata', sub: 'Taxonomy Core' },
  'ocr-and-digitization': { title: 'Digitization', sub: 'Neural OCR Core' },
  'captioning-transcription-and-audio-description': { title: 'Captioning', sub: 'Media Audio Core' },
  'ai-automation': { title: 'AI Automation', sub: 'Intelligent Core' },
  'website-development': { title: 'Web Portals', sub: 'Responsive Web Core' },
  'software-development': { title: 'Software Dev', sub: 'Engineering Core' },
  'data-analytics': { title: 'Data Analytics', sub: 'Intelligence Core' },
  'digital-marketing': { title: 'Marketing', sub: 'Growth & ROI Core' },
};

export default function EpublishingProductionWheel({ service }) {
  const [activeIdx, setActiveIdx] = useState(0); // Default to '01' stage across all services
  const scalerRef = useRef(null);
  const [scale, setScale] = useState(1);

  const slug = service?.slug || 'epublishing';

  // Automatically reset to stage 01 whenever the user switches services
  useEffect(() => {
    setActiveIdx(0);
  }, [slug]);

  const rawStages = SERVICE_STAGES_MAP[slug] || SERVICE_STAGES_MAP.epublishing;
  const stages = rawStages.map((st) => ({
    ...st,
    icon: STAGE_ICON_MAP[st.iconKey] || Workflow,
  }));
  const serviceName = service?.title || 'Production';

  const hubConfig = SERVICE_HUB_CONFIG[slug] || {
    title: serviceName.split(' ')[0],
    sub: 'Production Core',
  };

  const activeStage = stages[activeIdx] || stages[0];
  const ActiveIcon = activeStage.icon || Workflow;

  useEffect(() => {
    const updateScale = () => {
      if (!scalerRef.current) return;
      const width = scalerRef.current.clientWidth;
      if (width < 680 && width > 0) {
        const computedScale = Math.min(1, Math.max(0.30, (width - 4) / 680));
        setScale(computedScale);
      } else {
        setScale(1);
      }
    };

    updateScale();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(updateScale) : null;
    if (ro && scalerRef.current) {
      ro.observe(scalerRef.current);
    }
    window.addEventListener('resize', updateScale);

    return () => {
      if (ro) ro.disconnect();
      window.removeEventListener('resize', updateScale);
    };
  }, []);

  return (
    <div className="epub-wheel-container">
      {/* UNIFIED CIRCULAR ORBITAL SHOWCASE (Desktop & Mobile) */}
      <div
        className="epub-wheel-scaler-wrap"
        ref={scalerRef}
        style={{ height: `${Math.round(640 * scale)}px` }}
      >
        <div
          className="epub-wheel-desktop"
          aria-hidden="false"
          style={{
            transform: `scale(${scale})`,
            transformOrigin: 'top center',
          }}
        >
          {/* SVG Orbital Track & Connection Flow Lines */}
          <svg className="epub-wheel-svg" viewBox="0 0 680 640" fill="none" preserveAspectRatio="xMidYMid meet">
            <defs>
              <linearGradient id="orbitGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.4" />
                <stop offset="50%" stopColor="#818cf8" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#00f2fe" stopOpacity="0.4" />
              </linearGradient>
              <radialGradient id="centerCoreGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.35" />
                <stop offset="60%" stopColor="#0284c7" stopOpacity="0.12" />
                <stop offset="100%" stopColor="transparent" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Glowing Ambient Core Backdrop */}
            <circle cx="340" cy="260" r="160" fill="url(#centerCoreGlow)" />

            {/* Main Orbital Track Rings */}
            <circle cx="340" cy="260" r="215" stroke="rgba(56, 189, 248, 0.2)" strokeWidth="1.5" strokeDasharray="6 8" />
            <circle cx="340" cy="260" r="145" stroke="rgba(56, 189, 248, 0.3)" strokeWidth="1" strokeDasharray="3 6" />

            {/* Vector Flow Connector Polygon linking the 5 Nodes sequentially */}
            <path
              d="M 175 95 L 505 95 L 572 280 L 340 540 L 108 280 Z"
              stroke="url(#orbitGrad)"
              strokeWidth="2"
              strokeDasharray="8 6"
              strokeOpacity="0.55"
            />

            {/* Radial Rays from Center Hub to each Node */}
            <line x1="340" y1="260" x2="175" y2="95" stroke="rgba(56, 189, 248, 0.25)" strokeWidth="1.2" />
            <line x1="340" y1="260" x2="505" y2="95" stroke="rgba(56, 189, 248, 0.25)" strokeWidth="1.2" />
            <line x1="340" y1="260" x2="572" y2="280" stroke="rgba(56, 189, 248, 0.25)" strokeWidth="1.2" />
            <line x1="340" y1="260" x2="340" y2="540" stroke="rgba(56, 189, 248, 0.25)" strokeWidth="1.2" />
            <line x1="340" y1="260" x2="108" y2="280" stroke="rgba(56, 189, 248, 0.25)" strokeWidth="1.2" />
          </svg>

          {/* 1. CENTRAL PRODUCTION CORE HUB */}
          <div className="epub-wheel-center-hub" role="region" aria-label={`${hubConfig.title} Hub`}>
            <div className="center-hub-pulse-ring" aria-hidden="true" />
            <div className="center-hub-inner">
              <span className="center-hub-icon-wrap">
                <Cpu size={20} className="accent" />
              </span>
              <span className="center-hub-title">{hubConfig.title}</span>
              <span className="center-hub-sub">{hubConfig.sub}</span>
            </div>
          </div>

          {/* 2. FIVE ORBITING NODES (Calculated 5-point layout) */}
          {stages.map((stage, idx) => {
            const NodeIcon = stage.icon || Workflow;
            const isActive = activeIdx === idx;
            return (
              <div
                key={stage.num}
                className={`epub-wheel-node epub-wheel-node--${idx + 1} ${isActive ? 'is-active' : ''}`}
                onClick={() => setActiveIdx(idx)}
                onMouseEnter={() => setActiveIdx(idx)}
                role="button"
                tabIndex={0}
                aria-label={`Stage ${stage.num}: ${stage.title}`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') setActiveIdx(idx);
                }}
              >
                <div className="node-badge-row">
                  <span className="node-num-pill">{stage.num}</span>
                  <span className="node-icon-bubble">
                    <NodeIcon size={16} />
                  </span>
                </div>
                <h4 className="node-title">{stage.title}</h4>
                <span className="node-tag">{stage.tag}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* 3. ACTIVE STAGE INSPECTOR BAR (Full Rich Details with Zero Empty Void) */}
      <div className="epub-stage-detail-panel">
        <div className="detail-panel-left">
          <div className="detail-panel-badge-row">
            <span className="detail-panel-num">{activeStage.num}</span>
            <span className="detail-panel-icon">
              <ActiveIcon size={20} />
            </span>
            <div>
              <span className="detail-panel-eyebrow">Active Stage Protocol</span>
              <h3 className="detail-panel-title">{activeStage.title}</h3>
            </div>
          </div>
          <p className="detail-panel-desc">{activeStage.summary}</p>
        </div>

        <div className="detail-panel-right">
          <span className="detail-deliverables-heading">Stage Deliverables:</span>
          <div className="detail-deliverables-pills">
            {activeStage.deliverables.map((item, i) => (
              <span key={i} className="detail-pill">
                <CheckCircle2 size={13} className="pill-check" />
                <span>{item}</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* 4. QUICK STAGE SELECTOR TABS (1-Click Switcher for All Viewports) */}
      <div className="epub-stage-selector-bar" role="tablist" aria-label="Production Stages">
        {stages.map((stage, idx) => {
          const TabIcon = stage.icon || Workflow;
          const isActive = activeIdx === idx;
          return (
            <button
              key={stage.num}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`epub-stage-tab ${isActive ? 'is-active' : ''}`}
              onClick={() => setActiveIdx(idx)}
            >
              <span className="tab-num">{stage.num}</span>
              <TabIcon size={14} className="tab-icon" />
              <span className="tab-title">{stage.title}</span>
            </button>
          );
        })}
      </div>

      {/* 5. VISIBLE 5-STAGE PROCESS OVERVIEW (All 5 step titles & descriptions visible on desktop & mobile) */}
      <ol className="epub-all-stages-grid" aria-label={`${serviceName} 5-Stage Production Process`}>
        {stages.map((stage, idx) => {
          const isActive = activeIdx === idx;
          return (
            <li
              key={stage.num}
              className={`epub-stage-summary-card ${isActive ? 'is-active' : ''}`}
              onClick={() => setActiveIdx(idx)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setActiveIdx(idx);
                }
              }}
            >
              <div className="epub-stage-summary-card__head">
                <span className="epub-stage-summary-card__num">{stage.num}</span>
                <h4 className="epub-stage-summary-card__title">{stage.title}</h4>
              </div>
              <span className="epub-stage-summary-card__tag">{stage.tag}</span>
              <p className="epub-stage-summary-card__desc">{stage.summary}</p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
