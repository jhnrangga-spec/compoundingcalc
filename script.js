/* ================================================================
   THE MAGIC OF COMPOUNDING — Interactive logic
   ================================================================ */

/* ---------- HELPERS ---------- */
const fmtIDR = (n) => {
    if (!isFinite(n)) return "Rp 0";
    return "Rp " + Math.round(n).toLocaleString("id-ID");
};
const fmtShort = (n) => {
    if (n >= 1e12) return (n / 1e12).toFixed(2) + " T";
    if (n >= 1e9) return (n / 1e9).toFixed(2) + " M";
    if (n >= 1e6) return (n / 1e6).toFixed(1) + " jt";
    if (n >= 1e3) return (n / 1e3).toFixed(0) + "rb";
    return Math.round(n).toString();
};

/* Shared Chart.js defaults for a cohesive elegant look */
if (window.Chart) {
    Chart.defaults.color = "#a0a7b4";
    Chart.defaults.font.family = "Inter, system-ui, sans-serif";
    Chart.defaults.font.size = 12;
    Chart.defaults.borderColor = "rgba(255,255,255,0.06)";
}

const GOLD = "#d4af37";
const GOLD_BRIGHT = "#f0c857";
const ACCENT = "#7cdfb5";
const DANGER = "#ef6b6b";

/* ================================================================
   1) PENNY DOUBLING STORY
   ================================================================ */
(function pennyStory() {
    const days = 30;
    const labels = [];
    const values = [];
    // Day 1 = first doubling → 2 rupiah; Day 30 = 2^30 ≈ 1,07 miliar
    for (let d = 1; d <= days; d++) {
        labels.push("Hari " + d);
        values.push(Math.pow(2, d));
    }

    const result = values[days - 1];
    document.getElementById("pennyResult").textContent = fmtIDR(result);

    const ctx = document.getElementById("pennyChart");
    if (!ctx) return;
    new Chart(ctx, {
        type: "line",
        data: {
            labels,
            datasets: [
                {
                    label: "Pilihan B: 1 rupiah digandakan",
                    data: values,
                    borderColor: GOLD_BRIGHT,
                    backgroundColor: "rgba(212,175,55,0.15)",
                    fill: true,
                    tension: 0.3,
                    pointRadius: 0,
                    pointHoverRadius: 5,
                    pointHoverBackgroundColor: GOLD_BRIGHT,
                    borderWidth: 2.5,
                },
                {
                    label: "Pilihan A: Rp 100 juta (tetap)",
                    data: Array(days).fill(100_000_000),
                    borderColor: "rgba(160,167,180,0.6)",
                    borderDash: [6, 6],
                    fill: false,
                    pointRadius: 0,
                    borderWidth: 1.5,
                },
            ],
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: { mode: "index", intersect: false },
            plugins: {
                legend: { position: "top", labels: { usePointStyle: true, boxWidth: 8 } },
                tooltip: {
                    backgroundColor: "#151922",
                    borderColor: "rgba(255,255,255,0.1)",
                    borderWidth: 1,
                    padding: 12,
                    callbacks: {
                        label: (ctx) => ctx.dataset.label + ": " + fmtIDR(ctx.parsed.y),
                    },
                },
            },
            scales: {
                x: { grid: { display: false } },
                y: {
                    grid: { color: "rgba(255,255,255,0.04)" },
                    ticks: { callback: (v) => "Rp " + fmtShort(v) },
                },
            },
        },
    });
})();

/* ================================================================
   2) COMPOUND INTEREST CALCULATOR (Financial & Investment)
   Monthly compounding, with optional monthly contribution.
   Formula: FV = P(1+r)^n + PMT * [((1+r)^n - 1) / r]
   Where r = annual rate / 12, n = years * 12
   ================================================================ */
