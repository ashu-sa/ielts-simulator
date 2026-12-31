import React, { useEffect, useState } from 'react';
import { CheckCircle2, DownloadCloud, RotateCcw, X } from 'lucide-react';
import { useOtaState } from '../lib/useOtaState.js';

/**
 * Small non-blocking status pill for over-the-air web updates inside the app.
 * Updates are queued and applied on the next launch, so nothing interrupts an
 * exam or a saved session.
 */
export default function UpdateNotice() {
  const ota = useOtaState();
  const [dismissed, setDismissed] = useState(null);

  // A new pending bundle should be announced again.
  useEffect(() => {
    if (ota.phase !== 'pending') setDismissed(null);
  }, [ota.phase, ota.nextBundleId]);

  if (ota.phase === 'downloading') {
    return (
      <div className="ota-toast ota-toast-progress" role="status" aria-live="polite">
        <DownloadCloud size={18} />
        <div>
          <strong>Downloading app update…</strong>
          <span>{ota.progress != null ? `${ota.progress}%` : 'Starting'}</span>
        </div>
      </div>
    );
  }

  if (ota.phase === 'pending' && dismissed !== ota.nextBundleId) {
    return (
      <div className="ota-toast ota-toast-ready" role="status" aria-live="polite">
        <CheckCircle2 size={18} />
        <div>
          <strong>Update installed</strong>
          <span>Reopen the app to apply it. Your progress is saved.</span>
        </div>
        <button type="button" aria-label="Dismiss update notice" onClick={() => setDismissed(ota.nextBundleId)}>
          <X size={16} />
        </button>
      </div>
    );
  }

  if (ota.phase === 'rollback' && dismissed !== 'rollback') {
    return (
      <div className="ota-toast ota-toast-warn" role="status" aria-live="polite">
        <RotateCcw size={18} />
        <div>
          <strong>Update rolled back</strong>
          <span>The last update could not start, so the bundled version is running.</span>
        </div>
        <button type="button" aria-label="Dismiss update notice" onClick={() => setDismissed('rollback')}>
          <X size={16} />
        </button>
      </div>
    );
  }

  return null;
}
