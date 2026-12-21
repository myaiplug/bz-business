import { r as __toESM } from "../_runtime.mjs";
import { Wt as require_react, y as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/routes-Cu5u_z2L.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var PROOFS = [
	{
		name: "CoProducer",
		href: "https://myaiplug.github.io/coproducer-web/index.html",
		note: "Local LUFS and repair"
	},
	{
		name: "Liminal StemSplit",
		href: "https://github.com/myaiplug/liminal-stemsplit",
		note: "Local stem separation"
	},
	{
		name: "ScrewAI",
		href: "https://myaiplug.github.io/ScrewAI-App/",
		note: "Chopped and screwed library"
	},
	{
		name: "HalfScrew",
		href: "https://myaiplug.github.io/halfscrew/",
		note: "Slow-motion Web Audio"
	},
	{
		name: "NoDAW Labs",
		href: "https://nodaw-labs-hub.vercel.app/",
		note: "Live product directory"
	},
	{
		name: "GitHub",
		href: "https://github.com/myaiplug",
		note: "Source of record"
	}
];
var MINDS = [
	{
		id: "fluid",
		label: "Fluid reasoning",
		line: "How fast a new pattern yields. Untested until a timed battery exists."
	},
	{
		id: "synthesis",
		label: "Creative synthesis",
		line: "Joining audio, interface, and AI into one instrument. The visible public record."
	},
	{
		id: "domain",
		label: "Domain expertise",
		line: "Session craft: loudness, stems, local tools. Deep, and easy to hide inside more prototypes."
	}
];
function Home() {
	const [path, setPath] = (0, import_react.useState)("five");
	const [mind, setMind] = (0, import_react.useState)("synthesis");
	const activeMind = (0, import_react.useMemo)(() => MINDS.find((m) => m.id === mind) ?? MINDS[1], [mind]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "relative min-h-screen overflow-x-hidden bg-bg text-fg",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				"aria-hidden": true,
				className: "pointer-events-none fixed inset-0 opacity-[0.07]",
				style: { backgroundImage: "radial-gradient(circle at 20% 10%, var(--color-violet), transparent 32%), radial-gradient(circle at 80% 30%, var(--color-cyan), transparent 28%)" }
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "relative z-10 mx-auto flex max-w-6xl items-start justify-between px-5 pt-6 text-xs tracking-[0.14em] text-muted uppercase",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "#fork",
						className: "text-fg",
						children: "BZ / JUTZ"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "hidden sm:block",
						children: "Private assessment, visualized"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "#fork",
						className: "text-fg",
						children: "The fork"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "relative z-10 mx-auto grid max-w-6xl gap-10 px-5 pt-16 pb-20 md:grid-cols-[1.1fr_0.9fr] md:items-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs tracking-[0.18em] text-muted uppercase",
						children: "Louisville · Audio / AI / Software"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
						className: "mt-4 font-serif text-6xl leading-[0.9] italic text-fg sm:text-7xl",
						children: ["Creative", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "mt-1 block font-sans text-5xl font-semibold not-italic tracking-tight sm:text-6xl",
							children: "TECHNOLOGIST."
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-6 max-w-md text-base leading-relaxed text-muted",
						children: "A willingness to experiment with emerging technology. That combination can be commercially valuable. The threat is staying a perpetual inventor."
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative mx-auto flex h-72 w-72 items-center justify-center sm:h-80 sm:w-80",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "absolute inset-4 rounded-full",
							style: {
								background: mind === "fluid" ? "conic-gradient(from 40deg, #67e8f9, #a78bfa, #f2f2f2, #67e8f9)" : mind === "domain" ? "conic-gradient(from 200deg, #cbd5e1, #64748b, #a78bfa, #e2e8f0)" : "conic-gradient(from 120deg, #a78bfa, #67e8f9, #f0abfc, #a78bfa)",
								animation: "spin-slow 22s linear infinite, floaty 7s ease-in-out infinite",
								boxShadow: "0 0 80px color-mix(in oklab, var(--color-violet) 40%, transparent)"
							}
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-10 rounded-full bg-bg/40 backdrop-blur-sm" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "relative z-10 max-w-40 text-center text-sm text-fg",
							children: activeMind.label
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "relative z-10 mx-auto max-w-6xl px-5 pb-16",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-xs tracking-[0.16em] text-muted uppercase",
						children: "Where the mind actually sits"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 max-w-xl text-muted",
						children: "Not a score. Three different abilities. Distinguishing them changes the career read. Tap one. The sphere follows."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-6 grid gap-3 md:grid-cols-3",
						children: MINDS.map((item) => {
							const on = mind === item.id;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setMind(item.id),
								className: "rounded-2xl border px-4 py-5 text-left",
								style: {
									borderColor: on ? "var(--color-violet)" : "var(--color-line)",
									background: on ? "color-mix(in oklab, var(--color-violet) 12%, var(--color-surface))" : "var(--color-surface)"
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block text-base text-fg",
									children: item.label
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "mt-2 block text-sm leading-relaxed text-muted",
									children: item.line
								})]
							}, item.id);
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-sm text-dim",
						children: "A 25-question battery (abstract, numerical, verbal, working memory, spatial) was proposed to test a 120–130 hypothesis. It was not administered. No number is claimed here."
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				id: "fork",
				className: "relative z-10 mx-auto max-w-6xl px-5 pb-20",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-xs tracking-[0.16em] text-muted uppercase",
						children: "The fork"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 max-w-2xl text-lg leading-snug text-fg",
						children: "Three more years. Fifty more applications and very little to show. Or five products finished, validated, positioned, and sold."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-6 flex flex-wrap gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setPath("fifty"),
							className: "min-h-11 rounded-full border px-5 text-sm",
							style: {
								borderColor: path === "fifty" ? "var(--color-warn)" : "var(--color-line)",
								color: path === "fifty" ? "var(--color-warn)" : "var(--color-muted)"
							},
							children: "Fifty inventions"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setPath("five"),
							className: "min-h-11 rounded-full border px-5 text-sm",
							style: {
								borderColor: path === "five" ? "var(--color-cyan)" : "var(--color-line)",
								color: path === "five" ? "var(--color-cyan)" : "var(--color-muted)"
							},
							children: "Five finished products"
						})]
					}),
					path === "fifty" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-8",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "max-w-lg text-sm leading-relaxed text-muted",
							children: "Perpetual invention without operational discipline. The field fills with unfinished tools. Commercially thin. The assessment names this as the largest threat."
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-6 grid grid-cols-5 gap-2 sm:grid-cols-10",
							"aria-label": "Fifty unfinished marks",
							children: Array.from({ length: 50 }, (_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
								className: "aspect-square rounded-sm",
								style: {
									background: "color-mix(in oklab, var(--color-warn) 35%, var(--color-surface))",
									opacity: .35 + i % 7 * .08
								}
							}, i))
						})]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
						className: "mt-8 grid gap-3 sm:grid-cols-5",
						children: [
							"Finish",
							"Validate",
							"Position",
							"Sell",
							"Keep"
						].map((step, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "rounded-2xl border border-line bg-surface px-4 py-5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "text-xs tracking-widest text-cyan",
								children: ["0", i + 1]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-lg text-fg",
								children: step
							})]
						}, step))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-6 text-sm text-muted",
						children: "The second outcome is considerably more valuable."
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "relative z-10 mx-auto max-w-6xl px-5 pb-24",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-xs tracking-[0.16em] text-muted uppercase",
						children: "Proof already public"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-6 divide-y divide-line border-y border-line",
						children: PROOFS.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: item.href,
							target: "_blank",
							rel: "noreferrer",
							className: "flex min-h-14 items-center justify-between gap-4 py-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-fg",
								children: item.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-sm text-muted",
								children: item.note
							})]
						}) }, item.name))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-8 text-xs text-dim",
						children: "Reading of an outside assessment. Not a clinical IQ result. Built in Louisville."
					})
				]
			})
		]
	});
}
export { Home as component };
