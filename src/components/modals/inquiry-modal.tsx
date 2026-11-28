export function InquiryModal() {
    return (
        <div
            aria-hidden="true"
            aria-labelledby="inquiryModalTitle"
            aria-modal="true"
            className="modal-backdrop"
            id="inquiryModal"
            role="dialog"
        >
            <div className="modal-panel">
                <div className="modal-top">
                    <div>
                        <span className="section-index section-index--on-dark" style={{ marginBottom: "0.25rem" }}>
                            Instant Estimator &amp; Cargo Desk
                        </span>
                        <h2 className="modal-title" id="inquiryModalTitle">Calculate Rate &amp; Book Freight</h2>
                    </div>
                    <button aria-label="Close inquiry modal" className="modal-close-btn" id="closeInquiryModal" type="button">
                        <svg fill="none" height="18" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" width="18">
                            <line x1="18" x2="6" y1="6" y2="18" />
                            <line x1="6" x2="18" y1="6" y2="18" />
                        </svg>
                    </button>
                </div>

                <div className="rate-estimator-card">
                    <div>
                        <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem", color: "rgba(255,255,255,0.68)", letterSpacing: "0.1em" }}>
                            ESTIMATED FREIGHT CHARGE
                        </div>
                        <div
                            id="estimatedRateDisplay"
                            style={{ fontFamily: "var(--font-display)", fontSize: "1.75rem", fontWeight: 800, color: "var(--cargo-orange)", lineHeight: 1.15, marginTop: "0.2rem" }}
                        >
                            $680.00
                        </div>
                        <div
                            id="estimatedTransitDisplay"
                            style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "rgba(255,255,255,0.75)", marginTop: "0.25rem" }}
                        >
                            Est. Transit: 3–5 Business Days • Includes Handling
                        </div>
                    </div>
                    <div aria-label="Select Currency" className="currency-toggle-group" role="group">
                        <button className="currency-btn is-active" data-currency="USD" type="button">USD ($)</button>
                        <button className="currency-btn" data-currency="NGN" type="button">NGN (₦)</button>
                    </div>
                </div>

                <form id="cargoInquiryForm" noValidate>
                    <div className="inquiry-grid">
                        <div className="field-group">
                            <label className="field-label" htmlFor="divisionSelect">DYSTY Division</label>
                            <select className="field-input" id="divisionSelect" name="divisionSelect">
                                <option value="DYSTY AIR">DYSTY AIR — International Air Cargo</option>
                                <option value="DYSTY ROAD">DYSTY ROAD — Road Freight &amp; Haulage</option>
                                <option value="DYSTY EXPRESS">DYSTY EXPRESS — Parcels &amp; Express Delivery</option>
                                <option value="DYSTY NATIONWIDE">DYSTY NATIONWIDE — Door-to-Door Nigerian Delivery</option>
                            </select>
                        </div>
                        <div className="field-group">
                            <label className="field-label" htmlFor="corridorTierSelect">Corridor Tier</label>
                            <select className="field-input" id="corridorTierSelect" name="corridorTierSelect">
                                <option value="International Cargo">International Cargo</option>
                                <option value="Africa-Wide Distribution">Africa-Wide Distribution</option>
                                <option value="Nationwide Nigeria Delivery">Nationwide Nigeria Delivery</option>
                            </select>
                        </div>
                        <div className="field-group field-group--full">
                            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                                <label className="field-label" htmlFor="cargoWeightRange">Estimated Cargo Weight</label>
                                <span id="cargoWeightLabel" style={{ fontFamily: "var(--font-mono)", fontSize: "0.78rem", fontWeight: 700, color: "var(--cargo-orange)" }}>
                                    100 KG
                                </span>
                            </div>
                            <input
                                id="cargoWeightRange"
                                max="5000"
                                min="10"
                                step="10"
                                style={{ accentColor: "#F47721", cursor: "pointer", marginTop: "0.25rem" }}
                                type="range"
                                value="100"
                                readOnly
                            />
                        </div>
                        <div className="field-group">
                            <label className="field-label" htmlFor="clientName">Name or Organization</label>
                            <input className="field-input" id="clientName" name="clientName" placeholder="Enter your name or company" required type="text" />
                        </div>
                        <div className="field-group">
                            <label className="field-label" htmlFor="clientEmail">Email Address</label>
                            <input className="field-input" id="clientEmail" name="clientEmail" placeholder="name@organization.com" required type="email" />
                        </div>
                        <div className="field-group field-group--full">
                            <label className="field-label" htmlFor="cargoBrief">Origin, Destination &amp; Cargo Notes</label>
                            <textarea className="field-input" id="cargoBrief" name="cargoBrief" placeholder="Specify origin city/country, Nigerian or African destination, and cargo description..." required />
                        </div>
                        <div className="field-group field-group--full" style={{ marginTop: "0.35rem" }}>
                            <button className="btn btn-primary" style={{ width: "100%" }} type="submit">
                                Lock Estimate &amp; Submit Freight Inquiry
                                <svg fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                                    <line x1="5" x2="19" y1="12" y2="12" />
                                    <polyline points="12 5 19 12 12 19" />
                                </svg>
                            </button>
                        </div>
                    </div>
                    <div aria-live="polite" className="inquiry-status" id="inquiryStatus" role="status" />
                </form>
            </div>
        </div>
    );
}