(function compoundCalculator() {
    const els = {
        principal: document.getElementById("principal"),
        principalRange: document.getElementById("principalRange"),
        monthly: document.getElementById("monthly"),
        monthlyRange: document.getElementById("monthlyRange"),
        rate: document.getElementById("rate"),
        rateDisplay: document.getElementById("rateDisplay"),
        years: document.getElementById("years"),
        yearsDisplay: document.getElementById("yearsDisplay"),
        finalValue: document.getElementById("finalValue"),
        totalContribution: document.getElementById("totalContribution"),
        totalInterest: document.getElementById("totalInterest"),
        multiplier: document.getElementById("multiplier"),
    };

    /* Compute projections per year for chart */
    function project(P, PMT, annualRatePct, years) {
        const r = annualRatePct / 100 / 12;
        const points = [];
        let balance = P;
        let contributed = P;
        points.push({ year: 0, balance, contributed, interest: 0 });

        for (let y = 1; y <= years; y++) {
            // compound 12 months
            for (let m = 0; m < 12; m++) {
                balance = balance * (1 + r) + PMT;
                contributed += PMT;
            }
            points.push({
                year: y,
                balance,
                contributed,
                interest: balance - contributed,
            });
        }
        return points;
    }

    /* Chart */
    const chartCtx = document.getElementById("growthChart");
    let chart;
    if (chartCtx && window.Chart) {
        chart = new Chart(chartCtx, {
            type: "line",
            data: {
                labels: [],
                datasets: [
                    {
                        label: "Total Setoran",
                        data: [],
                        borderColor: "rgba(160,167,180,0.7)",
                        backgroundColor: "rgba(160,167,180,0.08)",
                        fill: true,
                        pointRadius: 0,
                        borderWidth: 2,
                        tension: 0.3,
                    },
                    {
                        label: "Nilai Portofolio",
                        data: [],
                        borderColor: GOLD_BRIGHT,
                        backgroundColor: "rgba(212,175,55,0.18)",
                        fill: true,
                        pointRadius: 0,
                        pointHoverRadius: 5,
                        borderWidth: 2.5,
                        tension: 0.3,
                    },
                ],
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                interaction: { mode: "index", intersect: false },
                plugins: {
                    legend: { position: "top", labels: { usePointStyle: true, boxWidth: 8 } },
                    tooltip: {
                        backgroundColor: "#151922",
                        borderColor: "rgba(255,255,255,0.1)",
                        borderWidth: 1,
                        padding: 12,
                        callbacks: {
                            label: (ctx) =>
                                ctx.dataset.label + ": " + fmtIDR(ctx.parsed.y),
                        },
                    },
                },
                scales: {
                    x: {
                        grid: { display: false },
                        title: { display: true, text: "Tahun", color: "#6b7280" },
                    },
                    y: {
                        grid: { color: "rgba(255,255,255,0.04)" },
                        ticks: { callback: (v) => "Rp " + fmtShort(v) },
                    },
                },
            },
        });
    }

    function recalc() {
        const P = Math.max(0, parseFloat(els.principal.value) || 0);
        const PMT = Math.max(0, parseFloat(els.monthly.value) || 0);
        const rate = parseFloat(els.rate.value) || 0;
        const years = Math.max(1, parseInt(els.years.value) || 1);

        const points = project(P, PMT, rate, years);
        const last = points[points.length - 1];

        els.finalValue.textContent = fmtIDR(last.balance);
        els.totalContribution.textContent = fmtIDR(last.contributed);
        els.totalInterest.textContent = fmtIDR(last.interest);
        const mult = last.contributed > 0 ? last.balance / last.contributed : 0;
        els.multiplier.textContent = mult.toFixed(2) + "x";

        els.rateDisplay.textContent = rate + "%";
        els.yearsDisplay.textContent = years + " tahun";

        if (chart) {
            chart.data.labels = points.map((p) => "Thn " + p.year);
            chart.data.datasets[0].data = points.map((p) => p.contributed);
            chart.data.datasets[1].data = points.map((p) => p.balance);
            chart.update("none");
        }

        /* highlight active preset */
        document.querySelectorAll(".preset").forEach((btn) => {
            btn.classList.toggle(
                "active",
                parseFloat(btn.dataset.rate) === rate
            );
        });
    }

    /* Sync number & range inputs bi-directionally */
    function bindPair(numInput, rangeInput) {
        numInput.addEventListener("input", () => {
            const v = Math.min(
                parseFloat(rangeInput.max),
                Math.max(0, parseFloat(numInput.value) || 0)
            );
            rangeInput.value = v;
            recalc();
        });
        rangeInput.addEventListener("input", () => {
            numInput.value = rangeInput.value;
            recalc();
        });
    }
    bindPair(els.principal, els.principalRange);
    bindPair(els.monthly, els.monthlyRange);

    els.rate.addEventListener("input", recalc);
    els.years.addEventListener("input", recalc);

    document.querySelectorAll(".preset").forEach((btn) => {
        btn.addEventListener("click", () => {
            els.rate.value = btn.dataset.rate;
            recalc();
        });
    });

    recalc();
})();

