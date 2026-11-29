export function WaybillModal() {
    return (
        <div
            aria-hidden="true"
            aria-labelledby="waybillModalTitle"
            aria-modal="true"
            className="modal-backdrop"
            id="waybillModal"
            role="dialog"
        >
            <div className="modal-panel" style={{ maxWidth: "560px" }}>
                <div className="modal-top">
                    <div>
                        <span className="section-index section-index--on-dark" style={{ marginBottom: "0.25rem" }}>
                            Waybill Telemetry
                        </span>
                        <h2 className="modal-title" id="waybillModalTitle">DYSTY-2026-NG</h2>
                    </div>
                    <button aria-label="Close waybill modal" className="modal-close-btn" id="closeWaybillModal" type="button">
                        <svg fill="none" height="18" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" width="18">
                            <line x1="18" x2="6" y1="6" y2="18" />
                            <line x1="6" x2="18" y1="6" y2="18" />
                        </svg>
                    </button>
                </div>
                <p
                    id="waybillCorridorText"
                    style={{ fontFamily: "var(--font-mono)", fontSize: "0.78rem", color: "var(--cargo-orange)", marginBottom: "1.25rem" }}
                >
                    CORRIDOR: INTERNATIONAL CARGO → NIGERIA NATIONWIDE DELIVERY
                </p>
                <div
                    id="waybillEventsList"
                    style={{ display: "flex", flexDirection: "column", gap: "1rem", borderLeft: "2px solid var(--cargo-orange)", paddingLeft: "1.15rem" }}
                />
            </div>
        </div>
    );
}
