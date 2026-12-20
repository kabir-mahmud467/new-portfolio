import { useEffect, useSyncExternalStore } from "react";
import type { CSSProperties } from "react";
import { useNavigate } from "react-router";
import { PLANETS } from "~/data/planets";
import {
  closeScanner,
  cycleScanRoute,
  getScanner,
  openScanner,
  subscribeScanner,
  toggleScanner,
} from "~/lib/scanner";
import { reticleRef } from "~/three/labels";

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || target.isContentEditable;
}

/**
 * Home-page planet scanner: press `S` (or tap the reticle button) to enter
 * scan mode. Hovering a planet or stepping with ←/→ moves the reticle and
 * updates the dossier; Enter or "Land" flies there; Esc closes.
 */
export function ScannerHUD({ disabled }: { disabled: boolean }) {
  const navigate = useNavigate();
  const scanner = useSyncExternalStore(subscribeScanner, getScanner, getScanner);
  const planet = PLANETS.find((item) => item.route === scanner.route) ?? PLANETS[0];

  // Close the scanner whenever we leave home, lose the 3D scene, or another
  // overlay (terminal / command palette) takes over.
  useEffect(() => {
    if (disabled) closeScanner();
  }, [disabled]);

  useEffect(
    () => () => {
      closeScanner();
      reticleRef.el = null;
    },
    [],
  );

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (disabled || isEditableTarget(event.target)) return;
      if (event.metaKey || event.ctrlKey || event.altKey) return;

      if (event.key === "s" || event.key === "S") {
        event.preventDefault();
        toggleScanner();
        return;
      }
      if (!getScanner().open) return;
      if (event.key === "Escape") {
        event.preventDefault();
        closeScanner();
        return;
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        cycleScanRoute(-1);
        return;
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        cycleScanRoute(1);
        return;
      }
      if (event.key === "Enter") {
        const current = getScanner();
        if (!current.open || !current.route) return;
        event.preventDefault();
        closeScanner();
        navigate(current.route);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [disabled, navigate]);

  const style = { "--scan-color": planet.color } as CSSProperties;

  return (
    <>
      {!scanner.open ? (
        <button
          type="button"
          className="scan-trigger"
          onClick={() => openScanner()}
          disabled={disabled}
          aria-label="Scan planets (S)"
          title="Scan planets — press S"
        >
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6">
            <circle cx="12" cy="12" r="5.5" />
            <circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none" />
            <path d="M12 2.5v4M12 17.5v4M2.5 12h4M17.5 12h4" strokeLinecap="round" />
          </svg>
          <kbd aria-hidden="true">S</kbd>
        </button>
      ) : null}

      {scanner.open ? (
        <>
          <div
            className="scan-reticle"
            ref={(element) => {
              reticleRef.el = element;
            }}
            style={style}
            aria-hidden="true"
          >
            <span className="scan-reticle__ring" />
            <span className="scan-reticle__corner scan-reticle__corner--tl" />
            <span className="scan-reticle__corner scan-reticle__corner--tr" />
            <span className="scan-reticle__corner scan-reticle__corner--bl" />
            <span className="scan-reticle__corner scan-reticle__corner--br" />
            <span className="scan-reticle__tag">TARGET</span>
          </div>

          <aside className="scan-hud" style={style} role="status" aria-live="polite">
            <div className="scan-hud__head">
              <span className="scan-hud__pulse" aria-hidden="true" />
              <span className="scan-hud__eyebrow">
                Scanning · planet {planet.index}/{PLANETS.length}
              </span>
              <button type="button" className="scan-hud__close" onClick={closeScanner} aria-label="Close scanner">
                esc ✕
              </button>
            </div>

            <h2 className="scan-hud__name">
              {planet.name}
              <span>{planet.className}</span>
            </h2>

            <p className="scan-hud__note">{planet.note}</p>

            <dl className="scan-hud__readings">
              {planet.readings.map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>

            <div className="scan-hud__foot">
              <div className="scan-hud__nav">
                <button type="button" onClick={() => cycleScanRoute(-1)} aria-label="Previous planet">
                  ←
                </button>
                <button type="button" onClick={() => cycleScanRoute(1)} aria-label="Next planet">
                  →
                </button>
              </div>
              <button
                type="button"
                className="scan-hud__land"
                onClick={() => {
                  closeScanner();
                  navigate(planet.route);
                }}
              >
                Land on {planet.name} <span aria-hidden="true">→</span>
              </button>
            </div>

            <p className="scan-hud__hint">← → target · Enter to land · Esc to close</p>
          </aside>
        </>
      ) : null}
    </>
  );
}