/* ================================================================
   3) SKILL 1% BETTER — (1 + r)^d
   ================================================================ */
(function skillCompounding() {
    const rateInput = document.getElementById("skillRate");
    const rateLabel = document.getElementById("skillRateLabel");
    const out30 = document.getElementById("skill30");
    const out180 = document.getElementById("skill180");
    const out365 = document.getElementById("skill365");

    const chartCtx = document.getElementById("skillChart");
    let chart;
    if (chartCtx && window.Chart) {
        chart = new Chart(chartCtx, {
            type: "line",
            data: {
                labels: Array.from({ length: 13 }, (_, i) => "Bln " + i),
                datasets: [
                    {
                        label: "Kemajuan skill (x dari awal)",
                        data: [],
                        borderColor: GOLD_BRIGHT,
                        backgroundColor: "rgba(212,175,55,0.16)",
                        fill: true,
                        tension: 0.3,
                        pointRadius: 0,
                        pointHoverRadius: 5,
                        borderWidth: 2.5,
                    },
                    {
                        label: "Baseline (tidak berkembang)",
                        data: Array(13).fill(1),
                        borderColor: "rgba(160,167,180,0.5)",
                        borderDash: [6, 6],
                        pointRadius: 0,
                        borderWidth: 1.5,
                    },
                ],
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                interaction: { mode: "index", intersect: false },
                plugins: {
                    legend: { position: "top", labels: { usePointStyle: true, boxWidth: 8 } },
                    tooltip: {
                        backgroundColor: "#151922",
                        borderColor: "rgba(255,255,255,0.1)",
                        borderWidth: 1,
                        padding: 12,
                        callbacks: {
                            label: (ctx) =>
                                ctx.dataset.label + ": " + ctx.parsed.y.toFixed(2) + "x",
                        },
                    },
                },
                scales: {
                    x: { grid: { display: false } },
                    y: {
                        grid: { color: "rgba(255,255,255,0.04)" },
                        ticks: { callback: (v) => v + "x" },
                    },
                },
            },
        });
    }

    function recalc() {
        const r = parseFloat(rateInput.value) / 100;
        rateLabel.textContent = (r * 100).toFixed(1).replace(/\.0$/, "") + "%";

        const d30 = Math.pow(1 + r, 30);
        const d180 = Math.pow(1 + r, 180);
        const d365 = Math.pow(1 + r, 365);

        out30.textContent = d30.toFixed(2) + "x";
        out180.textContent = d180.toFixed(2) + "x";
        out365.textContent = d365.toFixed(2) + "x";

        if (chart) {
            const data = [];
            for (let m = 0; m <= 12; m++) {
                data.push(Math.pow(1 + r, m * 30));
            }
            chart.data.datasets[0].data = data;
            chart.update("none");
        }
    }

    rateInput.addEventListener("input", recalc);
    recalc();
})();

/* ================================================================
   Small UX: highlight active nav link on scroll
   ================================================================ */
(function scrollSpy() {
    const links = document.querySelectorAll(".nav-links a");
    const sections = Array.from(links)
        .map((a) => document.querySelector(a.getAttribute("href")))
        .filter(Boolean);

    function onScroll() {
        const y = window.scrollY + 120;
        let active = sections[0];
        for (const s of sections) {
            if (s.offsetTop <= y) active = s;
        }
        links.forEach((a) => {
            a.classList.toggle(
                "active",
                a.getAttribute("href") === "#" + active.id
            );
        });
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
})();
