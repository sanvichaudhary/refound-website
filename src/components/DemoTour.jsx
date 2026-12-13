import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Compass,
  FilePlus2,
  Search,
  ShieldCheck,
  Sparkles,
  Upload,
  X,
} from 'lucide-react';

const TOUR_STEPS = [
  {
    title: 'Search one campus-wide list',
    description:
      'Start with the preloaded demo listings. Try a search, then narrow the results by category or campus location.',
    action: 'Browse demo items',
    path: '/browse',
    icon: Search,
  },
  {
    title: 'Open a found-item listing',
    description:
      'Check the item photo, description, found location, date, and current status before contacting the finder.',
    action: 'View the USB-C charger',
    path: '/item/demo-found-3',
    icon: Compass,
  },
  {
    title: 'Contact the finder privately',
    description:
      'Open Contact Finder, enter a demo message, and submit it. The request is saved locally and the finder’s email is never shown publicly.',
    action: 'Try the contact flow',
    path: '/item/demo-found-3',
    icon: ShieldCheck,
  },
  {
    title: 'Submit a claim for verification',
    description:
      'Use Claim This Item to provide a private identifying detail. The claim stays pending; this prototype does not approve handovers.',
    action: 'Try the claim flow',
    path: '/item/demo-found-3',
    icon: CheckCircle2,
  },
  {
    title: 'Report something you lost',
    description:
      'Submit a sample lost-item report. It will be stored in this browser and appear under My Reports.',
    action: 'Create a lost report',
    path: '/report-lost',
    icon: FilePlus2,
  },
  {
    title: 'Upload an item you found',
    description:
      'Add a found-item listing and photo. Use the built-in sample photo if you want to complete the demo without choosing a file.',
    action: 'Upload a found item',
    path: '/upload-found',
    icon: Upload,
  },
  {
    title: 'Review your demo activity',
    description:
      'Open My Reports to edit or delete your own reports and review contact and claim requests.',
    action: 'Open My Reports',
    path: '/my-reports',
    icon: ArrowRight,
  },
];

export default function DemoTour() {
  const [isOpen, setIsOpen] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);
  const step = TOUR_STEPS[stepIndex];
  const StepIcon = step.icon;

  useEffect(() => {
    if (!isOpen) return undefined;
    function handleKeyDown(event) {
      if (event.key === 'Escape') setIsOpen(false);
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  function goToStep(index) {
    setStepIndex((index + TOUR_STEPS.length) % TOUR_STEPS.length);
  }

  return (
    <>
      <button
        type="button"
        className="demo-tour-launcher"
        onClick={() => setIsOpen(true)}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
      >
        <Sparkles size={17} /> Demo Tour
      </button>

      {isOpen && (
        <div
          className="demo-tour-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setIsOpen(false);
          }}
        >
          <section
            className="demo-tour-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="demo-tour-title"
          >
            <header className="demo-tour-header">
              <div className="demo-tour-brand">
                <span className="demo-tour-icon"><Sparkles size={19} /></span>
                <div>
                  <p className="eyebrow">ReFound product walkthrough</p>
                  <span>Interactive demo · {stepIndex + 1} of {TOUR_STEPS.length}</span>
                </div>
              </div>
              <button
                type="button"
                className="demo-tour-close"
                aria-label="Close demo tour"
                onClick={() => setIsOpen(false)}
              >
                <X size={20} />
              </button>
            </header>

            <div className="demo-tour-progress" aria-label={`Step ${stepIndex + 1} of ${TOUR_STEPS.length}`}>
              <span style={{ width: `${((stepIndex + 1) / TOUR_STEPS.length) * 100}%` }} />
            </div>

            <div className="demo-tour-content">
              <div className="demo-tour-step-icon"><StepIcon size={28} /></div>
              <p className="demo-tour-step-label">STEP {String(stepIndex + 1).padStart(2, '0')}</p>
              <h2 id="demo-tour-title">{step.title}</h2>
              <p className="demo-tour-description">{step.description}</p>
              <div className="notice-box notice-blue demo-tour-note">
                <ShieldCheck size={17} />
                <span>Demo data and requests stay in this browser. No real messages are sent.</span>
              </div>
            </div>

            <footer className="demo-tour-footer">
              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => goToStep(stepIndex - 1)}
              >
                <ChevronLeft size={15} /> Back
              </button>
              <div className="demo-tour-footer-actions">
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() => goToStep(stepIndex + 1)}
                >
                  Next <ChevronRight size={15} />
                </button>
                <Link
                  to={step.path}
                  className="btn btn-primary btn-sm"
                  onClick={() => setIsOpen(false)}
                >
                  {step.action} <ArrowRight size={15} />
                </Link>
              </div>
            </footer>
          </section>
        </div>
      )}
    </>
  );
}
