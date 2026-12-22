import { r as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as require_jsx_runtime, t as QueryClientProvider } from "../_libs/react+tanstack__react-query.mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { c as createFileRoute, d as useRouter, f as notFound, i as HeadContent, l as createRootRouteWithContext, o as createRouter, r as Scripts, s as Outlet, u as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { A as Flag, B as CircleDollarSign, C as Leaf, D as Handshake, E as Info, F as Cpu, G as ChartNoAxesCombined, H as ChevronRight, I as Compass, J as ArrowUpRight, K as ChartColumn, L as Coins, M as FileCheckCorner, N as Facebook, O as Gauge, P as Database, Q as Activity, R as Cog, S as Linkedin, T as Instagram, U as ChevronDown, V as CircleCheck, W as Check, X as ArrowLeft, Y as ArrowRight, Z as ArrowDown, _ as Pause, a as Tablet, b as Menu, c as ShieldCheck, d as RotateCcw, f as Repeat2, g as Phone, h as Play, i as Users, j as FingerprintPattern, k as FlaskConical, l as Send, m as Radio, n as X, o as Sun, p as Recycle, q as Briefcase, r as Workflow, s as Sprout, t as Zap, u as ScanLine, v as Network, w as Landmark, x as MapPin, y as Microscope, z as ClipboardCheck } from "../_libs/lucide-react.mjs";
import { t as Slot } from "../_libs/radix-ui__react-slot.mjs";
import { n as clsx, t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-BCgvDk0r.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var styles_default = "/assets/styles-CZwPRO7A.css";
function reportLovableError(error, context = {}) {
	if (typeof window === "undefined") return;
	window.__lovableEvents?.captureException?.(error, {
		source: "react_error_boundary",
		route: window.location.pathname,
		...context
	}, {
		mechanism: "react_error_boundary",
		handled: false,
		severity: "error"
	});
	const message = error instanceof Response ? `Response ${error.status}${error.url ? ` at ${error.url}` : ""}` : error instanceof Error ? error.message : String(error);
	const stack = error instanceof Error ? error.stack : void 0;
	window.__lovableReportRuntimeError?.({
		message,
		...stack !== void 0 && { stack },
		filename: window.location.pathname
	});
}
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
var buttonVariants = cva("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", {
	variants: {
		variant: {
			brand: "bg-primary text-primary-foreground hover:bg-deep rounded-sm font-medium shadow-none",
			hero: "bg-background text-primary hover:bg-secondary rounded-sm shadow-none",
			heroOutline: "border border-inverse/60 bg-transparent text-inverse hover:bg-inverse/10 rounded-sm shadow-none",
			inverse: "border border-inverse/40 text-inverse bg-transparent hover:bg-inverse/10 rounded-sm shadow-none",
			nav: "bg-transparent text-foreground hover:text-primary px-0 shadow-none",
			cycle: "border border-border bg-transparent text-muted-foreground hover:bg-secondary rounded-sm shadow-none",
			default: "bg-primary text-primary-foreground shadow hover:bg-primary/90",
			destructive: "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90",
			outline: "border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground",
			secondary: "bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80",
			ghost: "hover:bg-accent hover:text-accent-foreground",
			link: "text-primary underline-offset-4 hover:underline"
		},
		size: {
			default: "h-9 px-4 py-2",
			sm: "h-8 rounded-md px-3 text-xs",
			lg: "h-10 rounded-md px-8",
			icon: "h-9 w-9"
		}
	},
	defaultVariants: {
		variant: "default",
		size: "default"
	}
});
var Button = import_react.forwardRef(({ className, variant, size, asChild = false, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(asChild ? Slot : "button", {
		className: cn(buttonVariants({
			variant,
			size,
			className
		})),
		ref,
		...props
	});
});
Button.displayName = "Button";
var logo_transparent_default = "/assets/logo-transparent-D9lilh1r.png";
var moreLinks = [
	["/carbon-markets", "Carbon Markets & Climate Finance"],
	["/climate-business-models", "Climate Business Models"],
	["/partners", "Partners & Engagement"],
	["/impact", "Impact Priorities"],
	["/why-africa-climate-actions", "Why Africa Climate Actions"]
];
var navLinks = [
	["/", "Home"],
	["/about", "About Us"],
	["/services", "Solutions"],
	["/projects", "Projects"],
	["/digital-mrv", "Digital MRV"]
];
function Brand() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
		to: "/",
		className: "brand",
		"aria-label": "Africa Climate Actions home",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src: logo_transparent_default,
			alt: "Africa Climate Actions — People | Partnerships | Resilient Africa",
			width: "1151",
			height: "350"
		})
	});
}
function SiteHeader() {
	const [open, setOpen] = (0, import_react.useState)(false);
	const [more, setMore] = (0, import_react.useState)(false);
	const [mobileMore, setMobileMore] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: "site-header",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "shell header-inner",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Brand, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
					className: "desktop-nav",
					"aria-label": "Main navigation",
					children: [
						navLinks.map(([to, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to,
							className: "nav-link",
							children: label
						}, to)),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "nav-more",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "nav",
								"aria-expanded": more,
								onClick: () => setMore(!more),
								onKeyDown: (e) => {
									if (e.key === "Escape") setMore(false);
								},
								children: ["More ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {})]
							}), more && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "nav-menu",
								children: moreLinks.map(([to, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to,
									onClick: () => setMore(false),
									children: label
								}, to))
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							variant: "brand",
							size: "lg",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/contact",
								children: ["Let’s Talk ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {})]
							})
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "ghost",
					size: "icon",
					className: "mobile-toggle",
					"aria-label": open ? "Close navigation" : "Open navigation",
					"aria-expanded": open,
					onClick: () => setOpen(!open),
					children: open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, {})
				})
			]
		}), open && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
			className: "mobile-nav",
			"aria-label": "Mobile navigation",
			children: [
				navLinks.map(([to, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to,
					onClick: () => setOpen(false),
					children: label
				}, to)),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					className: "mobile-more-trigger",
					type: "button",
					"aria-expanded": mobileMore,
					onClick: () => setMobileMore(!mobileMore),
					children: ["More ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {})]
				}),
				mobileMore && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mobile-more-links",
					children: moreLinks.map(([to, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to,
						onClick: () => {
							setMobileMore(false);
							setOpen(false);
						},
						children: label
					}, to))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/contact",
					onClick: () => setOpen(false),
					children: "Let’s Talk"
				})
			]
		})]
	});
}
function ContactBand() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "contact-band",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "shell contact-band-inner",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Build the next climate solution with us." }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Bring your project, your ambition, or your next big question. Let’s explore what we can build together." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				className: "cta",
				asChild: true,
				variant: "brand",
				size: "lg",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/contact",
					children: ["Partner With Us ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {})]
				})
			})]
		})
	});
}
function SiteFooter() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
		className: "site-footer",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "shell",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "footer-grid",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "footer-brand-column",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Brand, {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "footer-about",
								children: "Climate solutions for cleaner energy, productive agriculture, stronger businesses, and resilient communities across Africa."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "social-row",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: "https://www.linkedin.com",
										target: "_blank",
										rel: "noopener noreferrer",
										"aria-label": "Africa Climate Actions on LinkedIn",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Linkedin, {})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: "https://www.instagram.com",
										target: "_blank",
										rel: "noopener noreferrer",
										"aria-label": "Africa Climate Actions on Instagram",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Instagram, {})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: "https://www.facebook.com",
										target: "_blank",
										rel: "noopener noreferrer",
										"aria-label": "Africa Climate Actions on Facebook",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Facebook, {})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: "https://t.me",
										target: "_blank",
										rel: "noopener noreferrer",
										"aria-label": "Africa Climate Actions on Telegram",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, {})
									})
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "footer-heading",
						children: "Explore"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "footer-links",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/about",
								children: "About Us"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/services",
								children: "Our Solutions"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/projects",
								children: "Projects"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/digital-mrv",
								children: "Digital MRV"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/carbon-markets",
								children: "Carbon Markets & Climate Finance"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/climate-business-models",
								children: "Climate Business Models"
							})
						]
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "footer-heading",
						children: "Connect"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "footer-links",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/partners",
								children: "Partners & Engagement"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/impact",
								children: "Impact Priorities"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/why-africa-climate-actions",
								children: "Why Africa Climate Actions"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/contact",
								children: "Let’s Talk"
							})
						]
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "footer-heading",
						children: "Addis Ababa, Ethiopia"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "footer-contact",
						children: [
							"Nefas Silk Lafto Sub City,",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							"Woreda 01, Addis Ababa",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "tel:+251923275050",
								children: "+251 923 275 050"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "mailto:info@africaclimateactions.com",
								children: "info@africaclimateactions.com"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							"Commercial Registration No. NL/AA/2/0025481/2015",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							"TIN: 0083655879"
						]
					})] })
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "footer-bottom",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "© 2026 Africa Climate Actions PLC. All rights reserved.Commercial Registration No. NL/AA/2/0025481/2015 · TIN 0083655879." }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "footer-bottom-links",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "People · Partnerships · Resilient Africa" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/privacy",
						children: "Privacy Policy"
					})]
				})]
			})]
		})
	});
}
function NotFoundComponent() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-7xl font-bold text-foreground",
					children: "404"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-4 text-xl font-semibold text-foreground",
					children: "Page not found"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "The page you're looking for doesn't exist or has been moved."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Go home"
					})
				})
			]
		})
	});
}
function ErrorComponent({ error, reset }) {
	console.error(error);
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		reportLovableError(error, { boundary: "tanstack_root_error_component" });
	}, [error]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-xl font-semibold tracking-tight text-foreground",
					children: "This page didn't load"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "Something went wrong on our end. You can try refreshing or head back home."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-wrap justify-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => {
							router.invalidate();
							reset();
						},
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Try again"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/",
						className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
						children: "Go home"
					})]
				})
			]
		})
	});
}
var Route$15 = createRootRouteWithContext()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "Africa Climate Actions PLC" },
			{
				name: "description",
				content: "Practical climate solutions connecting technology, finance, agriculture, energy, and data across Africa."
			},
			{
				name: "author",
				content: "Africa Climate Actions PLC"
			},
			{
				property: "og:title",
				content: "Africa Climate Actions PLC"
			},
			{
				property: "og:description",
				content: "Practical climate solutions built for Africa."
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		],
		links: [
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "icon",
				href: "/favicon.png",
				type: "image/png"
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700&display=swap"
			}
		]
	}),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFoundComponent,
	errorComponent: ErrorComponent
});
function RootShell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})] })]
	});
}
function RootComponent() {
	const { queryClient } = Route$15.useRouteContext();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(QueryClientProvider, {
		client: queryClient,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteHeader, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContactBand, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFooter, {})
		]
	});
}
var team_biruk_default = "/assets/team-biruk-B_qDbABF.jpg";
var team_dejene_default = "data:image/svg+xml,%3csvg%20width='720'%20height='860'%20viewBox='0%200%20720%20860'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cdefs%3e%3clinearGradient%20id='bg-dejene'%20x1='86'%20y1='62'%20x2='634'%20y2='820'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23EEF5F0'/%3e%3cstop%20offset='1'%20stop-color='%23D7E8D5'/%3e%3c/linearGradient%3e%3clinearGradient%20id='shirt-dejene'%20x1='244'%20y1='522'%20x2='482'%20y2='820'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23375B4D'/%3e%3cstop%20offset='1'%20stop-color='%2323483C'/%3e%3c/linearGradient%3e%3c/defs%3e%3crect%20width='720'%20height='860'%20rx='36'%20fill='url(%23bg-dejene)'/%3e%3ccircle%20cx='360'%20cy='290'%20r='184'%20fill='%23F6F1E8'%20opacity='0.9'/%3e%3cpath%20d='M298%20353C298%20273%20329%20221%20360%20221C391%20221%20422%20273%20422%20353V397H298V353Z'%20fill='%23EEC7A9'/%3e%3cpath%20d='M302%20336C314%20281%20334%20246%20360%20246C386%20246%20406%20281%20418%20336C426%20377%20415%20402%20397%20418C385%20429%20374%20435%20360%20435C346%20435%20335%20429%20323%20418C305%20402%20294%20377%20302%20336Z'%20fill='%23F0C9A8'/%3e%3cpath%20d='M311%20332C321%20285%20338%20261%20360%20261C382%20261%20399%20285%20409%20332C414%20356%20409%20378%20394%20392C386%20400%20375%20406%20360%20406C345%20406%20334%20400%20326%20392C311%20378%20306%20356%20311%20332Z'%20fill='%23D29467'%20opacity='0.22'/%3e%3cpath%20d='M304%20317C317%20281%20334%20255%20360%20255C386%20255%20403%20281%20416%20317L422%20351C399%20339%20387%20334%20360%20334C333%20334%20321%20339%20298%20351L304%20317Z'%20fill='%231A1817'/%3e%3cpath%20d='M330%20305C337%20293%20347%20287%20360%20287C373%20287%20383%20293%20390%20305C383%20286%20371%20276%20360%20276C349%20276%20337%20286%20330%20305Z'%20fill='%23111'/%3e%3cellipse%20cx='334'%20cy='349'%20rx='8.5'%20ry='10.5'%20fill='%23171717'/%3e%3cellipse%20cx='386'%20cy='349'%20rx='8.5'%20ry='10.5'%20fill='%23171717'/%3e%3cpath%20d='M350%20364C355%20370%20362%20373%20369%20373C375%20373%20381%20370%20386%20364'%20stroke='%239C6047'%20stroke-width='5'%20stroke-linecap='round'/%3e%3cpath%20d='M339%20388C350%20395%20355%20398%20360%20398C365%20398%20370%20395%20381%20388'%20stroke='%23A8644D'%20stroke-width='6'%20stroke-linecap='round'/%3e%3cpath%20d='M301%20460C321%20446%20341%20439%20360%20439C379%20439%20399%20446%20419%20460L458%20567C475%20606%20484%20654%20484%20710V860H236V710C236%20654%20245%20606%20262%20567L301%20460Z'%20fill='url(%23shirt-dejene)'/%3e%3cpath%20d='M258%20728C282%20694%20316%20676%20360%20676C404%20676%20438%20694%20462%20728L462%20860H258V728Z'%20fill='%23214A3D'%20opacity='0.95'/%3e%3cpath%20d='M290%20427L236%20560L256%20576L308%20504L290%20427Z'%20fill='%23214A3D'%20opacity='0.82'/%3e%3cpath%20d='M430%20427L484%20560L464%20576L412%20504L430%20427Z'%20fill='%23214A3D'%20opacity='0.82'/%3e%3ccircle%20cx='360'%20cy='211'%20r='49'%20fill='%23171717'/%3e%3cpath%20d='M321%20196C334%20172%20348%20156%20360%20156C372%20156%20386%20172%20399%20196L407%20220C391%20229%20378%20234%20360%20234C342%20234%20329%20229%20313%20220L321%20196Z'%20fill='%23111'/%3e%3c/svg%3e";
var team_tegen_default = "data:image/svg+xml,%3csvg%20width='720'%20height='860'%20viewBox='0%200%20720%20860'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cdefs%3e%3clinearGradient%20id='bg-tegen'%20x1='90'%20y1='55'%20x2='650'%20y2='820'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23EFF6EE'/%3e%3cstop%20offset='1'%20stop-color='%23DDEEDB'/%3e%3c/linearGradient%3e%3clinearGradient%20id='shirt-tegen'%20x1='228'%20y1='518'%20x2='500'%20y2='820'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23295E45'/%3e%3cstop%20offset='1'%20stop-color='%231B4036'/%3e%3c/linearGradient%3e%3c/defs%3e%3crect%20width='720'%20height='860'%20rx='36'%20fill='url(%23bg-tegen)'/%3e%3ccircle%20cx='360'%20cy='286'%20r='186'%20fill='%23F7F3EA'%20opacity='0.9'/%3e%3cpath%20d='M292%20346C292%20269%20325%20220%20360%20220C395%20220%20428%20269%20428%20346V394H292V346Z'%20fill='%23EAC1A0'/%3e%3cpath%20d='M297%20331C308%20280%20332%20246%20360%20246C388%20246%20412%20280%20423%20331C430%20372%20419%20398%20402%20414C389%20426%20376%20432%20360%20432C344%20432%20331%20426%20318%20414C301%20398%20290%20372%20297%20331Z'%20fill='%23F0C8A9'/%3e%3cpath%20d='M311%20325C321%20283%20338%20258%20360%20258C382%20258%20399%20283%20409%20325C415%20352%20410%20375%20395%20390C385%20400%20373%20407%20360%20407C347%20407%20335%20400%20325%20390C310%20375%20305%20352%20311%20325Z'%20fill='%23D99B6D'%20opacity='0.25'/%3e%3cpath%20d='M304%20313C316%20281%20334%20254%20360%20254C386%20254%20404%20281%20416%20313L425%20346C407%20337%20385%20333%20360%20333C335%20333%20313%20337%20295%20346L304%20313Z'%20fill='%231B1717'/%3e%3cpath%20d='M332%20303C338%20291%20350%20284%20360%20284C370%20284%20382%20291%20388%20303C381%20287%20370%20278%20360%20278C350%20278%20339%20287%20332%20303Z'%20fill='%23121212'/%3e%3cellipse%20cx='333'%20cy='347'%20rx='8.5'%20ry='10.5'%20fill='%231A1A1A'/%3e%3cellipse%20cx='387'%20cy='347'%20rx='8.5'%20ry='10.5'%20fill='%231A1A1A'/%3e%3cpath%20d='M351%20362C356%20368%20363%20371%20369%20371C374%20371%20380%20368%20385%20362'%20stroke='%23A5664E'%20stroke-width='5'%20stroke-linecap='round'/%3e%3cpath%20d='M339%20388C349%20395%20355%20398%20360%20398C365%20398%20371%20395%20381%20388'%20stroke='%23A35B4A'%20stroke-width='6'%20stroke-linecap='round'/%3e%3cpath%20d='M297%20458C314%20448%20334%20440%20360%20440C386%20440%20406%20448%20423%20458L464%20567C480%20607%20492%20655%20492%20710V860H228V710C228%20655%20240%20607%20256%20567L297%20458Z'%20fill='url(%23shirt-tegen)'/%3e%3cpath%20d='M258%20732C282%20696%20316%20678%20360%20678C404%20678%20438%20696%20462%20732L462%20860H258V732Z'%20fill='%231E4A3B'%20opacity='0.9'/%3e%3cpath%20d='M285%20426L238%20563L260%20580L310%20507L285%20426Z'%20fill='%23214D3F'%20opacity='0.82'/%3e%3cpath%20d='M435%20426L482%20563L460%20580L410%20507L435%20426Z'%20fill='%23214D3F'%20opacity='0.82'/%3e%3ccircle%20cx='360'%20cy='208'%20r='50'%20fill='%23171717'/%3e%3cpath%20d='M316%20194C329%20171%20346%20155%20360%20155C374%20155%20391%20171%20404%20194L413%20218C397%20228%20380%20233%20360%20233C340%20233%20323%20228%20307%20218L316%20194Z'%20fill='%23121212'/%3e%3c/svg%3e";
var team_esubalew_default = "data:image/svg+xml,%3csvg%20width='720'%20height='860'%20viewBox='0%200%20720%20860'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cdefs%3e%3clinearGradient%20id='bg-esubalew'%20x1='70'%20y1='40'%20x2='660'%20y2='840'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23EEF6F0'/%3e%3cstop%20offset='1'%20stop-color='%23DDE8DF'/%3e%3c/linearGradient%3e%3clinearGradient%20id='shirt-esubalew'%20x1='252'%20y1='520'%20x2='484'%20y2='820'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23224E42'/%3e%3cstop%20offset='1'%20stop-color='%23183933'/%3e%3c/linearGradient%3e%3c/defs%3e%3crect%20width='720'%20height='860'%20rx='36'%20fill='url(%23bg-esubalew)'/%3e%3ccircle%20cx='360'%20cy='286'%20r='184'%20fill='%23F8F4EE'%20opacity='0.9'/%3e%3cpath%20d='M296%20349C296%20271%20327%20223%20360%20223C393%20223%20424%20271%20424%20349V394H296V349Z'%20fill='%23E6B892'/%3e%3cpath%20d='M301%20334C314%20280%20335%20244%20360%20244C385%20244%20406%20280%20418%20334C425%20374%20412%20401%20394%20417C382%20428%20371%20434%20360%20434C349%20434%20338%20428%20326%20417C308%20401%20295%20374%20301%20334Z'%20fill='%23F0C7A9'/%3e%3cpath%20d='M311%20331C321%20286%20338%20260%20360%20260C382%20260%20399%20286%20409%20331C414%20356%20408%20374%20395%20388C385%20398%20373%20404%20360%20404C347%20404%20335%20398%20325%20388C312%20374%20306%20356%20311%20331Z'%20fill='%23D99868'%20opacity='0.23'/%3e%3cpath%20d='M304%20317C316%20283%20333%20257%20360%20257C387%20257%20404%20283%20416%20317L424%20353C404%20341%20386%20334%20360%20334C334%20334%20316%20341%20296%20353L304%20317Z'%20fill='%23171717'/%3e%3cpath%20d='M330%20306C337%20293%20349%20286%20360%20286C371%20286%20383%20293%20390%20306C382%20288%20372%20278%20360%20278C348%20278%20338%20288%20330%20306Z'%20fill='%23111111'/%3e%3cellipse%20cx='334'%20cy='349'%20rx='8.5'%20ry='10.5'%20fill='%23171717'/%3e%3cellipse%20cx='386'%20cy='349'%20rx='8.5'%20ry='10.5'%20fill='%23171717'/%3e%3cpath%20d='M349%20362C355%20369%20362%20372%20369%20372C375%20372%20381%20369%20385%20362'%20stroke='%2399644C'%20stroke-width='5'%20stroke-linecap='round'/%3e%3cpath%20d='M339%20387C348%20395%20354%20399%20360%20399C366%20399%20372%20395%20381%20387'%20stroke='%23A5654D'%20stroke-width='6'%20stroke-linecap='round'/%3e%3cpath%20d='M298%20456C316%20445%20336%20439%20360%20439C384%20439%20404%20445%20422%20456L460%20564C476%20604%20489%20654%20489%20712V860H231V712C231%20654%20244%20604%20260%20564L298%20456Z'%20fill='url(%23shirt-esubalew)'/%3e%3cpath%20d='M258%20731C282%20697%20318%20678%20360%20678C402%20678%20438%20697%20462%20731L462%20860H258V731Z'%20fill='%231A453B'%20opacity='0.92'/%3e%3cpath%20d='M282%20427L236%20564L258%20580L308%20507L282%20427Z'%20fill='%231E4336'%20opacity='0.8'/%3e%3cpath%20d='M438%20427L484%20564L462%20580L412%20507L438%20427Z'%20fill='%231E4336'%20opacity='0.8'/%3e%3ccircle%20cx='360'%20cy='210'%20r='49'%20fill='%23171717'/%3e%3cpath%20d='M323%20196C335%20173%20349%20158%20360%20158C371%20158%20385%20173%20397%20196L407%20220C390%20229%20378%20234%20360%20234C342%20234%20330%20229%20313%20220L323%20196Z'%20fill='%23121212'/%3e%3c/svg%3e";
var team_abebe_default = "data:image/svg+xml,%3csvg%20width='720'%20height='860'%20viewBox='0%200%20720%20860'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cdefs%3e%3clinearGradient%20id='bg-abebe'%20x1='72'%20y1='48'%20x2='660'%20y2='824'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23EEF4EF'/%3e%3cstop%20offset='1'%20stop-color='%23D9E9DE'/%3e%3c/linearGradient%3e%3clinearGradient%20id='shirt-abebe'%20x1='246'%20y1='524'%20x2='486'%20y2='820'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%232B5848'/%3e%3cstop%20offset='1'%20stop-color='%23163B32'/%3e%3c/linearGradient%3e%3c/defs%3e%3crect%20width='720'%20height='860'%20rx='36'%20fill='url(%23bg-abebe)'/%3e%3ccircle%20cx='360'%20cy='285'%20r='182'%20fill='%23F9F5EE'%20opacity='0.9'/%3e%3cpath%20d='M298%20349C298%20272%20329%20223%20360%20223C391%20223%20422%20272%20422%20349V394H298V349Z'%20fill='%23E7B898'/%3e%3cpath%20d='M303%20333C316%20280%20336%20245%20360%20245C384%20245%20404%20280%20416%20333C423%20374%20414%20400%20397%20415C384%20427%20372%20433%20360%20433C348%20433%20336%20427%20323%20415C306%20400%20297%20374%20303%20333Z'%20fill='%23F0C9A8'/%3e%3cpath%20d='M312%20329C322%20286%20338%20261%20360%20261C382%20261%20398%20286%20408%20329C413%20355%20407%20374%20393%20386C384%20395%20373%20402%20360%20402C347%20402%20336%20395%20327%20386C313%20374%20307%20355%20312%20329Z'%20fill='%23D99B69'%20opacity='0.24'/%3e%3cpath%20d='M304%20317C317%20282%20334%20255%20360%20255C386%20255%20403%20282%20416%20317L425%20351C404%20340%20386%20333%20360%20333C334%20333%20316%20340%20295%20351L304%20317Z'%20fill='%23181818'/%3e%3cpath%20d='M330%20306C337%20293%20348%20286%20360%20286C372%20286%20383%20293%20390%20306C383%20288%20372%20279%20360%20279C348%20279%20337%20288%20330%20306Z'%20fill='%23121212'/%3e%3cellipse%20cx='334'%20cy='348'%20rx='8.5'%20ry='10.5'%20fill='%23171717'/%3e%3cellipse%20cx='386'%20cy='348'%20rx='8.5'%20ry='10.5'%20fill='%23171717'/%3e%3cpath%20d='M349%20363C354%20370%20361%20373%20368%20373C374%20373%20380%20370%20385%20363'%20stroke='%239D6049'%20stroke-width='5'%20stroke-linecap='round'/%3e%3cpath%20d='M339%20387C349%20395%20355%20398%20360%20398C365%20398%20371%20395%20381%20387'%20stroke='%23A75E4E'%20stroke-width='6'%20stroke-linecap='round'/%3e%3cpath%20d='M300%20458C318%20446%20339%20440%20360%20440C381%20440%20402%20446%20420%20458L462%20565C478%20606%20491%20654%20491%20710V860H229V710C229%20654%20242%20606%20258%20565L300%20458Z'%20fill='url(%23shirt-abebe)'/%3e%3cpath%20d='M257%20731C281%20696%20317%20678%20360%20678C403%20678%20439%20696%20463%20731L463%20860H257V731Z'%20fill='%23214A3B'%20opacity='0.94'/%3e%3cpath%20d='M286%20423L238%20561L261%20579L309%20507L286%20423Z'%20fill='%231D4136'%20opacity='0.82'/%3e%3cpath%20d='M434%20423L482%20561L459%20579L411%20507L434%20423Z'%20fill='%231D4136'%20opacity='0.82'/%3e%3ccircle%20cx='360'%20cy='211'%20r='48'%20fill='%23171717'/%3e%3cpath%20d='M322%20196C334%20172%20348%20156%20360%20156C372%20156%20386%20172%20398%20196L407%20220C391%20230%20378%20235%20360%20235C342%20235%20329%20230%20313%20220L322%20196Z'%20fill='%23121212'/%3e%3c/svg%3e";
var team_habib_default = "/assets/team-abiy-DByi9WIQ.svg";
var team_abiy_default = "/assets/team-abiy-DByi9WIQ.svg";
var pages = {
	about: {
		title: "Turning climate challenges into practical solutions",
		eyebrow: "About Africa Climate Actions",
		intro: "We connect science, engineering, finance, digital technologies, local knowledge, and partnerships to develop practical climate solutions for Africa.",
		image: "landscape",
		sections: [
			{
				title: "Our mission",
				body: "To develop and scale practical climate solutions that reduce emissions, strengthen resilience, create economic opportunities, and support Africa’s transition toward sustainable development."
			},
			{
				title: "Our vision",
				body: "An Africa where climate action supports cleaner energy, productive agriculture, resilient communities, competitive businesses, and inclusive economic growth."
			},
			{
				title: "How we work",
				body: "We work from early concept development through feasibility, financing, implementation, monitoring, reporting, and scaling. Where appropriate, we connect projects with greenhouse gas inventories, Nationally Determined Contributions, carbon markets, climate finance, and national development priorities."
			}
		]
	},
	services: {
		title: "Services for climate investment and implementation",
		eyebrow: "Our solutions",
		intro: "Technical expertise. Investment readiness. Practical implementation. We bring the capabilities together to move climate projects forward.",
		image: "solar",
		sections: [
			{
				title: "Climate advisory and project development",
				body: "Our services include climate strategy, feasibility assessment, project design, technical studies, investment planning, business modelling, emissions assessment, climate finance preparation, and implementation planning."
			},
			{
				title: "Renewable energy and biogas",
				body: "Our services include site assessment, system design, technology selection, procurement support, installation, commissioning, operation planning, performance monitoring, and technical capacity building. Biogas systems convert livestock manure and other organic waste into renewable energy while producing nutrient-rich digestate."
			},
			{
				title: "Circular agriculture and resource recovery",
				body: "We help clients convert agricultural waste into energy, fertilizer, feed-related resources, and other productive inputs. Our approach connects livestock, manure management, renewable energy, fertilizer production, forage production, crop production, and waste recovery."
			},
			{
				title: "Climate-smart agriculture",
				body: "Areas of work include improved manure management, renewable energy integration, nutrient recycling, forage production, soil management, low-emission livestock systems, water efficiency, and climate-resilient agricultural technologies."
			},
			{
				title: "Carbon markets and climate finance",
				body: "Our support can include project screening, greenhouse gas baseline development, emissions reduction calculations, monitoring design, carbon project documentation, financial modelling, investor engagement, climate finance preparation, and carbon revenue assessment."
			},
			{
				title: "Digital MRV and climate data",
				body: "We develop digital solutions for greenhouse gas inventories, NDC tracking, field data collection, emissions calculations, reporting, verification, and climate investment decision support."
			}
		]
	},
	projects: {
		title: "From climate ideas to working solutions",
		eyebrow: "Projects",
		intro: "Our work brings energy, agriculture, climate finance, engineering, and digital systems together. We focus on projects that can produce measurable climate benefits alongside economic and social value.",
		image: "farm",
		sections: [
			{
				title: "Integrated Biogas, Forage and Dairy Circular Economy Project",
				body: "In Furi, Sheger City, Ethiopia, Africa Climate Actions PLC is advancing an integrated circular agriculture concept connecting livestock production, renewable energy, organic fertilizer, forage production, and clean transport energy."
			},
			{
				title: "Agricultural biogas systems",
				body: "We support the design and implementation of biogas systems that convert livestock manure and agricultural waste into useful energy and fertilizer. Projects can include household, farm, cooperative, institutional, and commercial systems."
			},
			{
				title: "Digital MRV for climate projects",
				body: "We develop monitoring systems that allow climate projects to collect field data, calculate emissions reductions, monitor technology performance, and prepare evidence for reporting and verification."
			},
			{
				title: "Climate-smart livestock",
				body: "Our work connects feeding, manure management, renewable energy, forage production, greenhouse gas accounting, and climate finance to improve productivity and resource efficiency."
			},
			{
				title: "Carbon project development",
				body: "Potential project areas include renewable energy, waste management, agriculture, livestock, soil management, and circular resource systems."
			}
		]
	},
	"featured-project": {
		title: "Integrated Biogas, Forage and Dairy Circular Economy Project",
		eyebrow: "Featured concept · Furi, Sheger City, Ethiopia",
		intro: "Turning livestock manure into a productive resource. An integrated concept connecting cleaner energy, organic fertilizer, forage, and dairy production.",
		image: "farm",
		sections: [
			{
				title: "From manure to energy",
				body: "Anaerobic digestion converts livestock manure into renewable biogas. Instead of releasing methane from unmanaged manure, the system captures its energy value. Depending on scale and technical configuration, cleaned biogas can support cooking, heating, electricity generation, industrial energy use, or transport applications."
			},
			{
				title: "From digestate to agricultural production",
				body: "Biogas production generates digestate containing plant nutrients and organic matter. With proper treatment and management, this material can be used as organic fertilizer. The project links digestate recycling with forage production, returning nutrients to the agricultural system."
			},
			{
				title: "A model for circular agriculture",
				body: "The concept can be adapted for dairy clusters, livestock production areas, municipalities, cooperatives, commercial farms, and agro-industrial systems across Africa. Potential benefits include reduced methane emissions, renewable energy, nutrient recycling, improved manure management, and new business and carbon finance opportunities."
			}
		]
	},
	"digital-mrv": {
		title: "Climate data you can measure, use and trust",
		eyebrow: "Digital MRV & climate intelligence",
		intro: "Our digital measurement, reporting, and verification approach connects field activities with greenhouse gas calculations, dashboards, reporting, and verification.",
		image: "data",
		sections: [
			{
				title: "From field data to climate results",
				body: "Digital field data collection, sensor integration, technology performance data, activity data management, greenhouse gas calculations, baseline comparison, emissions reduction estimation, carbon project monitoring, NDC indicators, data quality checks, analytics, and verification-ready reports."
			},
			{
				title: "Supporting national climate systems",
				body: "We support approaches that connect local project information with national greenhouse gas inventories and NDC monitoring systems. This can help improve data quality, reduce reporting gaps, strengthen institutional ownership, and make climate investments easier to track."
			},
			{
				title: "Artificial intelligence and climate analytics",
				body: "We explore artificial intelligence, digital tools, sensors, and data analytics for emissions estimation, anomaly detection, technology performance monitoring, agricultural decision support, data quality assessment, and climate investment analysis."
			}
		]
	},
	"carbon-markets": {
		title: "Turning climate performance into finance",
		eyebrow: "Carbon markets & climate finance",
		intro: "We help clients move from climate project concepts toward measurable and finance-ready opportunities.",
		image: "solar",
		sections: [{
			title: "Investment built on credible evidence",
			body: "Our services can include project screening, baseline assessment, greenhouse gas calculations, monitoring systems, carbon methodology assessment, project finance modelling, and market readiness."
		}, {
			title: "Beyond carbon credits",
			body: "We assess projects based on technical performance, revenue potential, operating costs, climate benefits, social value, and opportunities for scaling. Carbon revenue can become one component within a stronger overall business model."
		}]
	},
	"climate-business-models": {
		title: "Building businesses around climate solutions",
		eyebrow: "Climate business models",
		intro: "We support entrepreneurs, businesses, investors, public institutions, and development partners in developing commercial models around climate technologies.",
		image: "farm",
		sections: [
			{
				title: "Energy and circular resources",
				body: "Renewable energy, biogas, organic fertilizer, circular agriculture, resource recovery, waste management, and electric mobility."
			},
			{
				title: "Climate-smart production",
				body: "Climate-smart livestock, climate-smart agriculture, and low-emission production systems."
			},
			{
				title: "Digital and carbon services",
				body: "Digital climate services, carbon project services, greenhouse gas data systems, and climate analytics."
			}
		]
	},
	partners: {
		title: "People. Partnerships. Resilient Africa.",
		eyebrow: "Partnerships & engagement",
		intro: "Practical climate solutions bring public institutions, research organizations, development partners, businesses, and communities together.",
		sections: [
			{
				title: "Ethiopian Ministry of Agriculture",
				body: "Supporting collaboration around climate-smart agriculture, livestock development, manure management, renewable energy, greenhouse gas mitigation, and agricultural transformation."
			},
			{
				title: "Ethiopian Ministry of Planning and Development",
				body: "Supporting collaboration related to climate planning, national development priorities, greenhouse gas reporting, NDC implementation, and climate investment."
			},
			{
				title: "Wolaita Sodo University",
				body: "Academic and research collaboration supporting knowledge generation, technology evaluation, capacity development, and applied climate solutions."
			},
			{
				title: "International Livestock Research Institute (ILRI)",
				body: "Collaboration related to livestock systems, greenhouse gas measurement, manure management, biogas, agricultural research, emissions data, and climate solutions for livestock production."
			},
			{
				title: "World Bank",
				body: "Engagement around climate-resilient development, investment, agriculture, infrastructure, climate finance, and sustainable development."
			},
			{
				title: "United Nations Development Programme (UNDP)",
				body: "Collaboration opportunities around climate action, development, climate finance, institutional capacity, and sustainable investment."
			},
			{
				title: "United Nations Environment Programme (UNEP)",
				body: "Engagement around environmental sustainability, climate mitigation, resource efficiency, pollution reduction, and climate-related development."
			}
		]
	},
	impact: {
		title: "Climate action with measurable results",
		eyebrow: "Our impact priorities",
		intro: "Our goal is to create climate solutions that produce results beyond emissions reductions, supporting energy access, agricultural productivity, resource efficiency, employment, food systems, and local economic development.",
		image: "landscape",
		sections: [
			{
				title: "Cleaner energy and lower emissions",
				body: "Cleaner energy, reduced greenhouse gas emissions, and better manure and waste management."
			},
			{
				title: "Productive, circular agriculture",
				body: "Improved agricultural productivity, circular use of agricultural resources, and resilient communities."
			},
			{
				title: "Evidence and investment",
				body: "Stronger climate data, improved climate investment decisions, climate finance mobilization, new green businesses, and stronger institutional capacity."
			}
		]
	},
	"why-africa-climate-actions": {
		title: "Local understanding. Global climate ambition.",
		eyebrow: "Why Africa Climate Actions",
		intro: "Africa requires climate solutions designed around its own production systems, institutions, markets, resources, and development priorities.",
		image: "landscape",
		sections: [{
			title: "Connected capabilities",
			body: "We combine local implementation experience with international climate methods, digital technologies, engineering, science, and finance."
		}, {
			title: "Practical by design",
			body: "Our role is to connect these capabilities and turn them into practical projects. Climate action should result in functioning technologies, stronger enterprises, better use of resources, new investment opportunities, and improved livelihoods."
		}]
	},
	contact: {
		title: "Build the next climate solution with us",
		eyebrow: "Let’s work together",
		intro: "Contact us to discuss partnerships, project development, renewable energy, climate-smart agriculture, carbon markets, climate finance, digital MRV, and related advisory services.",
		sections: [
			{
				title: "Visit our office",
				body: "Nefas Silk Lafto Sub City, Woreda 01, Addis Ababa, Ethiopia"
			},
			{
				title: "Telephone",
				body: "+251 923 275 050"
			},
			{
				title: "Chief Executive Officer",
				body: "Dr Biruk Alemu"
			}
		]
	},
	privacy: {
		title: "Website privacy notice",
		eyebrow: "Privacy & personal information",
		intro: "Africa Climate Actions PLC respects the privacy of website visitors, clients, partners, project participants, and other individuals whose personal information is handled through our website and business activities.",
		sections: [
			{
				title: "Information we may collect",
				body: "We may collect information you choose to provide, including your name, email address, telephone number, organization, job title, and information submitted through contact, partnership, recruitment, or project enquiry forms. We may also collect basic website usage information needed to operate, secure, and improve the website."
			},
			{
				title: "How we use information",
				body: "We may use personal information to respond to enquiries, manage business and partnership relationships, provide requested information, administer projects, communicate about relevant activities, improve our services, and meet applicable legal and regulatory requirements."
			},
			{
				title: "How we protect information",
				body: "We take reasonable organizational and technical measures to protect personal information from unauthorized access, loss, misuse, alteration, or disclosure."
			},
			{
				title: "Sharing of information",
				body: "We do not sell personal information. Information may be shared with service providers, professional advisers, project partners, or public authorities when necessary for a stated business purpose, contractual requirement, or legal obligation. Where appropriate, reasonable safeguards will be applied."
			},
			{
				title: "Data retention",
				body: "Personal information will be retained only for as long as reasonably necessary for the purpose for which it was collected, for legitimate business needs, or as required by applicable law."
			},
			{
				title: "Your choices and rights",
				body: "You may contact Africa Climate Actions PLC to ask about personal information held about you and to request correction, deletion, or other action where applicable under relevant law."
			},
			{
				title: "Cookies and website technologies",
				body: "The website may use cookies or similar technologies necessary for operation, security, analytics, and user experience. Where consent is required, visitors should be given an appropriate choice before optional cookies are used."
			},
			{
				title: "External links",
				body: "The website may contain links to external websites. Africa Climate Actions PLC is not responsible for the privacy practices or content of websites operated by other organizations."
			},
			{
				title: "Changes to this notice",
				body: "This privacy notice may be updated when our services, website practices, or legal requirements change. The current version should be published on the company website with its effective date."
			},
			{
				title: "Privacy contact",
				body: "For questions about this privacy notice or the handling of personal information, contact Africa Climate Actions PLC at Nefas Silk Lafto Sub City, Woreda 01, Addis Ababa, Ethiopia, telephone +251 923 275 050."
			},
			{
				title: "Draft notice",
				body: "This privacy notice is a website draft and should be reviewed against current Ethiopian legal requirements and the company’s actual data-handling practices before final publication."
			}
		]
	}
};
var team = [
	[
		"Dr Biruk Alemu",
		"Chief Executive Officer",
		"Provides overall leadership for company strategy, partnerships, project development, investment engagement, and growth."
	],
	[
		"Dr Dejene Girma",
		"Climate Mitigation, Renewable Energy and Carbon Market Finance",
		"Leads climate mitigation, renewable energy, carbon market development, climate finance, and low emission investment solutions."
	],
	[
		"Dr Tegen Cherinet",
		"Senior Expert, Climate Smart Agriculture",
		"Leads climate smart agriculture solutions focused on resilient production, improved resource use, sustainable livestock and crop systems, and climate adaptation."
	],
	[
		"Dr Esubalew Ayalew",
		"Economist",
		"Leads economic analysis, business modelling, investment assessment, financial feasibility, and evaluation of development outcomes."
	],
	[
		"Dr Abebe Bayu",
		"Accounting and Finance",
		"Leads accounting, budgeting, financial management, financial controls, and corporate finance functions."
	],
	[
		"Mr Habib Ibrahim",
		"Lead, Digital Automation and IoT for MRV",
		"Leads sensor integration, connected monitoring systems, automated data collection, IoT infrastructure, and field to digital data flows for MRV."
	],
	[
		"Mr Abiy Kebede",
		"Digital Intelligence and Data Analytics",
		"Leads data architecture, analytics, dashboards, digital intelligence, and transformation of climate and project data into decision ready informations."
	]
];
var teamPortraits = {
	"Dr Biruk Alemu": team_biruk_default,
	"Dr Dejene Girma": team_dejene_default,
	"Dr Tegen Cherinet": team_tegen_default,
	"Dr Esubalew Ayalew": team_esubalew_default,
	"Dr Abebe Bayu": team_abebe_default,
	"Mr Habib Ibrahim": team_habib_default,
	"Mr Abiy Kebede": team_abiy_default
};
var cycleSteps = [
	["Livestock", "Dairy and livestock production begins the resource cycle."],
	["Manure", "Manure is collected and managed as a productive resource."],
	["Biodigester", "Anaerobic digestion converts organic matter into biogas and digestate."],
	["Biogas", "Captured gas can be cleaned and upgraded for productive uses."],
	["Energy", "Biogas can support heat, electricity, or potential transport fuel applications."],
	["Digestate", "The remaining material contains plant nutrients and organic matter."],
	["Organic fertilizer", "Properly treated digestate returns nutrients to agricultural production."],
	["Forage & feed", "Forage and feed return to livestock production, completing the cycle."]
];
var partner_moa_default = "/assets/partner-moa-DtHXRYYi.png";
var partner_mopd_default = "/assets/partner-mopd-mQLexNGC.png";
var partner_wsu_default = "/assets/partner-wsu-Bwkq0QBU.jpg";
var partner_ilri_default = "/assets/partner-ilri-B3n_T8Iy.png";
var partner_worldbank_default = "/assets/partner-worldbank-By-ENAIC.png";
var partner_undp_default = "/assets/partner-undp-yDAMEeUx.png";
var partner_unep_default = "/assets/partner-unep-CkihsokQ.jpg";
var services = [
	{
		icon: Sun,
		title: "Renewable Energy & Biogas",
		body: "Site assessment, system design, installation, commissioning and performance monitoring.",
		to: "/services"
	},
	{
		icon: Sprout,
		title: "Climate Smart Agriculture",
		body: "Manure management, nutrient recycling, forage production and low-emission livestock systems.",
		to: "/services"
	},
	{
		icon: Coins,
		title: "Carbon Markets & Climate Finance",
		body: "Project screening, GHG baselines, emissions reduction calculations and investor engagement.",
		to: "/carbon-markets"
	},
	{
		icon: Radio,
		title: "Digital MRV & Climate Data",
		body: "GHG inventories, NDC tracking, field data collection, reporting and verification.",
		to: "/digital-mrv"
	},
	{
		icon: Briefcase,
		title: "Climate Advisory & Business Models",
		body: "Climate strategy, feasibility, project design, investment planning and business modelling.",
		to: "/climate-business-models"
	},
	{
		icon: Recycle,
		title: "Circular Bioeconomy & Resource Recovery",
		body: "Converting agricultural waste into energy, fertilizer, feed-related resources and productive inputs.",
		to: "/services"
	}
];
function ServicesGrid() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "pillar-grid",
		children: services.map(({ icon: Icon, title, body, to }, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to,
			className: "pillar-card",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "pillar-top",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "pillar-icon",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "pillar-num",
						children: ["0", i + 1]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: title }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: body }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "text-link",
					children: ["Learn more ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {})]
				})
			]
		}, title))
	});
}
var impacts = [
	"Productive starting point",
	"Waste becomes a resource",
	"Methane capture",
	"Renewable gas",
	"Heat, power & potential vehicle fuel",
	"Nutrient-rich by-product",
	"Organic fertilizer for soils",
	"Feed returns to the herd"
];
function CircularRing() {
	const [active, setActive] = (0, import_react.useState)(0);
	const n = cycleSteps.length;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "ring-wrap",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "ring",
			role: "group",
			"aria-label": "Circular economy steps",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
					viewBox: "0 0 100 100",
					className: "ring-track",
					"aria-hidden": "true",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
						cx: "50",
						cy: "50",
						r: "40"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
						cx: "50",
						cy: "50",
						r: "40",
						className: "ring-progress",
						style: { strokeDashoffset: 251.3 * (1 - (active + 1) / n) }
					})]
				}),
				cycleSteps.map(([name], i) => {
					const a = i / n * 2 * Math.PI - Math.PI / 2;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						className: `ring-node ${i === active ? "is-active" : ""}`,
						style: {
							left: `${50 + 40 * Math.cos(a)}%`,
							top: `${50 + 40 * Math.sin(a)}%`
						},
						onClick: () => setActive(i),
						"aria-pressed": i === active,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "ring-dot",
							children: i + 1
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "ring-name",
							children: name
						})]
					}, name);
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "ring-center",
					"aria-live": "polite",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "ring-step",
							children: [
								"Step ",
								active + 1,
								" of ",
								n
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: cycleSteps[active]?.[0] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: impacts[active] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: cycleSteps[active]?.[1] })
					]
				})
			]
		})
	});
}
function MrvDashboard() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "dash",
		"aria-label": "Illustrative digital MRV dashboard layout",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "dash-head",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cpu, {}), "Digital MRV · concept preview"] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "dash-tag",
				children: "Illustrative · no live data"
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "dash-grid",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "dash-tile",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "dash-label",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, {}), "Field data collection"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "dash-rows",
						children: [
							"Activity records",
							"Site surveys",
							"Technology logs"
						].map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: r }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {})] }, r))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "dash-tile",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "dash-label",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, {}), "Sensor feeds"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
						viewBox: "0 0 200 60",
						className: "dash-line",
						"aria-hidden": "true",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("polyline", { points: "0,40 25,34 50,38 75,22 100,28 125,16 150,24 175,12 200,18" })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "dash-tile dash-wide",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "dash-label",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gauge, {}), "GHG emissions calculations · baseline vs project"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "dash-bars",
						"aria-hidden": "true",
						children: [
							38,
							52,
							46,
							64,
							58,
							72,
							68,
							80
						].map((h, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { style: { height: `${h}%` } }, i))
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "dash-tile",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "dash-label",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flag, {}), "NDC indicators"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "dash-rows",
						children: [
							"Energy",
							"Agriculture",
							"Waste"
						].map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: r }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {})] }, r))
					})]
				})
			]
		})]
	});
}
var partnerLogos$1 = {
	"Ethiopian Ministry of Agriculture": partner_moa_default,
	"Ethiopian Ministry of Planning and Development": partner_mopd_default,
	"Wolaita Sodo University": partner_wsu_default,
	"International Livestock Research Institute (ILRI)": partner_ilri_default,
	"World Bank": partner_worldbank_default,
	"United Nations Development Programme (UNDP)": partner_undp_default,
	"United Nations Environment Programme (UNEP)": partner_unep_default
};
function PartnersGrid() {
	const list = (pages["partners"]?.sections ?? []).map((p) => p.title);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "marquee",
		"aria-label": "Partner organisations",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "sr-only",
			children: list.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: t }, t))
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "marquee-track",
			"aria-hidden": "true",
			children: [...list, ...list].map((t, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "marquee-item",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: partnerLogos$1[t],
					alt: "",
					loading: "lazy"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t })]
			}, i))
		})]
	});
}
var media = {
	landscape: "/assets/landscape-DDO6rs3d.jpg",
	solar: "/assets/solar-C2dvCwQg.jpg",
	farm: "/assets/farm-BBohMquu.jpg",
	data: "/assets/data-CYhpFFnR.jpg",
	iotSensors: "/assets/iot-sensors-DwsVDBPf.jpg",
	mrvDashboard: "/assets/mrv-dashboard-TaCJ-0CG.jpg",
	satelliteMonitoring: "/assets/satellite-monitoring-C_my7txq.jpg"
};
var mediaAlt = {
	landscape: "Green agricultural landscape in Malawi",
	solar: "Solar energy installation in Zambia",
	farm: "Dairy cow in agricultural grazing land in South Africa",
	data: "Satellite communications infrastructure alongside agricultural fields",
	iotSensors: "IoT field sensors and environmental monitoring station in agricultural fields",
	mrvDashboard: "Digital MRV analytics dashboard with greenhouse gas monitoring charts",
	satelliteMonitoring: "Earth observation satellite remote sensing over cropland"
};
var savanna_default = "/assets/savanna-CnXrnwK4.webm";
function HeroMedia() {
	const ref = (0, import_react.useRef)(null);
	const [ready, setReady] = (0, import_react.useState)(false);
	const [playing, setPlaying] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		const el = ref.current;
		if (el) el.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			className: "hero-media",
			src: media.landscape,
			alt: "Lush agricultural landscape in Malawi",
			fetchPriority: "high"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
			ref,
			className: `hero-media ${ready ? "opacity-100" : "opacity-0"}`,
			src: savanna_default,
			muted: true,
			loop: true,
			playsInline: true,
			preload: "metadata",
			"aria-label": "Aerial stock footage of savanna landscape",
			onPlaying: () => {
				setReady(true);
				setPlaying(true);
			},
			onError: () => {
				setReady(false);
				setPlaying(false);
			}
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "absolute bottom-20 right-6 md:right-14",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "inverse",
				size: "icon",
				"aria-label": playing ? "Pause landscape video" : "Play landscape video",
				title: playing ? "Pause landscape video" : "Play landscape video",
				onClick: () => {
					const el = ref.current;
					if (!el) return;
					if (playing) {
						el.pause();
						setPlaying(false);
					} else el.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
				},
				children: playing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, {})
			})
		})
	] });
}
var Route$14 = createFileRoute("/")({
	head: () => ({ meta: [
		{ title: "Africa Climate Actions PLC | Climate Solutions Built for Africa" },
		{
			name: "description",
			content: "Practical climate solutions connecting renewable energy, climate-smart agriculture, carbon markets, climate finance, and digital MRV across Africa."
		},
		{
			property: "og:title",
			content: "Africa Climate Actions PLC | Climate Solutions Built for Africa"
		},
		{
			property: "og:description",
			content: "Connecting technology, finance, agriculture, energy, and data to develop practical climate solutions for Africa."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: Index
});
function Index() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "hero",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeroMedia, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "shell hero-inner",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "eyebrow",
							children: "People. Partnerships. Resilient Africa."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", { children: [
							"Climate Solutions",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							"Built for Africa."
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "hero-description",
							children: "We design, finance, implement, and digitize climate solutions across clean energy, climate smart agriculture, carbon markets, circular bioeconomy, and digital MRV."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "hero-actions",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "brand",
								size: "lg",
								asChild: true,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									to: "/services",
									children: ["Explore Our Solutions ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {})]
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "heroOutline",
								size: "lg",
								asChild: true,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									to: "/contact",
									children: ["Partner With Us ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {})]
								})
							})]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "hero-bottom",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "shell hero-bottom-inner",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "hero-position",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, {}), "Rooted in Africa. Connected to possibility."]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: "#solutions",
							className: "flex items-center gap-3",
							children: ["Discover our approach ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { size: 14 })]
						})]
					})
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "focus-strip",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "shell focus-inner",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "focus-label",
					children: "Our focus"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "focus-items",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/services",
							children: "Renewable Energy"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/services",
							children: "Climate-Smart Agriculture"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/carbon-markets",
							children: "Carbon Markets"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/carbon-markets",
							children: "Climate Finance"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/digital-mrv",
							children: "Digital MRV"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/services",
							children: "Climate Advisory"
						})
					]
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "section",
			id: "solutions",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "shell",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "section-intro",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "eyebrow",
							children: "Connected expertise. Practical solutions."
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { children: [
							"Climate action that moves",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							"Africa forward."
						] })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "section-description",
							children: "From cleaner energy to stronger food systems, we bring science, engineering, finance, and local knowledge together to turn ambition into action."
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ServicesGrid, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "section-foot",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "One connected approach. Across energy, agriculture, finance, and data." }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							className: "text-link",
							to: "/services",
							children: ["View all solutions ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
						})]
					})
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "section project-section",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "shell project-grid",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "project-copy",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "eyebrow",
							children: "Featured project · Circular agriculture"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { children: [
							"Nothing wasted.",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							"New possibilities created."
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "project-location",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, {}), "Furi, Sheger City, Ethiopia"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "The Integrated Biogas, Forage and Dairy Circular Economy Project connects livestock, clean energy, organic fertilizer, and feed production in one regenerative system." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "We are advancing a circular agriculture concept that transforms manure from a waste challenge into a productive resource." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
							className: "project-thumb",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: media.farm,
								alt: mediaAlt.farm,
								loading: "lazy"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("figcaption", {
								className: "image-caption",
								children: "Illustrative dairy farming imagery · "
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/featured-project",
							className: "text-link",
							children: ["Explore the featured project ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {})]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircularRing, {})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "section mrv-section",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "shell mrv-grid",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mrv-copy",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "eyebrow",
							children: "Digital MRV & climate intelligence"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { children: [
							"Better data.",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							"Stronger climate decisions."
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Credible climate action starts with credible evidence. Our digital MRV approach connects field activities with greenhouse gas accounting, reporting, and verification." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mrv-points",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Radio, {}), "Field & sensor data"] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, {}), "Emissions calculations"] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartNoAxesCombined, {}), "NDC tracking & analytics"] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, {}), "Verification-ready reports"] })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "inverse",
							size: "lg",
							asChild: true,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/digital-mrv",
								children: ["Explore Digital MRV ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {})]
							})
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MrvDashboard, {})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "section",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "shell approach-grid",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "eyebrow text-primary",
						children: "Our approach"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { children: [
						"Local understanding.",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
						"Global climate ambition."
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Africa needs climate solutions designed around its own resources, institutions, markets, and communities. We connect local implementation experience with international climate methods." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/about",
						className: "text-link mt-6",
						children: ["Get to know Africa Climate Actions ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {})]
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "approach-list",
					children: [
						{
							n: "01",
							title: "Built for real-world implementation",
							body: "From early concept and feasibility to financing, implementation, monitoring, and scaling.",
							to: "/why-africa-climate-actions"
						},
						{
							n: "02",
							title: "Connected through partnerships",
							body: "Bringing institutions, research, investment, and communities into the same conversation.",
							to: "/partners"
						},
						{
							n: "03",
							title: "Focused on meaningful outcomes",
							body: "Cleaner energy, productive agriculture, stronger businesses, and resilient communities.",
							to: "/impact"
						}
					].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: item.to,
						className: "approach-item",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item.n }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: item.title }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: item.body })] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {})
						]
					}, item.n))
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "section partners-section",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "shell",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "section-intro",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "eyebrow",
							children: "Partnerships & engagement"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { children: [
							"Working across institutions,",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							"research and development."
						] })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "section-description",
							children: "Practical climate solutions bring public institutions, research organizations, development partners, businesses, and communities together."
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PartnersGrid, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "section-foot",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Engagement areas with each organisation are described on our Partners page." }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							className: "text-link",
							to: "/partners",
							children: ["View partnerships ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
						})]
					})
				]
			})
		})
	] });
}
var capabilities = [
	{
		name: "Science",
		icon: FlaskConical,
		note: "Climate science and research methods ground every project."
	},
	{
		name: "Engineering",
		icon: Cog,
		note: "Technical design turns concepts into functioning systems."
	},
	{
		name: "Finance",
		icon: Landmark,
		note: "Climate finance and investment planning make projects viable."
	},
	{
		name: "Digital technologies",
		icon: Cpu,
		note: "Data systems and digital tools support measurement and decisions."
	},
	{
		name: "Local knowledge",
		icon: Users,
		note: "Solutions are designed around local production systems and institutions."
	},
	{
		name: "Partnerships",
		icon: Handshake,
		note: "Collaboration connects government, research, finance, and communities."
	}
];
var journey$1 = [
	["01", "Concept development"],
	["02", "Feasibility"],
	["03", "Financing"],
	["04", "Implementation"],
	["05", "Monitoring"],
	["06", "Reporting"],
	["07", "Scaling"]
];
var expertise = [
	{
		icon: Zap,
		name: "Renewable Energy & Biogas",
		body: "Site assessment, system design, technology selection, installation, commissioning, and performance monitoring for biogas and renewable energy systems."
	},
	{
		icon: Leaf,
		name: "Climate-Smart Agriculture",
		body: "Improved manure management, nutrient recycling, forage production, soil management, and climate-resilient agricultural technologies."
	},
	{
		icon: ChartColumn,
		name: "Carbon Markets & Climate Finance",
		body: "Project screening, greenhouse gas baselines, emissions calculations, monitoring design, financial modelling, and climate finance preparation."
	},
	{
		icon: Database,
		name: "Digital MRV & Climate Data",
		body: "Digital solutions for greenhouse gas inventories, NDC tracking, field data collection, emissions calculations, and verification-ready reporting."
	},
	{
		icon: Compass,
		name: "Climate Advisory & Business Models",
		body: "Climate strategy, feasibility assessment, project design, investment planning, and business modelling around climate technologies."
	},
	{
		icon: Recycle,
		name: "Circular Bioeconomy & Resource Recovery",
		body: "Converting agricultural waste into energy, fertilizer, feed-related resources, and other productive inputs."
	}
];
var ideaFlow = [
	"Idea",
	"Science",
	"Engineering",
	"Finance",
	"Implementation",
	"Measurement",
	"Scale"
];
var ecosystem = [
	"Government",
	"Research",
	"Finance",
	"Technology",
	"Development",
	"Private sector",
	"Communities"
];
var partnerLogos = [
	{
		src: partner_moa_default,
		name: "Ethiopian Ministry of Agriculture"
	},
	{
		src: partner_mopd_default,
		name: "Ethiopian Ministry of Planning and Development"
	},
	{
		src: partner_wsu_default,
		name: "Wolaita Sodo University"
	},
	{
		src: partner_ilri_default,
		name: "International Livestock Research Institute (ILRI)"
	},
	{
		src: partner_worldbank_default,
		name: "World Bank"
	},
	{
		src: partner_undp_default,
		name: "United Nations Development Programme (UNDP)"
	},
	{
		src: partner_unep_default,
		name: "United Nations Environment Programme (UNEP)"
	}
];
var principles = [
	["Practical", "Turn climate ideas into practical projects."],
	["Measurable", "Design projects around measurable results."],
	["Connected", "Connect climate action with technology, finance, agriculture, energy, data and partnerships."],
	["Scalable", "Develop solutions that can move from concept toward implementation and scaling."]
];
function CapabilityNetwork() {
	const [active, setActive] = (0, import_react.useState)(0);
	const Active = capabilities[active] ?? capabilities[0];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "capnet",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "capnet-center",
			"aria-live": "polite",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "capnet-step",
					children: [String(active + 1).padStart(2, "0"), " / 06"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: Active.name }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: Active.note }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "Practical Climate Solutions" })
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "capnet-nodes",
			role: "tablist",
			"aria-label": "Our capabilities",
			children: capabilities.map((cap, i) => {
				const Icon = cap.icon;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					role: "tab",
					"aria-selected": i === active,
					className: `capnet-node ${i === active ? "is-active" : ""}`,
					onClick: () => setActive(i),
					onMouseEnter: () => setActive(i),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "capnet-dot",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "capnet-name",
						children: cap.name
					})]
				}, cap.name);
			})
		})]
	});
}
function AboutPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "hero about-hero",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				className: "hero-media",
				src: media.landscape,
				alt: mediaAlt.landscape,
				fetchPriority: "high"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "shell hero-inner",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "breadcrumb hero-breadcrumb",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/",
								children: "Home"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "About" })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "eyebrow",
						children: "About Africa Climate Actions"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: "Turning Climate Challenges into Practical Solutions" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "hero-description",
						children: "Africa Climate Actions PLC is an African climate solutions company working at the intersection of technology, agriculture, energy, climate finance, and digital innovation."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "hero-actions",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							variant: "brand",
							size: "lg",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/services",
								children: ["Explore Our Solutions ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							variant: "heroOutline",
							size: "lg",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/contact",
								children: ["Partner With Us ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {})]
							})
						})]
					})
				]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "section",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "shell about-split",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
					className: "about-split-media",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: media.farm,
						alt: mediaAlt.farm,
						loading: "lazy"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("figcaption", {
						className: "image-caption",
						children: " stock photography ·"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "about-split-copy",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "eyebrow",
							children: "Who we are"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "An African climate solutions company." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Africa Climate Actions PLC is an African climate solutions company that turns climate priorities into practical projects, technologies, finance opportunities, and measurable results." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "We work across renewable energy, climate smart agriculture, carbon markets, climate finance, circular bioeconomy, and digital MRV." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Our approach brings together science, engineering, finance, digital technology, local knowledge, and partnerships to develop solutions suited to African production systems and development priorities." })
					]
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "about-belief",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "shell",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "eyebrow",
						children: "What we believe"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "about-belief-statement",
						children: "Climate action should go beyond plans and reports."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "about-belief-support",
						children: "It should result in functioning technologies, stronger enterprises, measurable emissions reductions, better use of resources, new investment opportunities, and improved livelihoods."
					})
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "section",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "shell mv-grid",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "mv-panel mv-mission",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "eyebrow",
							children: "Our Purpose"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "To turn climate challenges into investable and implementable solutions that improve livelihoods, strengthen food and energy systems, reduce greenhouse gas emissions, and build climate resilience." })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "mv-panel mv-mission",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "eyebrow",
							children: "Our mission"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "To design, finance, implement, and monitor scalable climate solutions that generate measurable environmental, economic, and social value." })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "mv-panel mv-vision",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "eyebrow",
							children: "Our vision"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "To become a trusted African climate solutions company connecting technology, finance, data, and implementation." })]
					})
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "section about-how",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "shell",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "section-intro",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "eyebrow",
						children: "How we work"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Six capabilities, one outcome." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "section-description",
						children: "We combine science, engineering, finance, digital technologies, local knowledge, and partnerships — all connected to one goal: practical climate solutions."
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CapabilityNetwork, {})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "section about-journey-section",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "shell",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "section-intro",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "eyebrow",
						children: "Our project journey"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "From early concept to scaling." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "section-description",
						children: "Our projects are designed around measurable results — from early concept development through feasibility, financing, implementation, monitoring, reporting, and scaling."
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
					className: "journey",
					children: journey$1.map(([num, label]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "journey-step",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "journey-num",
							children: num
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "journey-label",
							children: label
						})]
					}, num))
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "section",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "shell",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "section-intro",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "eyebrow",
						children: "What we do"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Our areas of expertise." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "section-description",
						children: "Connected capabilities across energy, agriculture, finance, data, and the circular bioeconomy."
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "pillar-grid",
					children: expertise.map((area, i) => {
						const Icon = area.icon;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "pillar-card",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "pillar-top",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "pillar-icon",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "pillar-num",
										children: String(i + 1).padStart(2, "0")
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: area.name }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: area.body })
							]
						}, area.name);
					})
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "about-africa",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "shell about-africa-inner",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "about-africa-copy",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "eyebrow",
							children: "Why Africa"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Built Around Africa" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Africa requires climate solutions designed around its own production systems, institutions, markets, resources, and development priorities." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "We combine local implementation experience with international climate methods, digital technologies, engineering, science, and finance." })
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "about-africa-tags",
					"aria-label": "Elements of our Africa-first approach",
					children: [
						"Technology",
						"Agriculture",
						"Energy",
						"Finance",
						"Data",
						"Partnerships"
					].map((tag) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "africa-tag",
						children: tag
					}, tag))
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "section",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "shell",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "section-intro",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "eyebrow",
						children: "Our approach"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "From idea to implementation." })] })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
					className: "ideaflow",
					children: ideaFlow.map((step, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "ideaflow-step",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "ideaflow-name",
							children: step
						}), i < ideaFlow.length - 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {
							className: "ideaflow-arrow",
							"aria-hidden": "true"
						})]
					}, step))
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "section team-section",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "shell",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "section-intro",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "eyebrow",
						children: "Our people"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "The people connecting the possibilities." })] })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "team-grid",
					children: team.map(([name, role, description]) => {
						const portrait = teamPortraits[name];
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "team-person",
							children: [
								portrait && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "team-photo-wrap",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										className: "team-photo",
										src: portrait,
										alt: `${name} — ${role}`,
										loading: "lazy"
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: name }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "team-role",
									children: role
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: description })
							]
						}, name);
					})
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "section about-eco",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "shell",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "section-intro",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "eyebrow",
							children: "Who we work with"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "We Don't Work Alone" })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "section-description",
							children: "Climate action requires collaboration across government, research, finance, technology, development, and the private sector."
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "eco-tags",
						children: ecosystem.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "eco-tag",
							children: item
						}, item))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "eco-logos",
						children: partnerLogos.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
							className: "eco-logo",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: p.src,
								alt: `${p.name} logo`,
								loading: "lazy"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("figcaption", { children: p.name })]
						}, p.name))
					})
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "section",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "shell",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "section-intro",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "eyebrow",
						children: "Our principles"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "How we think about climate work." })] })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "principle-grid",
					children: principles.map(([name, body]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "principle",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: name }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: body })]
					}, name))
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "about-cta",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "shell about-cta-inner",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "eyebrow",
						children: "Let's build together"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Have a climate challenge? Let's turn it into a practical solution." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "hero-actions",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							variant: "brand",
							size: "lg",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/contact",
								children: ["Partner With Us ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {})]
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							variant: "heroOutline",
							size: "lg",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/services",
								children: ["Explore Our Solutions ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
							})
						})]
					})
				]
			})
		})
	] });
}
function CircularSystem() {
	const [active, setActive] = (0, import_react.useState)(0);
	const [playing, setPlaying] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (!playing) return;
		const timer = setInterval(() => setActive((n) => (n + 1) % cycleSteps.length), 2500);
		return () => clearInterval(timer);
	}, [playing]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "cycle-tool",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "cycle-label",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "The circular system" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "ghost",
					size: "icon",
					"aria-label": playing ? "Pause circular system" : "Play circular system",
					onClick: () => setPlaying(!playing),
					children: playing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, {})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "cycle-nodes",
				children: cycleSteps.map(([name], i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: active === i ? "brand" : "cycle",
					className: "cycle-node",
					onClick: () => {
						setActive(i);
						setPlaying(false);
					},
					"aria-pressed": active === i,
					children: [name, i === cycleSteps.length - 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Repeat2, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
				}, name))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "cycle-detail",
				"aria-live": playing ? "off" : "polite",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: cycleSteps[active]?.[0] }),
					" — ",
					cycleSteps[active]?.[1]
				]
			})
		]
	});
}
function pageHead(key) {
	const page = pages[key];
	const title = `${page?.eyebrow ?? "Climate Solutions"} | Africa Climate Actions PLC`;
	const description = page?.intro ?? "Practical climate solutions built for Africa.";
	return { meta: [
		{ title },
		{
			name: "description",
			content: description
		},
		{
			property: "og:title",
			content: title
		},
		{
			property: "og:description",
			content: description
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] };
}
function ContentPage({ pageKey }) {
	const page = pages[pageKey];
	if (!page) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "page-banner",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "shell",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "breadcrumb",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/",
								children: "Home"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: page.eyebrow })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "eyebrow",
						children: page.eyebrow
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: page.title }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: page.intro })
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "page-body",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: `shell ${page.image ? "page-content-grid" : "text-page"}`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "page-sections",
					children: [
						pageKey === "featured-project" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircularSystem, {}),
						page.sections.map((section) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "content-section",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: section.title }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: section.body }),
								pageKey === "projects" && section.title.startsWith("Integrated") && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									to: "/featured-project",
									className: "text-link mt-5",
									children: ["Explore the circular economy concept ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
								})
							]
						}, section.title)),
						pageKey === "contact" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							variant: "brand",
							size: "lg",
							className: "mt-8",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: "tel:+251923275050",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, {}),
									"Call Our Team ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {})
								]
							})
						})
					]
				}), page.image && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
					className: "page-photo",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: media[page.image].url,
						alt: mediaAlt[page.image],
						loading: "lazy"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("figcaption", {
						className: "image-caption",
						children: "Illustrative stock photography · Unsplash. Not a photograph of a company project."
					})]
				})]
			})
		}),
		pageKey === "about" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "section team-section",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "shell",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "section-intro",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "eyebrow",
						children: "Leadership & expertise"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "The people connecting the possibilities." })] })
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "team-grid",
					children: team.map(([name, role, description]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "team-person",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: name }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "team-role",
								children: role
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: description })
						]
					}, name))
				})]
			})
		})
	] }) });
}
var Route$13 = createFileRoute("/about")({
	head: () => pageHead("about"),
	component: AboutPage
});
var financeStages = [
	[
		"01",
		"Project screening",
		"Clarify the project idea, activities, context, and potential areas for assessment."
	],
	[
		"02",
		"Baseline assessment",
		"Consider the appropriate baseline information and project conditions."
	],
	[
		"03",
		"GHG calculations",
		"Organize activity data and emissions calculations using suitable methods."
	],
	[
		"04",
		"Methodology assessment",
		"Review relevant methodologies and whether they fit the project concept."
	],
	[
		"05",
		"Monitoring design",
		"Plan relevant data collection, monitoring parameters, and documentation."
	],
	[
		"06",
		"Project documentation",
		"Structure project information and supporting evidence."
	],
	[
		"07",
		"Financial modelling",
		"Explore costs, revenue assumptions, project viability, and financial structure."
	],
	[
		"08",
		"Market readiness",
		"Assess climate-finance and carbon-market readiness without guaranteeing credits or revenue."
	]
];
var financePath = [
	"Concept",
	"Feasibility",
	"Technical design",
	"Business model",
	"Financial assessment",
	"Finance preparation",
	"Implementation",
	"Monitoring"
];
var financeQuestions = [
	"Is the technology appropriate?",
	"Are project costs understood?",
	"Is there a credible operating model?",
	"Are emissions calculations based on a suitable methodology?",
	"Is monitoring feasible?",
	"Are risks and revenue assumptions transparent?",
	"Can the project remain viable over time?"
];
var carbonThemes = [
	"Renewable energy",
	"Biogas and organic waste",
	"Agriculture",
	"Livestock",
	"Manure management",
	"Circular resource systems",
	"Land-based projects where appropriate"
];
var businessThemes = [
	"Renewable energy",
	"Biogas",
	"Organic fertilizer",
	"Circular agriculture",
	"Climate-smart livestock",
	"Climate-smart agriculture",
	"Resource recovery",
	"Waste management",
	"Digital climate services",
	"Carbon project services",
	"GHG data systems",
	"Climate analytics",
	"Electric mobility",
	"Low-emission production"
];
var businessCanvas = [
	"Customer segments",
	"Value proposition",
	"Channels",
	"Key activities",
	"Key partners",
	"Resources",
	"Cost structure",
	"Revenue streams",
	"Climate and social value"
];
var organizations = [
	["Ethiopian Ministry of Agriculture", "Climate-smart agriculture, livestock development, manure management, renewable energy, greenhouse gas mitigation, and agricultural transformation."],
	["Ethiopian Ministry of Planning and Development", "Climate planning, national development priorities, greenhouse gas reporting, NDC implementation, and climate investment."],
	["Wolaita Sodo University", "Academic and research collaboration, knowledge generation, technology evaluation, capacity development, and applied climate solutions."],
	["International Livestock Research Institute (ILRI)", "Livestock systems, greenhouse gas measurement, manure management, biogas, agricultural research, emissions data, and climate solutions for livestock production."],
	["World Bank", "Climate-resilient development, investment, agriculture, infrastructure, climate finance, and sustainable development."],
	["United Nations Development Programme (UNDP)", "Climate action, development, climate finance, institutional capacity, and sustainable investment."],
	["United Nations Environment Programme (UNEP)", "Environmental sustainability, climate mitigation, resource efficiency, pollution reduction, and climate-related development."]
];
var impactAreas = [
	["Cleaner energy", "Renewable energy and biogas pathways can support cleaner energy systems."],
	["Reduced greenhouse gas emissions", "Project assessment can consider emissions-related opportunities and appropriate monitoring."],
	["Improved agricultural productivity", "Climate-smart production and resource use can support productive agricultural systems."],
	["Better manure and waste management", "Circular approaches can turn organic waste into a resource for energy and agriculture."],
	["Stronger climate data", "Digital MRV can organize field information, calculations, monitoring, and reporting."],
	["Improved climate investment decisions", "Structured evidence can support project and investment assessment."],
	["Circular use of agricultural resources", "Energy, nutrients, forage, and production can be considered as connected flows."],
	["New green businesses", "Climate technologies can be explored through practical business models."],
	["Climate finance mobilization", "Finance readiness can be assessed alongside project fundamentals."],
	["Stronger institutional capacity", "Data systems and collaboration can support institutional knowledge and practice."],
	["Resilient communities", "Climate solutions can be designed around local priorities and development contexts."]
];
var whyCapabilities = [
	"Climate advisory",
	"Renewable energy",
	"Biogas",
	"Climate-smart agriculture",
	"Circular agriculture",
	"Carbon finance",
	"Digital MRV",
	"GHG inventories",
	"AI & climate analytics",
	"Climate business models"
];
var audiences = [
	"Businesses",
	"Public institutions",
	"Agricultural organizations",
	"Research institutions",
	"Technology providers",
	"Investors and financiers",
	"Development organizations",
	"Project developers"
];
function EditorialHero({ eyebrow, title, subtitle, image, imageAlt, primary = "Explore the page" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "engagement-hero",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: media[image],
				alt: imageAlt,
				fetchPriority: "high"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "engagement-hero-shade" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "shell engagement-hero-content",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "engagement-eyebrow",
						children: eyebrow
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: title }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: subtitle }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "engagement-hero-actions",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							className: "engagement-button engagement-button-light",
							href: "#page-content",
							children: [
								primary,
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDown, {})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							className: "engagement-button engagement-button-outline",
							to: "/contact",
							children: ["Let’s talk ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Illustrative stock photography · " })
				]
			})
		]
	});
}
function PageSectionHeading({ eyebrow, title, body }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "engagement-section-heading",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "engagement-eyebrow engagement-eyebrow-green",
			children: eyebrow
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: title })] }), body && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: body })]
	});
}
function BottomCta({ title, body, primary = "Discuss your project" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "engagement-bottom-cta",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "shell",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "engagement-eyebrow",
					children: "Africa Climate Actions PLC"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: title }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: body }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					className: "engagement-button engagement-button-light",
					to: "/contact",
					children: [
						primary,
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					className: "engagement-button engagement-button-outline",
					to: "/contact",
					children: ["Contact our team ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {})]
				})] })
			]
		})
	});
}
function CarbonMarketsPage() {
	const [activeStage, setActiveStage] = (0, import_react.useState)(0);
	const [activeFinance, setActiveFinance] = (0, import_react.useState)(0);
	const [selectedTheme, setSelectedTheme] = (0, import_react.useState)(0);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "engagement-page carbon-page",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditorialHero, {
				eyebrow: "Carbon markets & climate finance",
				title: "Turning Climate Performance into Finance",
				subtitle: "From climate project concepts to measurable, finance-ready opportunities.",
				image: "solar",
				imageAlt: mediaAlt.solar,
				primary: "Assess a climate project"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "section engagement-intro",
				id: "page-content",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "shell engagement-intro-grid",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "engagement-index",
						children: "01 / Finance readiness"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Climate Projects Need More Than Good Intentions" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Climate finance can help support projects that reduce or remove greenhouse gas emissions, improve resource efficiency, strengthen resilience, and create economic value. Each opportunity depends on its own technical, financial, and operating context." })] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "shell finance-journey",
					children: [
						"Climate challenge",
						"Project design",
						"Technical feasibility",
						"Finance",
						"Implementation",
						"Monitoring",
						"Long-term value"
					].map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["0", index + 1] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: item }),
						index < 6 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})
					] }, item))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "section engagement-soft",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "shell",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageSectionHeading, {
						eyebrow: "Carbon project development",
						title: "A considered path from concept to readiness",
						body: "Project development steps are connected. Select a stage to see what it may involve; specific requirements depend on the project and applicable standards."
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "finance-stage-layout",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "finance-stage-list",
							children: financeStages.map(([number, title], index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								className: activeStage === index ? "is-active" : "",
								onClick: () => setActiveStage(index),
								"aria-pressed": activeStage === index,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: number }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: title }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})
								]
							}, number))
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "finance-stage-detail",
							"aria-live": "polite",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["ASSESSMENT STAGE / ", financeStages[activeStage][0]] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: financeStages[activeStage][1] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: financeStages[activeStage][2] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleDollarSign, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Project screening · baselines · GHG calculations · monitoring · finance preparation" })] })
							]
						})]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "section",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "shell",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageSectionHeading, {
						eyebrow: "Potential areas for assessment",
						title: "Carbon opportunities depend on project context.",
						body: "These are potential project areas for assessment, not guaranteed carbon-credit opportunities."
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "carbon-theme-layout",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "carbon-theme-photo",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: media.farm,
								alt: mediaAlt.farm,
								loading: "lazy"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Representative agriculture context · illustrative stock photography" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "carbon-theme-list",
							children: carbonThemes.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								className: selectedTheme === index ? "is-active" : "",
								onClick: () => setSelectedTheme(index),
								"aria-pressed": selectedTheme === index,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["0", index + 1] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: item }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {})
								]
							}, item))
						})]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "section engagement-dark",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "shell",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageSectionHeading, {
							eyebrow: "Finance readiness journey",
							title: "Build strong projects. Not just carbon revenue.",
							body: "Climate finance should support technologies and business models that can continue delivering benefits over time."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "finance-readiness",
							children: financePath.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								className: activeFinance === index ? "is-active" : "",
								onClick: () => setActiveFinance(index),
								"aria-pressed": activeFinance === index,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["0", index + 1] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: item }),
									index < financePath.length - 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})
								]
							}, item))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "finance-questions",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Questions worth working through" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: financeQuestions.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {}), item] }, item)) })]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "section",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "shell climate-business-value",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "engagement-eyebrow engagement-eyebrow-green",
							children: "Beyond carbon credits"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Build strong projects. Not just carbon revenue." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Projects can be assessed through technical performance, revenue potential, operating costs, climate benefits, social value, and opportunities for scaling." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("blockquote", { children: "Carbon revenue should be one component of a stronger overall business model, not the sole justification for a project." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							className: "engagement-text-link",
							to: "/climate-business-models",
							children: ["Explore climate business models ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "finance-stack",
						children: [
							"Core business model",
							"Technical performance",
							"Climate benefits",
							"Financial structure",
							"Potential carbon revenue"
						].map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["0", index + 1] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: item }),
							index === 4 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Potential · project dependent" })
						] }, item))
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "section engagement-sage",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "shell digital-connect",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "engagement-eyebrow engagement-eyebrow-green",
							children: "Evidence and monitoring"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Digital MRV can connect field data with project reporting." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Digital monitoring can support field data collection, baseline comparison, emissions estimation, monitoring, documentation, and verification-ready records." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							className: "engagement-button engagement-button-green",
							to: "/digital-mrv",
							children: ["Explore Digital MRV ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {})]
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "digital-connect-flow",
						children: [
							"Field data",
							"Baseline",
							"GHG calculations",
							"Monitoring",
							"Reporting"
						].map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["0", index + 1] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: item }),
							index < 4 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})
						] }, item))
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "section",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "shell",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageSectionHeading, {
						eyebrow: "Climate finance pathways",
						title: "A clear preparation path, not a promise of funding.",
						body: "Financing structures depend on the project, investor requirements, financial viability, and available programs."
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "finance-process",
						children: [
							"Project idea",
							"Technical assessment",
							"Business case",
							"Financial preparation",
							"Potential financing discussions"
						].map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["0", index + 1] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: item }),
							index < 4 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})
						] }, item))
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BottomCta, {
				title: "Have a Climate Project Worth Developing?",
				body: "Let’s explore the technical, financial, and climate dimensions of your project.",
				primary: "Assess a climate project"
			})
		]
	});
}
function ClimateBusinessModelsPage() {
	const [activeOpportunity, setActiveOpportunity] = (0, import_react.useState)(0);
	const [activeCanvas, setActiveCanvas] = (0, import_react.useState)(0);
	const [activeFuri, setActiveFuri] = (0, import_react.useState)(0);
	const [activeStep, setActiveStep] = (0, import_react.useState)(0);
	const [selectedValue, setSelectedValue] = (0, import_react.useState)("Customer value");
	const opportunityCopy = [
		"Energy pathways depend on the technology, customer needs, operating model, and local context.",
		"Biogas connects organic resources with energy and digestate management.",
		"Organic fertilizer may form one part of a nutrient-recovery business model.",
		"Circular agriculture connects resource recovery, production, and markets.",
		"Livestock systems can connect feeding, manure, energy, and climate data.",
		"Agricultural approaches need to reflect production, soil, water, and resource contexts.",
		"Resource recovery considers how by-products can become productive inputs.",
		"Waste management can connect collection, treatment, and resource-use opportunities.",
		"Digital services can organize climate and operational data for users.",
		"Carbon project services can support assessment and project documentation.",
		"GHG data systems can support inventory and reporting workflows.",
		"Climate analytics can help examine data and support decisions.",
		"Electric mobility can be explored within appropriate climate business contexts.",
		"Low-emission production systems connect technology with practical operations."
	];
	const developmentSteps = [
		"Identify a need",
		"Understand the market",
		"Select the technology",
		"Assess feasibility",
		"Design the business model",
		"Assess financing",
		"Plan implementation",
		"Monitor performance",
		"Explore scaling"
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "engagement-page business-page",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditorialHero, {
				eyebrow: "Climate business models",
				title: "Building Businesses Around Climate Solutions",
				subtitle: "We help connect climate technologies with commercial opportunities, practical implementation, and long-term value.",
				image: "farm",
				imageAlt: mediaAlt.farm,
				primary: "Develop a climate business"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "section engagement-intro",
				id: "page-content",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "shell engagement-intro-grid",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "engagement-index",
						children: "01 / Opportunity"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Climate solutions can create value when the system works." }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "The right business model depends on the market, customer, technology, operating costs, local context, and financial assumptions. Explore how those elements can connect." })] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "shell business-opportunity-flow",
					children: [
						"Climate challenge",
						"Technology",
						"Customer needs",
						"Business model",
						"Financing",
						"Implementation",
						"Value creation"
					].map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["0", index + 1] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: item }),
						index < 6 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})
					] }, item))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "section engagement-soft",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "shell",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageSectionHeading, {
						eyebrow: "Opportunity explorer",
						title: "Explore climate business areas",
						body: "Select an area to see a concise, conceptual overview. Commercial fit and revenue mechanisms depend on market and project evidence."
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "opportunity-explorer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "opportunity-list",
							children: businessThemes.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								className: activeOpportunity === index ? "is-active" : "",
								onClick: () => setActiveOpportunity(index),
								"aria-pressed": activeOpportunity === index,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: String(index + 1).padStart(2, "0") }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: item }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})
								]
							}, item))
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "opportunity-detail",
							"aria-live": "polite",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["BUSINESS AREA / ", String(activeOpportunity + 1).padStart(2, "0")] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: businessThemes[activeOpportunity] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: opportunityCopy[activeOpportunity] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "Consider alongside" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Customers · Operations · Costs · Climate value" })] })
							]
						})]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "section engagement-dark",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "shell",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageSectionHeading, {
							eyebrow: "Circular economy concept",
							title: "One resource loop. Connected value opportunities.",
							body: "The Furi concept illustrates how agriculture, energy, nutrient recycling, and feed systems can connect. It is not a report of measured commercial outcomes."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "business-furi-layout",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "business-furi-loop",
								children: [
									"Livestock",
									"Manure",
									"Biodigester",
									"Biogas",
									"Energy",
									"Digestate",
									"Organic fertilizer",
									"Forage & feed"
								].map((stage, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									className: activeFuri === index ? "is-active" : "",
									onClick: () => setActiveFuri(index),
									"aria-pressed": activeFuri === index,
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["0", index + 1] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: stage }),
										index < 7 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})
									]
								}, stage))
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "business-furi-center",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sprout, {}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "FURI · SHEGER CITY, ETHIOPIA" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [
										"Circular agriculture",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
										"project concept"
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Potential resource flows · " })
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "business-furi-note",
							"aria-live": "polite",
							children: [
								"Selected system component:",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: [
									"Livestock",
									"Manure",
									"Biodigester",
									"Biogas",
									"Energy",
									"Digestate",
									"Organic fertilizer",
									"Forage & feed"
								][activeFuri] })
							]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "section",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "shell",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageSectionHeading, {
							eyebrow: "Business development",
							title: "From an identified need to a considered model",
							body: "A business concept is strengthened by understanding its customer, technology, operating requirements, financial assumptions, and monitoring approach."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "business-development-list",
							children: developmentSteps.map((step, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								className: activeStep === index ? "is-active" : "",
								onClick: () => setActiveStep(index),
								"aria-pressed": activeStep === index,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: String(index + 1).padStart(2, "0") }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: step }),
									index < developmentSteps.length - 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})
								]
							}, step))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "business-active-step",
							"aria-live": "polite",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["DEVELOPMENT STEP / ", String(activeStep + 1).padStart(2, "0")] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: developmentSteps[activeStep] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Consider this step in relation to the market, operations, technology, and local context." })
							]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "section engagement-sage",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "shell",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageSectionHeading, {
						eyebrow: "Illustrative planning tool",
						title: "Explore a business model canvas",
						body: "A conceptual planning framework, not a completed assessment of a specific business."
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "business-canvas",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "business-canvas-grid",
							children: businessCanvas.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								className: activeCanvas === index ? "is-active" : "",
								onClick: () => setActiveCanvas(index),
								"aria-pressed": activeCanvas === index,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["0", index + 1] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: item })]
							}, item))
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "business-canvas-detail",
							"aria-live": "polite",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Workflow, {}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["CANVAS ELEMENT / 0", activeCanvas + 1] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: businessCanvas[activeCanvas] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Use this element to examine the assumptions, evidence, and decisions relevant to a prospective climate business." })
							]
						})]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "section",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "shell business-value-layout",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "engagement-eyebrow engagement-eyebrow-green",
							children: "Connected dimensions"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Business fundamentals and climate value belong in the same conversation." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Business models can be explored through customer value, technical feasibility, operating costs, financial sustainability, climate benefits, social value, and potential scalability." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							className: "engagement-text-link",
							to: "/carbon-markets",
							children: ["Explore carbon markets & climate finance ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							className: "engagement-text-link engagement-secondary-link",
							to: "/projects",
							children: ["Explore project themes ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "business-value-selector",
						children: [
							"Customer value",
							"Technical feasibility",
							"Operating costs",
							"Financial sustainability",
							"Climate benefits",
							"Social value",
							"Scalability"
						].map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							className: selectedValue === item ? "is-active" : "",
							onClick: () => setSelectedValue(item),
							"aria-pressed": selectedValue === item,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["0", index + 1] }),
								item,
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {})
							]
						}, item))
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BottomCta, {
				title: "Have an Idea for a Climate Business?",
				body: "Let’s explore how technology, market needs, climate benefits, and business fundamentals can come together.",
				primary: "Develop a climate business"
			})
		]
	});
}
function PartnersEngagementPage() {
	const [activeOrganization, setActiveOrganization] = (0, import_react.useState)(0);
	const [activeEcosystem, setActiveEcosystem] = (0, import_react.useState)(0);
	const ecosystem = [
		["Government", "Public institutions can engage around climate planning, agriculture, and development priorities."],
		["Research", "Research collaboration can support knowledge generation and technology evaluation."],
		["Finance", "Finance stakeholders can explore climate investment and appropriate project pathways."],
		["Technology", "Technology expertise can support system design, data, energy, and implementation."],
		["Development", "Development organizations can engage on climate action, capacity, and sustainable investment."],
		["Private sector", "Businesses can develop commercial models and practical climate technologies."],
		["Implementation", "Local expertise and partners help projects respond to operational contexts."]
	];
	const collaborationSteps = [
		"Identify shared priorities",
		"Define the opportunity",
		"Develop the concept",
		"Assess feasibility",
		"Mobilize expertise",
		"Support implementation",
		"Monitor and learn",
		"Explore scaling"
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "engagement-page partners-page",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditorialHero, {
				eyebrow: "Partners & engagement",
				title: "Partnerships That Turn Climate Ambition into Action",
				subtitle: "Connecting expertise, institutions, technology, finance, and local knowledge to advance practical climate solutions.",
				image: "landscape",
				imageAlt: mediaAlt.landscape,
				primary: "Explore collaboration"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "section engagement-intro",
				id: "page-content",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "shell engagement-intro-grid",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "engagement-index",
						children: "01 / Collaboration"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Climate action depends on connected expertise." }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Public institutions, research organizations, development partners, businesses, financiers, and communities can bring complementary knowledge to climate solutions." })] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "shell partners-ecosystem",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "partners-ecosystem-network",
						children: ecosystem.map(([name], index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							className: activeEcosystem === index ? "is-active" : "",
							onClick: () => setActiveEcosystem(index),
							"aria-pressed": activeEcosystem === index,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["0", index + 1] }), name]
						}, name))
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "partners-ecosystem-center",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Handshake, {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [
								"Practical climate",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
								"solutions"
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: ecosystem[activeEcosystem][1] })
						]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "section engagement-soft",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "shell",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageSectionHeading, {
						eyebrow: "Organizations and partnership ecosystem",
						title: "Shared priorities. Complementary expertise.",
						body: "The organizations below are named in company content with relevant engagement or collaboration areas. Inclusion here is not a claim of formal partnership, endorsement, funding, or client status."
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "organization-layout",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "organization-list",
							children: organizations.map(([name], index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								className: activeOrganization === index ? "is-active" : "",
								onClick: () => setActiveOrganization(index),
								"aria-pressed": activeOrganization === index,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["0", index + 1] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: name }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})
								]
							}, name))
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "organization-detail",
							"aria-live": "polite",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["ENGAGEMENT FOCUS / 0", activeOrganization + 1] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: organizations[activeOrganization][0] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: organizations[activeOrganization][1] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Collaboration focus described in official company content; relationship status is not implied." })
							]
						})]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "section engagement-dark",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "shell",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageSectionHeading, {
						eyebrow: "A considered approach",
						title: "How we collaborate",
						body: "The engagement journey depends on the opportunity, partner roles, project scope, and local context."
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "partners-journey",
						children: collaborationSteps.map((step, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["0", index + 1] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: step }),
							index < collaborationSteps.length - 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})
						] }, step))
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "section",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "shell",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageSectionHeading, {
							eyebrow: "Areas for collaboration",
							title: "Work together across practical climate challenges."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "collaboration-areas",
							children: [
								"Climate project development",
								"Applied research",
								"Renewable energy & biogas",
								"Circular agriculture",
								"Digital MRV & climate data",
								"GHG inventories",
								"Climate finance",
								"Capacity development",
								"Climate business models"
							].map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: index === 4 ? "/digital-mrv" : index === 8 ? "/climate-business-models" : index === 6 ? "/carbon-markets" : "/contact",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["0", index + 1] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: item }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {})
								]
							}, item))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "partners-impact-link",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Partnerships can connect expertise with intended outcomes." }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								className: "engagement-text-link",
								to: "/impact",
								children: ["Explore impact priorities ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
							})]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "section engagement-sage",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "shell partners-audience",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "engagement-eyebrow engagement-eyebrow-green",
							children: "Open engagement"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Bring expertise, questions, and shared priorities." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Potential collaborators include research organizations, public institutions, investors and financiers, technology providers, businesses, development organizations, and project developers." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							className: "engagement-button engagement-button-green",
							to: "/contact",
							children: ["Explore a partnership ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {})]
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "audience-tags",
						children: audiences.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, {}), item] }, item))
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BottomCta, {
				title: "Let's Explore a Partnership",
				body: "Good climate solutions grow from clear priorities, relevant expertise, and practical collaboration.",
				primary: "Explore a partnership"
			})
		]
	});
}
function ImpactPrioritiesPage() {
	const [activeImpact, setActiveImpact] = (0, import_react.useState)(0);
	const [activeTransition, setActiveTransition] = (0, import_react.useState)(0);
	const transitions = [
		["Activity", "An action or intervention within a project."],
		["Output", "An immediate product or service resulting from activity."],
		["Outcome", "A change that can be assessed with suitable indicators and evidence."],
		["Longer-term impact", "A broader intended contribution over time, not assumed from activity alone."]
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "engagement-page impact-page",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditorialHero, {
				eyebrow: "Impact priorities",
				title: "Climate Action with Measurable Results",
				subtitle: "We focus on solutions that connect emissions reduction with cleaner energy, productive agriculture, resource efficiency, stronger data, and resilient communities.",
				image: "landscape",
				imageAlt: mediaAlt.landscape,
				primary: "Explore impact priorities"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "section engagement-intro",
				id: "page-content",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "shell engagement-intro-grid",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "engagement-index",
						children: "01 / Our philosophy"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Climate solutions should create value beyond emissions reductions." }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Potential value can extend to energy access, agricultural productivity, resource efficiency, employment, food systems, and local economic development. Each outcome depends on project design and evidence." })] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "shell impact-dimensions",
					children: [
						[
							"Climate value",
							"Emissions · resilience · resource use",
							Leaf
						],
						[
							"Economic value",
							"Enterprises · investment · productivity",
							CircleDollarSign
						],
						[
							"Social & development value",
							"Communities · institutions · livelihoods",
							Users
						]
					].map(([title, body, Icon]) => {
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: title }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: body })
						] }, title);
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "section engagement-soft",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "shell",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageSectionHeading, {
						eyebrow: "Impact priority explorer",
						title: "One climate agenda. Multiple areas of value.",
						body: "Select a priority to see how it relates to the company’s official climate and development focus. These are intended areas, not quantified results."
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "impact-explorer",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "impact-priority-list",
							children: impactAreas.map(([title], index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								className: activeImpact === index ? "is-active" : "",
								onClick: () => setActiveImpact(index),
								"aria-pressed": activeImpact === index,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: String(index + 1).padStart(2, "0") }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: title }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})
								]
							}, title))
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "impact-detail",
							"aria-live": "polite",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									"PRIORITY / ",
									String(activeImpact + 1).padStart(2, "0"),
									" OF 11"
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: impactAreas[activeImpact][0] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: impactAreas[activeImpact][1] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "impact-qualifier",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {}), " Potential contribution · project-specific · no measured outcome implied"]
								})
							]
						})]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "section engagement-dark",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "shell",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageSectionHeading, {
							eyebrow: "One intervention can connect outcomes",
							title: "Consider the full system, not a single metric.",
							body: "The Furi biogas and circular agriculture concept illustrates how resource flows can connect potential value areas. This is not a record of measured results."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "impact-chain",
							children: [
								"Biogas",
								"Renewable energy",
								"Manure management",
								"Resource recovery",
								"Organic fertilizer",
								"Circular agriculture",
								"Potential climate benefits"
							].map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["0", index + 1] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: item }),
								index < 6 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})
							] }, item))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							className: "engagement-text-link engagement-text-link-light",
							to: "/featured-project",
							children: ["Explore the featured project concept ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {})]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "section",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "shell impact-measure-layout",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "engagement-eyebrow engagement-eyebrow-green",
							children: "Measurement and evidence"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Impact should be measured, not just described." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Appropriate indicators, field data, greenhouse gas accounting, digital MRV, monitoring, reporting, data quality, and transparent calculations can help build a stronger evidence base." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							className: "engagement-button engagement-button-green",
							to: "/digital-mrv",
							children: ["Explore Digital MRV ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {})]
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "impact-evidence-stack",
						children: [
							"Appropriate indicators",
							"Field data",
							"GHG accounting",
							"Monitoring",
							"Data quality",
							"Transparent reporting"
						].map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["0", index + 1] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: item }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {})
						] }, item))
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "section engagement-sage",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "shell",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageSectionHeading, {
							eyebrow: "From work to evidence",
							title: "Separate activities, outputs, outcomes, and longer-term impact.",
							body: "A clear results chain helps distinguish what a project does from what can be measured and what it intends to contribute over time."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "impact-transition",
							children: transitions.map(([title], index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								className: activeTransition === index ? "is-active" : "",
								onClick: () => setActiveTransition(index),
								"aria-pressed": activeTransition === index,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["0", index + 1] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: title }),
									index < 3 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})
								]
							}, title))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "impact-transition-detail",
							"aria-live": "polite",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["RESULTS CHAIN / ", String(activeTransition + 1).padStart(2, "0")] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: transitions[activeTransition][0] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: transitions[activeTransition][1] })
							]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "section",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "shell",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageSectionHeading, {
						eyebrow: "Connected pages",
						title: "Explore the systems behind impact."
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "impact-related",
						children: [
							[
								"Projects",
								"Explore project themes and the Furi concept.",
								"/projects"
							],
							[
								"Digital MRV",
								"See how data can support measurement and reporting.",
								"/digital-mrv"
							],
							[
								"Climate business models",
								"Connect technology, markets, and operations.",
								"/climate-business-models"
							],
							[
								"Carbon markets & climate finance",
								"Explore assessment and finance pathways.",
								"/carbon-markets"
							]
						].map(([title, body, href]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: href,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: title }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: body }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {})
							]
						}, title))
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BottomCta, {
				title: "Let's Build Climate Solutions That Create Lasting Value.",
				body: "Discuss an impact-focused project grounded in evidence, practical implementation, and local priorities.",
				primary: "Discuss an impact-focused project"
			})
		]
	});
}
function WhyAfricaPage() {
	const [activeCapability, setActiveCapability] = (0, import_react.useState)(0);
	const [activeApproach, setActiveApproach] = (0, import_react.useState)(0);
	const approach = [
		"Understand",
		"Design",
		"Assess",
		"Finance",
		"Implement",
		"Measure",
		"Report",
		"Scale"
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "engagement-page why-page",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EditorialHero, {
				eyebrow: "Why Africa Climate Actions",
				title: "Local Understanding. Global Climate Ambition.",
				subtitle: "Africa needs climate solutions designed around its production systems, institutions, markets, resources, and development priorities.",
				image: "landscape",
				imageAlt: mediaAlt.landscape,
				primary: "Explore our approach"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "section engagement-intro",
				id: "page-content",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "shell engagement-intro-grid",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "engagement-index",
						children: "01 / The central idea"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Climate solutions must work in the real world." }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Effective climate work connects science, engineering, finance, digital technologies, local knowledge, partnerships, implementation, and measurement." })] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "shell why-equation",
					children: [[
						"Science",
						"Engineering",
						"Technology",
						"Finance",
						"Local knowledge",
						"Partnerships"
					].map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [item, index < 5 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "+" })] }, item)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "= Practical climate solutions" })]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "section engagement-soft",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "shell why-context-layout",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "engagement-eyebrow engagement-eyebrow-green",
							children: "A place-specific approach"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Design around context. Build for use." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Climate solutions benefit from attention to production systems, agricultural realities, energy requirements, available resources, institutions, market conditions, financing realities, and development priorities." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "These contexts differ across places and projects; solutions should not assume a single model fits everywhere." })
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "why-context-list",
						children: [
							"Local production systems",
							"Agricultural realities",
							"Energy requirements",
							"Available resources",
							"Institutional contexts",
							"Market conditions",
							"Financing realities",
							"Development priorities"
						].map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["0", index + 1] }),
							item,
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {})
						] }, item))
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "section",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "shell",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageSectionHeading, {
						eyebrow: "Connected expertise",
						title: "Capabilities that work across boundaries.",
						body: "Explore how the company’s official areas of work can connect rather than operate as isolated services."
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "why-capability-layout",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "why-capability-map",
							children: whyCapabilities.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								className: activeCapability === index ? "is-active" : "",
								onClick: () => setActiveCapability(index),
								"aria-pressed": activeCapability === index,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["0", index + 1] }), item]
							}, item))
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "why-capability-detail",
							"aria-live": "polite",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Network, {}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									"CAPABILITY / ",
									String(activeCapability + 1).padStart(2, "0"),
									" OF 10"
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: whyCapabilities[activeCapability] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Connect this capability with relevant technical, commercial, data, and implementation considerations for each project." }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									"Science ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
									" Engineering ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
									" Finance ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
									" Local knowledge"
								] })
							]
						})]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "section engagement-dark",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "shell",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageSectionHeading, {
							eyebrow: "From concept to implementation",
							title: "A practical project pathway.",
							body: "The approach can span early concepts, feasibility, project design, financing preparation, implementation, monitoring, reporting, and scaling depending on project scope."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "why-approach-list",
							children: approach.map((step, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								className: activeApproach === index ? "is-active" : "",
								onClick: () => setActiveApproach(index),
								"aria-pressed": activeApproach === index,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["0", index + 1] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: step }),
									index < approach.length - 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})
								]
							}, step))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "why-approach-detail",
							"aria-live": "polite",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["PROJECT PATHWAY / 0", activeApproach + 1] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: approach[activeApproach] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: [
									"Explore the climate and development context.",
									"Shape a practical technical approach.",
									"Consider feasibility, emissions, and economics.",
									"Prepare for appropriate finance pathways.",
									"Plan real-world delivery.",
									"Monitor relevant activity and evidence.",
									"Structure reporting and learning.",
									"Consider long-term operation and replication."
								][activeApproach] })
							]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "section",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "shell",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageSectionHeading, {
						eyebrow: "Principles in practice",
						title: "Practicality, measurement, connection, and growth."
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "why-principles",
						children: [
							["Practical", "Solutions designed around implementation realities."],
							["Measurable", "Climate action supported by data, monitoring, and evidence."],
							["Connected", "Technology, agriculture, energy, finance, and local knowledge working together."],
							["Scalable", "Approaches designed with long-term operation and potential replication in mind."]
						].map(([title, body], index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["0", index + 1] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: title }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: body })
						] }, title))
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "section engagement-sage",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "shell why-furi-layout",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "engagement-eyebrow engagement-eyebrow-green",
							children: "Featured project concept"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Resource recovery, connected to production." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "The Furi integrated biogas, forage, and dairy concept illustrates potential connections among agriculture, energy, and resource recovery. It is not presented here as a measured result." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							className: "engagement-text-link",
							to: "/featured-project",
							children: ["Explore the Furi concept ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {})]
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "why-furi-flow",
						children: [
							"Livestock",
							"Manure",
							"Biogas",
							"Energy",
							"Digestate",
							"Fertilizer",
							"Forage",
							"Livestock"
						].map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["0", index + 1] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: item }),
							index < 7 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})
						] }, `${item}-${index}`))
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "section",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "shell why-audiences",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "engagement-eyebrow engagement-eyebrow-green",
							children: "Who we work with"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Different perspectives. Shared climate priorities." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Potential collaborators include businesses, public institutions, agricultural organizations, research institutions, technology providers, investors and financiers, development organizations, and project developers. These are audience groups, not claims of existing clients." })
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "audience-tags",
						children: audiences.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, {}), item] }, item))
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "section engagement-dark",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "shell why-commitment",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "engagement-eyebrow",
							children: "Our commitment"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Practical Solutions. Transparent Data. Meaningful Partnerships." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "We focus on technically grounded approaches, realistic business models, credible data, appropriate monitoring, and collaboration shaped around project context." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							className: "engagement-button engagement-button-light",
							to: "/services",
							children: ["Explore our solutions ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							className: "engagement-button engagement-button-outline",
							to: "/contact",
							children: ["Let’s talk ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {})]
						})] })
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BottomCta, {
				title: "Have a Climate Challenge Worth Solving?",
				body: "Let’s explore how the right combination of expertise, technology, finance, and partnerships can turn your idea into a practical pathway.",
				primary: "Explore our approach"
			})
		]
	});
}
var inquiryTopics = [
	"Climate Project Development",
	"Carbon Markets & Climate Finance",
	"Digital MRV & Climate Data",
	"Renewable Energy & Biogas",
	"Climate Business Models",
	"Partnerships & Research",
	"General Inquiry"
];
var projectStages = [
	"Early Idea",
	"Concept Development",
	"Feasibility Assessment",
	"Seeking Financing",
	"Implementation",
	"Monitoring and Reporting",
	"Partnership Discussion",
	"Other"
];
function buildContactMailto(data) {
	const orgText = data.organization ? ` (${data.organization})` : "";
	const subject = `Climate Project Inquiry: ${data.inquiryType} — ${data.name}${orgText}`;
	const body = [
		`Dear Africa Climate Actions Team,`,
		``,
		`I am submitting an inquiry via the Africa Climate Actions website:`,
		``,
		`--- CONTACT INFORMATION ---`,
		`Full Name: ${data.name}`,
		`Organization: ${data.organization || "Not provided"}`,
		`Work Email: ${data.email}`,
		`Phone Number: ${data.phone || "Not provided"}`,
		`Country: ${data.country || "Not provided"}`,
		``,
		`--- INQUIRY DETAILS ---`,
		`Inquiry Type: ${data.inquiryType}`,
		`Project Stage: ${data.projectStage || "Not specified"}`,
		``,
		`--- MESSAGE ---`,
		data.message,
		``,
		`---`,
		`Prepared via Africa Climate Actions PLC website inquiry form.`
	].join("\r\n");
	return `mailto:info@africaclimateactions.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
function LetsTalkPage() {
	const [topic, setTopic] = (0, import_react.useState)("General Inquiry");
	const [submissionState, setSubmissionState] = (0, import_react.useState)("idle");
	const [mailtoUrl, setMailtoUrl] = (0, import_react.useState)("");
	const handleSubmit = (event) => {
		event.preventDefault();
		const form = event.currentTarget;
		if (!form.reportValidity()) return;
		const formData = new FormData(form);
		if (formData.get("consent") !== "on") {
			const consentInput = form.querySelector("input[name=\"consent\"]");
			if (consentInput) {
				consentInput.focus();
				consentInput.reportValidity();
			}
			return;
		}
		const getValue = (field) => {
			const value = formData.get(field);
			return typeof value === "string" ? value.trim() : "";
		};
		const name = getValue("name");
		const email = getValue("email");
		const message = getValue("message");
		const inquiryType = getValue("inquiryType") || topic;
		if (!name || !email || !message) {
			form.reportValidity();
			return;
		}
		const uri = buildContactMailto({
			name,
			organization: getValue("organization"),
			email,
			phone: getValue("phone"),
			country: getValue("country"),
			inquiryType,
			projectStage: getValue("projectStage"),
			message
		});
		setMailtoUrl(uri);
		setSubmissionState("prepared");
		if (typeof window !== "undefined") {
			const link = document.createElement("a");
			link.href = uri;
			link.style.display = "none";
			document.body.appendChild(link);
			link.click();
			document.body.removeChild(link);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "engagement-page talk-page",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "talk-hero",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "shell talk-hero-layout",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "talk-hero-copy",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "engagement-eyebrow engagement-eyebrow-green",
								children: "Let’s talk"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: "Let’s Build the Next Climate Solution Together." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Tell us about your climate challenge, project idea, business opportunity, research interest, or partnership proposal. Let’s explore the next practical step." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "talk-contact-quick",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: "mailto:info@africaclimateactions.com",
									children: ["info@africaclimateactions.com ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: "tel:+251923275050",
									children: ["+251 923 275 050 ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {})]
								})]
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "talk-hero-image",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: media.landscape,
							alt: mediaAlt.landscape,
							fetchPriority: "high"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Representative African agricultural landscape · illustrative stock photography" })]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "section talk-form-section",
				id: "contact-form",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "shell",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageSectionHeading, {
							eyebrow: "Start a conversation",
							title: "What would you like to discuss?",
							body: "Choose a topic to personalize the inquiry form, then share the details you’re comfortable providing."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "talk-topic-list",
							role: "group",
							"aria-label": "Select an inquiry topic",
							children: inquiryTopics.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								className: topic === item ? "is-active" : "",
								onClick: () => setTopic(item),
								"aria-pressed": topic === item,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["0", index + 1] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: item }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {})
								]
							}, item))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "talk-form-layout",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
								className: "talk-form",
								onSubmit: handleSubmit,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "talk-form-head",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "INQUIRY FORM" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Required fields are marked *" })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "talk-honeypot",
										"aria-hidden": "true",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
											htmlFor: "website",
											children: "Leave this field blank"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											id: "website",
											name: "website",
											tabIndex: -1,
											autoComplete: "off"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "talk-form-grid",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["Full name *", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												name: "name",
												autoComplete: "name",
												required: true
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["Organization", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												name: "organization",
												autoComplete: "organization"
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["Work email *", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												name: "email",
												type: "email",
												autoComplete: "email",
												required: true
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["Phone number", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												name: "phone",
												type: "tel",
												autoComplete: "tel"
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["Country", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
												name: "country",
												autoComplete: "country-name"
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["Inquiry type *", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
												name: "inquiryType",
												value: topic,
												onChange: (event) => setTopic(event.target.value),
												required: true,
												children: inquiryTopics.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: item }, item))
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["Project stage", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
												name: "projectStage",
												defaultValue: "",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
													value: "",
													children: "Select a stage"
												}), projectStages.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: item }, item))]
											})] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
												className: "talk-message-label",
												children: ["Message *", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
													name: "message",
													rows: 5,
													required: true,
													placeholder: "Tell us briefly about your project, challenge, goals, or the type of collaboration you are exploring."
												})]
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "talk-consent",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "checkbox",
											name: "consent",
											required: true
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
											"I agree to have the information above included in an email to Africa Climate Actions. Please review the ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
												to: "/privacy",
												children: "privacy notice"
											}),
											"."
										] })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										className: "engagement-button engagement-button-green",
										type: "submit",
										children: ["Prepare email inquiry ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "talk-form-disclaimer",
										children: "Clicking “Prepare email inquiry” will open your default email application with your inquiry details pre-filled. You must click Send in your email application to deliver the message to info@africaclimateactions.com."
									}),
									submissionState === "prepared" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "talk-form-status is-success",
										role: "status",
										"aria-live": "polite",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
											"Your email draft has been prepared and opened in your email application. Please review the details and click ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Send" }),
											" in your email app."
										] }), mailtoUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "talk-form-reopen",
											children: [
												"Didn’t open automatically?",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
													href: mailtoUrl,
													className: "text-link",
													children: ["Click here to open email draft ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "w-3.5 h-3.5 inline" })]
												})
											]
										})]
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
								className: "talk-direct-contact",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "engagement-eyebrow engagement-eyebrow-green",
										children: "Direct contact"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Africa Climate Actions PLC" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("address", { children: [
										"Nefas Silk Lafto Sub City,",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
										"Woreda 01",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
										"Addis Ababa, Ethiopia"
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										href: "tel:+251923275050",
										children: ["+251 923 275 050 ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "talk-email-label",
										children: "General inquiries"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										href: "mailto:info@africaclimateactions.com",
										children: ["info@africaclimateactions.com ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "talk-email-label",
										children: "Leadership — Dr. Biruk Alemu"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										href: "mailto:biruk@africaclimateactions.com",
										children: ["biruk@africaclimateactions.com ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "talk-email-label",
										children: "Projects"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										href: "mailto:projects@africaclimateactions.com",
										children: ["projects@africaclimateactions.com ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "talk-email-label",
										children: "Partnerships"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										href: "mailto:partnerships@africaclimateactions.com",
										children: ["partnerships@africaclimateactions.com ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "talk-response",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "WHAT HAPPENS NEXT?" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
												"You share your idea ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {}),
												" We understand your need ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {}),
												" We explore a suitable pathway ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {}),
												" We discuss potential next steps"
											] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "An intended engagement approach, not a guaranteed response time or service commitment." })
										]
									})
								]
							})]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "engagement-dark talk-invitation",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "shell",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "engagement-eyebrow",
							children: "Partnership invitation"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Good Climate Solutions Start With Good Conversations." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Businesses, researchers, institutions, project developers, investors, and technology partners are welcome to get in touch." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							className: "engagement-button engagement-button-light",
							href: "#contact-form",
							children: ["Send an inquiry ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {})]
						})
					]
				})
			})
		]
	});
}
var Route$12 = createFileRoute("/carbon-markets")({
	head: () => ({ meta: [{ title: "Carbon Markets & Climate Finance | Africa Climate Actions PLC" }, {
		name: "description",
		content: "Assess climate-project opportunities, carbon-market readiness, and climate-finance preparation with Africa Climate Actions PLC."
	}] }),
	component: CarbonMarketsPage
});
var Route$11 = createFileRoute("/climate-business-models")({
	head: () => ({ meta: [{ title: "Climate Business Models | Africa Climate Actions PLC" }, {
		name: "description",
		content: "Explore business models connecting climate technologies, market needs, practical implementation, and long-term value."
	}] }),
	component: ClimateBusinessModelsPage
});
var Route$10 = createFileRoute("/contact")({
	head: () => ({ meta: [{ title: "Contact Africa Climate Actions PLC | Let’s Talk" }, {
		name: "description",
		content: "Tell Africa Climate Actions PLC about your climate challenge, project idea, business opportunity, research interest, or partnership proposal."
	}] }),
	component: LetsTalkPage
});
var ecosystemNodes = [
	{
		name: "Field data",
		note: "Information collected from project activities and field operations.",
		icon: ScanLine
	},
	{
		name: "Sensors",
		note: "Digital measurement technologies can provide structured data for relevant monitoring parameters.",
		icon: Radio
	},
	{
		name: "Activity data",
		note: "Operational information used in calculations and monitoring.",
		icon: ClipboardCheck
	},
	{
		name: "Technology performance",
		note: "Monitoring can organize information about relevant technology operation and performance.",
		icon: Gauge
	},
	{
		name: "GHG calculations",
		note: "Activity and emissions data can be processed to support greenhouse-gas accounting.",
		icon: ChartColumn
	},
	{
		name: "Baseline",
		note: "Comparison against an appropriate baseline can support emissions estimation.",
		icon: Network
	},
	{
		name: "Emissions estimation",
		note: "Appropriate methods can use activity data and parameters to estimate emissions.",
		icon: Workflow
	},
	{
		name: "Carbon monitoring",
		note: "Organized monitoring data can support carbon-project reporting workflows.",
		icon: Leaf
	},
	{
		name: "NDC indicators",
		note: "Relevant project information can be organized alongside climate indicators.",
		icon: ScanLine
	},
	{
		name: "Data quality",
		note: "Checks can help identify incomplete or inconsistent information for review.",
		icon: ShieldCheck
	},
	{
		name: "Analytics",
		note: "Data can be transformed into indicators and insights for decision making.",
		icon: ChartColumn
	},
	{
		name: "Reporting",
		note: "Structured outputs can support climate reporting and verification-ready documentation.",
		icon: FileCheckCorner
	}
];
var pipeline = [
	["Field", "Climate and project activities happen in the real world."],
	["Collect", "Relevant field, activity, technology, and sensor data can be collected digitally."],
	["Validate", "Data checks and quality-control processes help identify incomplete or inconsistent information."],
	["Calculate", "Data can feed greenhouse-gas calculations using appropriate methodologies."],
	["Analyze", "Analytics can help identify trends, anomalies, performance, and project indicators."],
	["Report", "Structured information can support climate reporting and project documentation."],
	["Review / verify", "Organized monitoring information can support review and independent verification processes."]
];
var dataDomains = [
	"Agriculture",
	"Energy",
	"Livestock",
	"Waste",
	"Renewable energy",
	"Carbon projects",
	"Climate programs"
];
var sectorExamples = {
	Agriculture: [
		"Activity data",
		"Production information",
		"Resource use",
		"Emissions-related parameters"
	],
	Energy: [
		"Energy generation",
		"Energy consumption",
		"Technology performance",
		"Relevant activity data"
	],
	Livestock: [
		"Livestock activity",
		"Manure management",
		"Biogas systems",
		"Relevant emissions parameters"
	],
	Waste: [
		"Waste quantities",
		"Treatment systems",
		"Energy recovery",
		"Emissions-related activity data"
	],
	"Renewable energy": [
		"System activity",
		"Energy use",
		"Technology operation",
		"Performance monitoring"
	],
	"Carbon projects": [
		"Monitoring parameters",
		"Baseline information",
		"Project activity data",
		"GHG calculations and reporting"
	],
	"Climate programs": [
		"Field activity",
		"Climate indicators",
		"Data quality",
		"Structured reporting"
	]
};
var furiStages = [
	"Livestock",
	"Manure",
	"Biodigester",
	"Biogas",
	"Energy",
	"Digestate",
	"Organic fertilizer",
	"Forage & feed",
	"Back to livestock"
];
var qualitySteps = [
	"Collect",
	"Check",
	"Validate",
	"Flag",
	"Correct",
	"Approve",
	"Archive"
];
var trustStack = [
	"Method",
	"Data",
	"Quality",
	"Calculation",
	"Documentation",
	"Review"
];
var architectureLayers = [
	[
		"01",
		"Field",
		"Project activities · field teams · devices · sensors"
	],
	[
		"02",
		"Data collection",
		"Mobile forms · digital collection · remote inputs"
	],
	[
		"03",
		"Data management",
		"Database · validation · quality control · storage"
	],
	[
		"04",
		"Analytics",
		"GHG calculations · baseline analysis · indicators"
	],
	[
		"05",
		"Reporting",
		"Dashboards · reports · NDC indicators · review-ready records"
	]
];
var demoSteps = [
	"Project activity",
	"Field data",
	"Data check",
	"GHG calculation",
	"Analytics",
	"Reporting",
	"Climate decision"
];
function DashboardMockup() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "dmrv-dashboard",
		"aria-label": "Illustrative climate data dashboard",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "dmrv-dashboard-head",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "PROJECT MONITORING WORKSPACE" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Climate data overview" })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "dmrv-live-label",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}), " Illustrative concept"]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "dmrv-dashboard-status",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "PROJECT STATUS" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Concept view" })] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "MONITORING PERIOD" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Not configured" })] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "DATA COMPLETENESS" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Illustrative" })] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "LAST DATA UPDATE" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "No live data" })] })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "dmrv-dashboard-grid",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "dmrv-chart-panel",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "dmrv-panel-title",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Emissions comparison" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Illustrative workflow · no measured values" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "dmrv-chart-legend",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}), " Baseline concept"] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}), " Project scenario concept"] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
							viewBox: "0 0 640 180",
							role: "img",
							"aria-label": "Illustrative baseline and project scenario lines without a numeric scale",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
									className: "dmrv-chart-grid",
									d: "M0 28H640M0 72H640M0 116H640M0 160H640"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
									className: "dmrv-chart-line dmrv-line-baseline",
									d: "M0 40 C75 48 85 38 150 52 S240 56 300 66 S400 58 460 79 S550 76 640 92"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
									className: "dmrv-chart-line dmrv-line-project",
									d: "M0 57 C65 62 93 67 150 76 S242 84 300 100 S390 97 460 116 S560 122 640 143"
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "dmrv-chart-axis",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Activity data" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Monitoring sequence · illustrative" })]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "dmrv-activity-panel",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "dmrv-panel-title",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Activity data domains" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Examples only" })]
					}), [
						"Energy",
						"Agriculture",
						"Livestock",
						"Waste",
						"Technology performance"
					].map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "dmrv-activity-row",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { style: { "--bar-width": `${42 + index * 9}%` } }) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Concept" })
						]
					}, item))]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "dmrv-dashboard-foot",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Database, {}), " Field activity"] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartColumn, {}), " Calculations & analytics"] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileCheckCorner, {}), " Reporting workflow"] })
				]
			})
		]
	});
}
function DigitalMrvPage() {
	const [activeNode, setActiveNode] = (0, import_react.useState)(0);
	const [activePipeline, setActivePipeline] = (0, import_react.useState)(0);
	const [activeSector, setActiveSector] = (0, import_react.useState)(dataDomains[0]);
	const [activeTrace, setActiveTrace] = (0, import_react.useState)(0);
	const [activeFuri, setActiveFuri] = (0, import_react.useState)(0);
	const [demoStage, setDemoStage] = (0, import_react.useState)(-1);
	const [baselineMode, setBaselineMode] = (0, import_react.useState)("Comparison");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "dmrv-page",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "dmrv-hero",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						className: "dmrv-hero-photo",
						src: media.data,
						alt: mediaAlt.data,
						fetchPriority: "high"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "dmrv-hero-shade" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "shell dmrv-hero-layout",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "dmrv-hero-copy",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "dmrv-eyebrow",
									children: "Digital MRV & climate data"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", { children: [
									"From Field Data",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
									"to ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "Climate Intelligence" })
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Digital systems that connect field activities, monitoring, GHG accounting, analytics, and reporting for practical climate action." }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "dmrv-hero-actions",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										className: "dmrv-button dmrv-button-light",
										href: "#how-it-works",
										children: ["Explore how it works ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDown, {})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
										className: "dmrv-button dmrv-button-outline",
										to: "/contact",
										children: ["Discuss a Digital MRV project ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {})]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "dmrv-hero-caption",
									children: "Representative satellite infrastructure in agricultural fields ·"
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "dmrv-hero-architecture",
							"aria-label": "Illustrative Digital MRV architecture",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "dmrv-architecture-label",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "ILLUSTRATIVE DIGITAL MRV ARCHITECTURE" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "CONCEPT" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "dmrv-hero-flow",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											className: activePipeline === 0 ? "is-active" : "",
											onMouseEnter: () => setActivePipeline(0),
											onFocus: () => setActivePipeline(0),
											onClick: () => setActivePipeline(0),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ScanLine, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "FIELD ACTIVITY" })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											className: activePipeline === 1 ? "is-active" : "",
											onMouseEnter: () => setActivePipeline(1),
											onFocus: () => setActivePipeline(1),
											onClick: () => setActivePipeline(1),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Database, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "DIGITAL DATA" })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											className: activePipeline === 3 ? "is-active" : "",
											onMouseEnter: () => setActivePipeline(3),
											onFocus: () => setActivePipeline(3),
											onClick: () => setActivePipeline(3),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartColumn, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "GHG ACCOUNTING" })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											className: activePipeline === 5 ? "is-active" : "",
											onMouseEnter: () => setActivePipeline(5),
											onFocus: () => setActivePipeline(5),
											onClick: () => setActivePipeline(5),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileCheckCorner, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "CLIMATE INTELLIGENCE" })]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "dmrv-hero-signal",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									"aria-live": "polite",
									children: pipeline[activePipeline]?.[1]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "dmrv-illustrative-chip",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}), " Illustrative concept"]
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						className: "dmrv-scroll-cue",
						href: "#what-is-dmrv",
						children: ["Explore the system ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "section dmrv-definition",
				id: "what-is-dmrv",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "shell dmrv-definition-layout",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "dmrv-section-index",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "01" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Understand the system" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "dmrv-definition-copy",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "dmrv-eyebrow dmrv-eyebrow-green",
								children: "Start with the fundamentals"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "What Is Digital MRV?" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Digital Monitoring, Reporting and Verification uses digital tools and connected data processes to support the measurement, documentation, analysis, and reporting of climate-related activities and greenhouse gas emissions." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "dmrv-definition-note",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Digital MRV can support review and verification processes. It does not itself certify or verify carbon credits." })]
							})
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "shell dmrv-mrv-stages",
					children: [
						[
							"01",
							"Monitor",
							"Collect and track relevant activity and field data."
						],
						[
							"02",
							"Report",
							"Transform monitored information into structured calculations, indicators, analytics, and reports."
						],
						[
							"03",
							"Verify",
							"Prepare organized, traceable information that can support review and verification processes."
						]
					].map(([number, title, body]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: number }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: title }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: body }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "dmrv-stage-rule" })
					] }, number))
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "section dmrv-why-section",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "shell",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "dmrv-section-heading",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "dmrv-eyebrow dmrv-eyebrow-green",
							children: "Why it matters"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Good climate decisions need dependable information." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Digital systems can support clearer data processes and more useful monitoring, while outcomes still depend on methods, implementation, and data quality." })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "dmrv-why-list",
						children: [
							[
								"01",
								"Better data",
								"More structured and connected data collection."
							],
							[
								"02",
								"Stronger accountability",
								"Clearer records of activities, calculations, and reporting."
							],
							[
								"03",
								"Better decisions",
								"Data can support climate investment and project-management decisions."
							],
							[
								"04",
								"Scalable monitoring",
								"Digital systems can support monitoring across larger and more complex projects."
							]
						].map(([n, title, body]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: n }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: title }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: body })] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {})
						] }, n))
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "section dmrv-ecosystem-section",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "shell",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "dmrv-section-heading",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "dmrv-eyebrow",
								children: "A connected climate-data system"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "The Digital MRV Ecosystem" })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Field information, accounting, analytics, and reporting are connected parts of a monitoring system. Select a component to explore its role." })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "dmrv-ecosystem-layout",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "dmrv-ecosystem-map",
								"aria-label": "Interactive Digital MRV ecosystem diagram",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
										viewBox: "0 0 100 100",
										"aria-hidden": "true",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
											cx: "50",
											cy: "50",
											r: "29"
										}), ecosystemNodes.map((node, index) => {
											const angle = index / ecosystemNodes.length * Math.PI * 2 - Math.PI / 2;
											const isRelated = index === activeNode || (index + 1) % ecosystemNodes.length === activeNode || (index + ecosystemNodes.length - 1) % ecosystemNodes.length === activeNode;
											return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("line", {
												x1: "50",
												y1: "50",
												x2: 50 + Math.cos(angle) * 45,
												y2: 50 + Math.sin(angle) * 45,
												className: isRelated ? "is-related" : ""
											}, node.name);
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "dmrv-ecosystem-center",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Network, {}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "CONNECTED DATA" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [
												"Digital",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
												"MRV"
											] })
										]
									}),
									ecosystemNodes.map(({ name, icon: Icon }, index) => {
										const angle = index / ecosystemNodes.length * Math.PI * 2 - Math.PI / 2;
										return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											className: `dmrv-ecosystem-node dmrv-node-${index + 1}${activeNode === index ? " is-active" : ""}`,
											style: {
												left: `${50 + Math.cos(angle) * 42}%`,
												top: `${50 + Math.sin(angle) * 42}%`
											},
											onMouseEnter: () => setActiveNode(index),
											onFocus: () => setActiveNode(index),
											onClick: () => setActiveNode(index),
											"aria-pressed": activeNode === index,
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: name })]
										}, name);
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "dmrv-ecosystem-detail",
								"aria-live": "polite",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
										"COMPONENT / ",
										String(activeNode + 1).padStart(2, "0"),
										" OF 12"
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: ecosystemNodes[activeNode]?.name ?? "" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: ecosystemNodes[activeNode]?.note ?? "" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}), " Connected to the broader monitoring workflow"] })
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "dmrv-ecosystem-mobile",
							children: ecosystemNodes.map(({ name, note, icon: Icon }, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								className: activeNode === index ? "is-active" : "",
								onClick: () => setActiveNode(index),
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: name }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: note })] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})
								]
							}, name))
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "section dmrv-pipeline-section",
				id: "how-it-works",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "shell",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "dmrv-section-heading",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "dmrv-eyebrow dmrv-eyebrow-green",
								children: "How it works"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "A Digital MRV Pipeline" })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "A practical data journey from field activity to structured reporting and review." })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "dmrv-pipeline",
							style: { "--pipeline-progress": `${activePipeline / (pipeline.length - 1) * 100}%` },
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "dmrv-pipeline-track" }), pipeline.map(([title, body], index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								className: activePipeline === index ? "is-active" : activePipeline > index ? "is-complete" : "",
								onClick: () => setActivePipeline(index),
								onFocus: () => setActivePipeline(index),
								"aria-pressed": activePipeline === index,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: String(index + 1).padStart(2, "0") }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: title }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: body })
								]
							}, title))]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "dmrv-pipeline-detail",
							"aria-live": "polite",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["STEP ", String(activePipeline + 1).padStart(2, "0")] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: pipeline[activePipeline]?.[0] ?? "" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: pipeline[activePipeline]?.[1] ?? "" })
							]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "section dmrv-dashboard-section",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "shell",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "dmrv-section-heading",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "dmrv-eyebrow",
							children: "Conceptual interface"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Climate Data, Organized for Use." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Monitoring, activity data, calculations, and reporting can be brought together in a structured workspace." })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DashboardMockup, {})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "section dmrv-field-section",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "shell dmrv-field-layout",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
						className: "dmrv-field-photo",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: media.data,
								alt: mediaAlt.data,
								loading: "lazy",
								decoding: "async"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("figcaption", { children: "Representative satellite infrastructure in agricultural fields ·" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "dmrv-image-index",
								children: "FIELD CONTEXT / ILLUSTRATIVE"
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "dmrv-field-copy",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "dmrv-eyebrow dmrv-eyebrow-green",
								children: "Data begins in the field"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Where Climate Data Begins" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Relevant information starts with project activities and the systems being monitored. Depending on the project, digital collection can connect field records, activity data, devices, and technology performance." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "dmrv-field-flow",
								children: [
									["01", "Field activity"],
									["02", "Mobile / digital collection"],
									["03", "Sensor / device data"],
									["04", "Data validation"],
									["05", "Central data system"]
								].map(([number, title], index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: number }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: title }),
									index < 4 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDown, {})
								] }, number))
							})
						]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "section dmrv-technology-section",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "shell dmrv-technology-layout",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "dmrv-eyebrow dmrv-eyebrow-green",
							children: "Digital tools, selected for context"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Connecting the Physical World to Climate Data" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Depending on project requirements, Digital MRV systems can integrate appropriate technologies for monitoring and data collection. Not every project uses every technology." })
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "dmrv-technology-grid",
						children: [
							["Sensors", Radio],
							["GPS / location", MapPin],
							["Mobile collection", Tablet],
							["Remote sensing", ScanLine],
							["Satellite data", Network],
							["Digital databases", Database],
							["Analytics", ChartColumn],
							["AI-assisted analysis", Workflow]
						].map(([label, Icon]) => {
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: label })] }, label);
						})
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "section dmrv-accounting-section",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "shell dmrv-accounting-layout",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "dmrv-eyebrow",
							children: "GHG accounting"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "From Activity Data to GHG Accounting" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Digital systems can organize activity data and calculation workflows to support consistent greenhouse-gas accounting." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "dmrv-calculation-label",
							children: "Illustrative calculation architecture"
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "dmrv-calculation-flow",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "01" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Activity data" })] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "+" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "02" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Emission factors / appropriate parameters" })] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "+" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "03" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Methodology" })] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDown, {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "dmrv-calc-output",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartColumn, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "GHG calculation" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "dmrv-calc-output",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Gauge, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Emissions estimation" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "dmrv-calc-output",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileCheckCorner, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Reporting" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Conceptual workflow · no project measurements shown" })
						]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "section dmrv-baseline-section",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "shell dmrv-baseline-layout",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "dmrv-eyebrow dmrv-eyebrow-green",
							children: "Comparison, not assumption"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Understanding the Difference" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Monitoring systems can compare relevant project conditions and activity data against an appropriate baseline to support emissions estimation." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "dmrv-segmented",
							role: "group",
							"aria-label": "Baseline visualization mode",
							children: [
								"Comparison",
								"Baseline",
								"Project scenario"
							].map((mode) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: baselineMode === mode ? "is-active" : "",
								onClick: () => setBaselineMode(mode),
								"aria-pressed": baselineMode === mode,
								children: mode
							}, mode))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "dmrv-illustrative-caption",
							children: "Illustrative comparison · no numeric scale or real project reductions."
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: `dmrv-baseline-visual mode-${baselineMode.toLowerCase().replaceAll(" ", "-")}`,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "dmrv-baseline-axis",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Conceptual emissions profile" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Illustrative values not shown" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "dmrv-baseline-chart",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "dmrv-axis-y",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Relative activity" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "dmrv-chart-lines",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "baseline-line-label",
											children: "Baseline concept"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "scenario-line-label",
											children: "Project scenario concept"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
											viewBox: "0 0 620 260",
											role: "img",
											"aria-label": "Conceptual baseline and project scenario comparison without measured values",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
												className: "baseline-path",
												d: "M0 35 C90 53 95 44 180 77 S285 70 360 104 S475 87 620 131"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
												className: "scenario-path",
												d: "M0 67 C80 78 117 88 180 116 S282 124 360 153 S482 160 620 195"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "dmrv-axis-x",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Monitoring start" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Monitoring sequence · illustrative" })]
										})
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "dmrv-baseline-foot",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}), " Appropriate methodology"] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}), " Project-specific assumptions"] })]
							})
						]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "section dmrv-quality-section",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "shell dmrv-quality-layout",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "dmrv-quality-copy",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "dmrv-eyebrow",
								children: "Credibility starts with the data"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Good Climate Data Starts With Good Data Quality" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Data quality and management are essential parts of credible monitoring, reporting, and review processes." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "dmrv-quality-indicators",
								children: [
									"Completeness",
									"Consistency",
									"Traceability",
									"Timeliness",
									"Documentation"
								].map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["0", index + 1] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: item }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {})
								] }, item))
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "dmrv-quality-workflow",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "dmrv-panel-overline",
								children: "QUALITY ASSURANCE & CONTROL WORKFLOW"
							}),
							qualitySteps.map((step, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: String(index + 1).padStart(2, "0") }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: step }),
								index < qualitySteps.length - 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDown, {})
							] }, step)),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Illustrative process · no certification implied" })
						]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "section dmrv-trace-section",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "shell",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "dmrv-section-heading",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "dmrv-eyebrow dmrv-eyebrow-green",
							children: "A record with context"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Follow the Data Journey" })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Traceability connects the origin of information with checks, calculations, and reporting." })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "dmrv-trace-card",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "dmrv-trace-header",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "ILLUSTRATIVE RECORD · MRV-00124" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}), " CONCEPT RECORD"] })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "dmrv-trace-main",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "dmrv-trace-details",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "dmrv-trace-fields",
										children: [
											["Source", "Illustrative field activity"],
											["Timestamp", "Example record · no live timestamp"],
											["Parameter", "Project activity data"],
											["Unit", "Not specified"],
											["Quality status", "Example review state"],
											["Calculation status", "Illustrative workflow"],
											["Report status", "Not submitted"]
										].map(([label, value]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: label }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: value })] }, label))
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "dmrv-trace-timeline",
									children: [
										"Field",
										"Database",
										"Calculation",
										"Quality check",
										"Report",
										"Review"
									].map((step, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										className: activeTrace === index ? "is-active" : "",
										onClick: () => setActiveTrace(index),
										"aria-pressed": activeTrace === index,
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: String(index + 1).padStart(2, "0") }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: step }),
											index < 5 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})
										]
									}, step))
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "dmrv-trace-note",
								"aria-live": "polite",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FingerprintPattern, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
									"Selected stage:",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: [
										"Field source",
										"Data storage",
										"Calculation workflow",
										"Quality review",
										"Structured reporting",
										"Independent review process"
									][activeTrace] }),
									" ",
									"· Illustrative record only"
								] })]
							})
						]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "section dmrv-carbon-section",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "shell dmrv-dual-flow",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "dmrv-eyebrow dmrv-eyebrow-green",
							children: "Carbon-project workflows"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Digital MRV and Carbon Projects" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Digital MRV can support the organization of monitoring data, GHG calculations, documentation, reporting, and review processes in carbon-project workflows." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "dmrv-vertical-flow",
							children: [
								"Project design",
								"Baseline",
								"Monitoring plan",
								"Data collection",
								"GHG calculation",
								"Monitoring report",
								"Review / verification",
								"Carbon-market process"
							].map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["0", index + 1] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: item }),
								index < 7 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDown, {})
							] }, item))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Independent validation or verification may involve appropriate external bodies, depending on the applicable standard and project structure. No credits or revenue are promised." })
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "dmrv-ndc-panel",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "dmrv-eyebrow",
								children: "Climate planning & reporting"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "From Project Data to Climate Reporting" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Digital climate-data systems can help organize information used for greenhouse-gas inventories, NDC tracking, climate reporting, and decision making." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "dmrv-ndc-flow",
								children: [
									"Project data",
									"GHG information",
									"Sector indicators",
									"NDC indicators",
									"Climate reporting"
								].map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: String(index + 1).padStart(2, "0") }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: item }),
									index < 4 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})
								] }, item))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "dmrv-ndc-note",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, {}), " A potential data-support role, not a claim of operating a national reporting platform."]
							})
						]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "section dmrv-sector-section",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "shell",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "dmrv-section-heading",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "dmrv-eyebrow dmrv-eyebrow-green",
							children: "Applications depend on project scope"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "What Could a Project Monitor?" })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Choose a sector to see examples of relevant information that could be monitored. These are potential applications, not deployed project datasets." })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "dmrv-sector-layout",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "dmrv-sector-tabs",
							role: "group",
							"aria-label": "Select a potential monitoring sector",
							children: dataDomains.map((sector, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								className: activeSector === sector ? "is-active" : "",
								onClick: () => setActiveSector(sector),
								"aria-pressed": activeSector === sector,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["0", index + 1] }),
									sector,
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})
								]
							}, sector))
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "dmrv-sector-detail",
							"aria-live": "polite",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "ILLUSTRATIVE DATA AREAS" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: activeSector }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: sectorExamples[activeSector].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {}), item] }, item)) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Examples vary with project design, data availability, and suitable methods." })
							]
						})]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "section dmrv-furi-section",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "shell dmrv-furi-layout",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "dmrv-eyebrow",
							children: "Illustrative application · Furi, Sheger City, Ethiopia"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Connecting Digital MRV to a Circular Agriculture Concept" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "A Digital MRV system could conceptually organize relevant monitoring information across a livestock, biogas, energy, digestate, and forage system." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "dmrv-furi-disclaimer",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, {}), " Illustrative Digital MRV application — not live project data."]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/featured-project",
							className: "dmrv-text-link",
							children: ["Explore the featured project ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {})]
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "dmrv-furi-visual",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "dmrv-furi-label",
								children: "FURI / CONCEPTUAL DATA PATH"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "dmrv-furi-stages",
								children: furiStages.map((stage, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									className: activeFuri === index ? "is-active" : "",
									onClick: () => setActiveFuri(index),
									onFocus: () => setActiveFuri(index),
									"aria-pressed": activeFuri === index,
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: String(index + 1).padStart(2, "0") }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: stage }),
										index < furiStages.length - 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDown, {})
									]
								}, stage))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "dmrv-furi-monitor",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Potential monitoring areas" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: [
									"Livestock activity",
									"Manure management",
									"Biodigester activity",
									"Biogas production",
									"Energy use",
									"Digestate / resource recovery",
									"Organic fertilizer",
									"Forage & feed",
									"Relevant GHG parameters"
								][activeFuri] })]
							})
						]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "section dmrv-architecture-section",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "shell",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "dmrv-section-heading",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "dmrv-eyebrow dmrv-eyebrow-green",
							children: "Conceptual architecture"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "One System. Connected Layers." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "A project-specific design can connect field activity, data management, analytics, and reporting in a structured architecture." })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "dmrv-architecture-layers",
						children: architectureLayers.map(([number, title, body], index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: number }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: title }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: body })] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "dmrv-layer-tags",
								children: body.split(" · ").map((tag) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: tag }, tag))
							}),
							index < architectureLayers.length - 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDown, {})
						] }, number))
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "section dmrv-ai-section",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "shell dmrv-ai-layout",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "dmrv-eyebrow",
							children: "Analysis with appropriate oversight"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Where AI Meets Climate Data" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "AI and digital tools can assist analysis and data-quality workflows. Methodologies, human oversight, and appropriate review remain essential; AI does not independently verify carbon credits." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "dmrv-ai-tags",
							children: [
								"Emissions estimation",
								"Anomaly detection",
								"Technology performance",
								"Agricultural decision support",
								"Carbon project monitoring",
								"Data quality",
								"Climate investment analysis"
							].map((tag) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tag }, tag))
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "dmrv-ai-visual",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "dmrv-ai-orbit dmrv-orbit-one" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "dmrv-ai-orbit dmrv-orbit-two" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "dmrv-ai-core",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartColumn, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "CLIMATE ANALYTICS" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "dmrv-ai-node dmrv-ai-node-a",
								children: "Data"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "dmrv-ai-node dmrv-ai-node-b",
								children: "Patterns"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "dmrv-ai-node dmrv-ai-node-c",
								children: "Review"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "dmrv-ai-node dmrv-ai-node-d",
								children: "Insight"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Conceptual analytics flow · not a deployed product claim" })
						]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "section dmrv-finance-section",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "shell dmrv-finance-layout",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "dmrv-eyebrow dmrv-eyebrow-green",
							children: "Data for decision support"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Better Data. Better Climate Decisions." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Structured climate data can support project assessment, monitoring, reporting, and climate-finance decision making. It does not guarantee investment or funding." })
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "dmrv-finance-flow",
						children: [
							"Data",
							"Evidence",
							"Project performance",
							"Risk understanding",
							"Investment decision"
						].map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["0", index + 1] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: item }),
							index < 4 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})
						] }, item))
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "section dmrv-africa-section",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "shell dmrv-africa-layout",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "dmrv-africa-visual",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
							viewBox: "0 0 260 300",
							role: "img",
							"aria-label": "Illustrative outline of Africa without project pins or country coverage",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M82 11 111 18 128 12 146 25 169 28 182 47 205 57 215 76 234 88 226 110 239 126 222 145 217 168 199 183 194 207 177 221 167 245 155 276 140 291 127 268 122 242 106 223 100 201 83 189 73 168 57 153 46 134 31 123 39 104 28 87 45 72 46 53 62 43 67 27Z" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
								className: "dmrv-africa-contour",
								d: "M82 11 111 18 128 12 146 25 169 28 182 47 205 57 215 76 234 88 226 110 239 126 222 145 217 168 199 183 194 207 177 221 167 245 155 276 140 291 127 268 122 242 106 223 100 201 83 189 73 168 57 153 46 134 31 123 39 104 28 87 45 72 46 53 62 43 67 27Z"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "No project pins or coverage data shown" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "dmrv-eyebrow dmrv-eyebrow-green",
							children: "Field realities first"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Digital MRV Built Around African Realities" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Climate data systems work best when they are designed around the realities of the places where data is generated." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "dmrv-africa-equation",
							children: [
								"Local knowledge",
								"Field implementation",
								"Digital technology",
								"Science",
								"Engineering",
								"Finance"
							].map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [item, index < 5 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "+" })] }, item))
						})
					] })]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "section dmrv-trust-section",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "shell",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "dmrv-section-heading",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "dmrv-eyebrow dmrv-eyebrow-green",
								children: "Trust & integrity"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Climate Data Must Be Trusted" })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Robust MRV depends on an appropriate method, reliable data, careful checks, traceable calculations, and suitable review." })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "dmrv-trust-stack",
							children: trustStack.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["0", index + 1] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: item }),
								index < trustStack.length - 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDown, {})
							] }, item))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "dmrv-capabilities-line",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Science" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Engineering" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Digital technology" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Climate finance" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Agriculture" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Local knowledge" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Partnerships" })
							]
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "section dmrv-demo-section",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "shell dmrv-demo-layout",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "dmrv-eyebrow",
							children: "Interactive concept demonstration"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Watch a Project Record Move Through the System" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "A visual explanation of how information could flow from project activity to a climate decision. This demonstration is not connected to a backend or live project data." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							className: "dmrv-button dmrv-button-light",
							onClick: () => setDemoStage(demoStage < 0 ? 0 : (demoStage + 1) % demoSteps.length),
							children: [
								demoStage < 0 ? "Start a project" : "Advance the concept",
								" ",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "dmrv-demo-disclaimer",
							children: "Interactive concept demonstration · not a live system"
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "dmrv-demo-track",
						children: demoSteps.map((step, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: demoStage >= index ? "is-active" : "",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: String(index + 1).padStart(2, "0") }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: step }),
								index < demoSteps.length - 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})
							]
						}, step))
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "dmrv-contact-section",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "shell dmrv-contact-inner",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "dmrv-eyebrow",
							children: "Build with a practical partner"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Build a Digital MRV System for Your Climate Project" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Let’s connect your field activities, climate data, GHG accounting, monitoring, analytics, and reporting into a practical digital system." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "dmrv-contact-actions",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								className: "dmrv-button dmrv-button-light",
								to: "/contact",
								children: ["Discuss your project ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								className: "dmrv-button dmrv-button-outline",
								href: "mailto:info@africaclimateactions.com",
								children: ["Contact Africa Climate Actions ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							className: "dmrv-email",
							href: "mailto:info@africaclimateactions.com",
							children: "info@africaclimateactions.com"
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "dmrv-final-cta",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "shell",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "dmrv-eyebrow",
							children: "Africa Climate Actions PLC"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Turn Climate Data Into Climate Action." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Measure better. Understand better. Decide better." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							className: "dmrv-button dmrv-button-light",
							to: "/contact",
							children: ["Start a conversation ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {})]
						})
					]
				})
			})
		]
	});
}
var Route$9 = createFileRoute("/digital-mrv")({
	head: () => ({ meta: [
		{ title: "Digital MRV & Climate Data | Africa Climate Actions PLC" },
		{
			name: "description",
			content: "Digital MRV and climate data solutions connecting field activities, GHG accounting, monitoring, analytics, reporting, and climate decision-making across Africa."
		},
		{
			property: "og:title",
			content: "Digital MRV & Climate Data | Africa Climate Actions PLC"
		},
		{
			property: "og:description",
			content: "Connecting field activities, digital data, GHG accounting, monitoring, analytics, and reporting for practical climate action."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: DigitalMrvPage
});
var Route$8 = createFileRoute("/featured-project")({
	head: () => pageHead("featured-project"),
	component: () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContentPage, { pageKey: "featured-project" })
});
var Route$7 = createFileRoute("/impact")({
	head: () => ({ meta: [{ title: "Impact Priorities | Africa Climate Actions PLC" }, {
		name: "description",
		content: "Explore Africa Climate Actions PLC’s intended climate, economic, agricultural, data, and development impact priorities."
	}] }),
	component: ImpactPrioritiesPage
});
var Route$6 = createFileRoute("/partners")({
	head: () => ({ meta: [{ title: "Partners & Engagement | Africa Climate Actions PLC" }, {
		name: "description",
		content: "Explore collaboration areas connecting institutions, research, finance, technology, development, and local knowledge."
	}] }),
	component: PartnersEngagementPage
});
var Route$5 = createFileRoute("/privacy")({
	head: () => pageHead("privacy"),
	component: () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContentPage, { pageKey: "privacy" })
});
var Route$4 = createFileRoute("/projects")({ component: () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}) });
var solutions = [
	{
		id: "advisory",
		title: "Climate advisory & project development",
		short: "Move a climate idea toward a practical, investment-ready project.",
		heading: "From climate ideas to investment-ready projects",
		body: "We support organizations from the first project idea through feasibility, design, investment planning, finance preparation, and implementation planning.",
		capabilities: [
			"Climate strategy",
			"Feasibility assessment",
			"Technical studies",
			"Project design",
			"Emissions assessment",
			"Business modelling",
			"Investment planning",
			"Climate finance preparation"
		],
		flow: [
			"Idea",
			"Feasibility",
			"Project design",
			"Investment planning",
			"Finance preparation",
			"Implementation"
		],
		icon: Microscope
	},
	{
		id: "energy",
		title: "Renewable energy & biogas",
		short: "Connect agricultural resources with renewable energy systems.",
		heading: "Turning resources into clean energy",
		body: "Biogas systems can convert livestock manure and other organic waste into renewable energy while producing nutrient-rich digestate. Our work spans assessment, design, technology selection, implementation, and operations planning.",
		capabilities: [
			"Site assessment",
			"System design",
			"Technology selection",
			"Procurement support",
			"Installation & commissioning",
			"Operations planning",
			"Performance monitoring",
			"Technical capacity building"
		],
		flow: [
			"Agricultural waste",
			"Biodigester",
			"Biogas",
			"Energy",
			"Digestate",
			"Agricultural production"
		],
		icon: Zap
	},
	{
		id: "circular",
		title: "Circular agriculture & resource recovery",
		short: "Design productive loops for agricultural resources and by-products.",
		heading: "Waste is not the end of the system. It can be the beginning.",
		body: "We connect livestock, manure management, renewable energy, fertilizer, forage, crop production, and waste recovery into circular production systems.",
		capabilities: [
			"Resource recovery",
			"Energy generation",
			"Nutrient recycling",
			"Organic fertilizer",
			"Forage production",
			"Waste recovery"
		],
		flow: [
			"Livestock",
			"Manure",
			"Biogas",
			"Energy",
			"Digestate",
			"Fertilizer",
			"Forage",
			"Agriculture"
		],
		icon: Workflow
	},
	{
		id: "agriculture",
		title: "Climate-smart agriculture",
		short: "Bring resilience, resource efficiency, and production into view together.",
		heading: "Productivity and resilience can grow together",
		body: "Climate-resilient agriculture connects practical production choices with better use of soil, water, nutrients, energy, and organic resources.",
		capabilities: [
			"Manure management",
			"Nutrient recycling",
			"Forage production",
			"Soil management",
			"Water efficiency",
			"Low-emission livestock"
		],
		flow: [
			"Climate risk",
			"Better practices",
			"Resource efficiency",
			"Productivity",
			"Resilience",
			"Economic value"
		],
		icon: Sprout
	},
	{
		id: "finance",
		title: "Carbon markets & climate finance",
		short: "Build credible evidence and assess suitable finance pathways.",
		heading: "Turning climate performance into finance",
		body: "Our support can include project screening, greenhouse gas baselines, emissions calculations, monitoring design, carbon project documentation, financial modelling, and market readiness.",
		capabilities: [
			"Project screening",
			"Baseline development",
			"GHG calculations",
			"Monitoring design",
			"Carbon project documentation",
			"Financial modelling",
			"Investor engagement",
			"Finance preparation",
			"Carbon revenue assessment",
			"Market readiness"
		],
		flow: [
			"Climate project",
			"Baseline",
			"GHG calculations",
			"Monitoring",
			"Finance readiness",
			"Investment"
		],
		icon: CircleDollarSign
	},
	{
		id: "mrv",
		title: "Digital MRV & climate data",
		short: "Connect field activity with clear monitoring and reporting.",
		heading: "Climate data you can measure, use and trust",
		body: "Reliable climate action depends on reliable data. We develop digital approaches for field data collection, emissions calculations, monitoring, NDC tracking, reporting, and verification-ready evidence.",
		capabilities: [
			"Field data collection",
			"Data quality checks",
			"Emissions calculations",
			"Technology monitoring",
			"Analytics",
			"Verification-ready reporting"
		],
		flow: [
			"Field data",
			"Validation",
			"GHG calculations",
			"Monitoring",
			"Analytics",
			"Reporting"
		],
		icon: Database
	},
	{
		id: "inventories",
		title: "GHG inventories & NDC support",
		short: "Connect locally relevant project data with climate planning.",
		heading: "Connecting project data with climate planning",
		body: "We support greenhouse gas data systems, emissions calculations, inventory improvement, climate reporting, and NDC implementation support. We emphasize country ownership, transparent calculations, locally relevant data, and practical systems institutions can maintain over time.",
		capabilities: [
			"GHG data systems",
			"Emissions calculations",
			"Inventory improvement",
			"Climate reporting",
			"NDC tracking",
			"Institutional data systems"
		],
		flow: [
			"Field & project data",
			"GHG data system",
			"Inventory",
			"NDC tracking",
			"Climate reporting",
			"Better decisions"
		],
		icon: Network
	},
	{
		id: "analytics",
		title: "AI & climate analytics",
		short: "Explore how data analysis can inform climate decisions.",
		heading: "Data into better climate decisions",
		body: "We explore artificial intelligence and climate analytics for emissions estimation, anomaly detection, technology performance monitoring, agricultural decision support, data quality assessment, and climate investment analysis.",
		capabilities: [
			"Emissions estimation",
			"Anomaly detection",
			"Performance monitoring",
			"Agricultural decision support",
			"Data quality assessment",
			"Investment analysis"
		],
		flow: [
			"Data",
			"AI & analytics",
			"Insight",
			"Decision",
			"Climate action"
		],
		icon: ChartColumn
	}
];
var journey = [
	[
		"01",
		"Understand",
		"Identify the climate and development challenge."
	],
	[
		"02",
		"Design",
		"Develop a practical technical solution."
	],
	[
		"03",
		"Assess",
		"Evaluate feasibility, emissions, and economics."
	],
	[
		"04",
		"Finance",
		"Explore suitable finance and investment pathways."
	],
	[
		"05",
		"Implement",
		"Move from planning toward real-world implementation."
	],
	[
		"06",
		"Measure",
		"Monitor performance, emissions, and results."
	],
	[
		"07",
		"Scale",
		"Develop pathways for replication and growth."
	]
];
var buildOptions = [
	["Develop a climate project", "From concept toward implementation."],
	["Build a renewable energy solution", "Renewable energy and biogas pathways."],
	["Develop a circular agriculture model", "Connect agriculture, energy, and resource recovery."],
	["Build a digital MRV system", "Turn climate activity into reliable data."],
	["Explore climate finance", "Assess investment and carbon-market opportunities."],
	["Develop a climate business", "Build technically sound and financially practical models."]
];
var benefitAreas = [
	"Cleaner energy",
	"Reduced emissions",
	"Productive agriculture",
	"Resource efficiency",
	"Stronger climate data",
	"Better investment decisions",
	"Green businesses",
	"Climate finance",
	"Institutional capacity",
	"Resilient communities"
];
function Flow({ items, circular = false }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
		className: `solutions-flow${circular ? " is-circular" : ""}`,
		children: [items.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item }), index < items.length - 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { "aria-hidden": "true" })] }, item)), circular && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
			className: "solutions-flow-return",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Repeat2, { "aria-hidden": "true" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Back to livestock" })]
		})]
	});
}
function StoryVisual({ id, flow }) {
	if (id === "energy") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "solutions-visual energy-visual",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: media.solar,
				alt: mediaAlt.solar,
				loading: "lazy"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "visual-caption",
				children: "Renewable energy systems · illustrative photography"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flow, { items: flow })
		]
	});
	if (id === "mrv") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "solutions-visual mrv-visual",
		"aria-label": "Illustrative digital MRV workflow",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mrv-window-bar",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "CLIMATE DATA WORKSPACE" })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mrv-window-title",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "MONITORING OVERVIEW" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Project evidence" })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "mrv-status",
					children: "Illustrative"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mrv-metrics",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "FIELD DATA" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Database, {}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Collection & activity records" })
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "DATA QUALITY" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Network, {}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Validation checks" })
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "GHG ACCOUNTING" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartColumn, {}) }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Calculations & monitoring" })
					] })
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mrv-chart",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Monitoring workflow" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Illustrative concept · " })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
					viewBox: "0 0 600 105",
					role: "img",
					"aria-label": "Illustrative monitoring line, without live or quantitative data",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M0 82 C70 74 88 44 152 56 S240 81 300 46 S404 55 455 28 S535 38 600 12" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
						className: "chart-baseline",
						d: "M0 98 H600"
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mrv-footer",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}), " Verification-ready evidence"] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
					"Field data ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {}),
					" Reporting"
				] })]
			})
		]
	});
	if (id === "circular") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "solutions-visual circle-visual",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "circle-core",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Leaf, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [
					"Resource",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
					"recovery"
				] })]
			}),
			flow.slice(0, 6).map((step, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: `circle-node circle-node-${index + 1}`,
				children: step
			}, step)),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "circle-orbit",
				"aria-hidden": "true"
			})
		]
	});
	if (id === "agriculture") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "solutions-visual agriculture-visual",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: media.farm,
				alt: mediaAlt.farm,
				loading: "lazy"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "agri-overlay",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sprout, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
					"Production systems",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "built around resilience" })
				] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flow, { items: flow })
		]
	});
	if (id === "finance") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "solutions-visual finance-visual",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "finance-label",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "PROJECT READINESS" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleDollarSign, {})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flow, { items: flow }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Carbon revenue may be one component of a stronger overall business model. It is not guaranteed for every project." })
		]
	});
	if (id === "inventories" || id === "analytics") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "solutions-visual data-visual",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "data-visual-mark",
				children: id === "inventories" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Network, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartColumn, {})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: id === "inventories" ? "From locally relevant data to climate planning" : "A considered path from information to action" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flow, { items: flow })
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "solutions-visual advisory-visual",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "advisory-heading",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "PROJECT DEVELOPMENT" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Workflow, {})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flow, { items: flow }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "advisory-foot",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Technical studies" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Business modelling" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Finance preparation" })
				]
			})
		]
	});
}
function SolutionsPage() {
	const [activeSolution, setActiveSolution] = (0, import_react.useState)(0);
	const active = solutions[activeSolution];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "solutions-page",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "solutions-hero",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						className: "solutions-hero-image",
						src: media.landscape,
						alt: mediaAlt.landscape,
						fetchPriority: "high"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "solutions-hero-shade" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "shell solutions-hero-content",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "solutions-eyebrow",
								children: "Our solutions"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", { children: [
								"Practical Climate Solutions.",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "Built for Africa." })
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "We connect technology, finance, agriculture, energy, data, and local partnerships to develop practical climate solutions that create environmental, economic, and social value." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "solutions-hero-actions",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									className: "solutions-button solutions-button-light",
									href: "#solutions-ecosystem",
									children: ["Explore our solutions ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDown, {})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									className: "solutions-button solutions-button-outline",
									to: "/contact",
									children: ["Build a project with us ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "solutions-hero-note",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "TECHNOLOGY" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "AGRICULTURE" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "ENERGY" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "FINANCE" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "DATA" })
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "solutions-hero-index",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "01 / 08" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "One connected ecosystem" })]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "section solutions-ecosystem",
				id: "solutions-ecosystem",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "shell",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "solutions-section-head",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "eyebrow",
								children: "One connected ecosystem"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "An Ecosystem of Connected Climate Solutions" })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Climate challenges rarely exist in isolation. Our approach connects technology, agriculture, energy, finance, data, engineering, and local knowledge into practical solutions." })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "ecosystem-layout",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "ecosystem-map",
								"aria-label": "Interactive map of connected climate solution areas",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
										className: "ecosystem-lines",
										viewBox: "0 0 100 100",
										"aria-hidden": "true",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
											cx: "50",
											cy: "50",
											r: "34"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M50 50L16 16M50 50L50 8M50 50L84 16M50 50L92 50M50 50L84 84M50 50L50 92M50 50L16 84M50 50L8 50" })]
									}),
									solutions.map(({ id, title, icon: Icon }, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										className: `ecosystem-node ecosystem-node-${index + 1}${activeSolution === index ? " is-active" : ""}`,
										onMouseEnter: () => setActiveSolution(index),
										onFocus: () => setActiveSolution(index),
										onClick: () => {
											setActiveSolution(index);
											document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
										},
										"aria-pressed": activeSolution === index,
										"aria-label": `${title}. Select and open this solution`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { "aria-hidden": "true" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: title })]
									}, id)),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "ecosystem-center",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "AFRICA CLIMATE ACTIONS" }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [
												"Practical climate",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
												"solutions"
											] }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { children: "Connected by design" })
										]
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "ecosystem-detail",
								"aria-live": "polite",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "ecosystem-detail-index",
										children: [
											"CAPABILITY ",
											String(activeSolution + 1).padStart(2, "0"),
											" / 08"
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: active.title }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: active.short }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										href: `#${active.id}`,
										children: ["Explore this capability ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
									})
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "ecosystem-mobile-list",
							"aria-label": "Solution areas",
							children: solutions.map(({ id, title, short, icon: Icon }, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									setActiveSolution(index);
									document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
								},
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { "aria-hidden": "true" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: title }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: short })] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { "aria-hidden": "true" })
								]
							}, id))
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "section solutions-stories",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "shell",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "solutions-section-head stories-intro",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "eyebrow",
							children: "Connected capabilities"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "From project idea to practical climate action." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Each capability can stand on its own. Together, they help shape technically grounded, measurable, and finance-aware climate work." })]
					}), solutions.map((solution, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: `solution-story${index % 2 ? " story-reverse" : ""}`,
						id: solution.id,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "solution-story-visual",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StoryVisual, {
								id: solution.id,
								flow: solution.flow
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "solution-story-copy",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "solution-story-index",
									children: [
										"SOLUTION ",
										String(index + 1).padStart(2, "0"),
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: " / 08" })
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "eyebrow",
									children: solution.title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: solution.heading }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: solution.body }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { children: solution.capabilities.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { "aria-hidden": "true" }), item] }, item)) }),
								solution.id === "finance" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "finance-caveat",
									children: "Carbon finance opportunities depend on project conditions and assessment. Carbon revenue is not assured."
								}),
								solution.id === "mrv" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "illustrative-note",
									children: "Illustrative concept "
								}),
								solution.id === "advisory" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									className: "story-link",
									to: "/contact",
									children: ["Discuss a project ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {})]
								})
							]
						})]
					}, solution.id))]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "section solutions-journey-section",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "shell",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "solutions-section-head",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "eyebrow",
							children: "A practical path"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "From Climate Challenge to Working Solution" })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "End-to-end project thinking keeps technical design, feasibility, finance, implementation, and measurement connected." })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
						className: "solutions-journey",
						children: journey.map(([number, title, description]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: number }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: title }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: description })
						] }, number))
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "solutions-featured",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: media.farm,
						alt: mediaAlt.farm,
						loading: "lazy"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "featured-image-note",
						children: "Illustrative stock photography · "
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "featured-shade" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "shell featured-inner",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "featured-copy",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "solutions-eyebrow",
									children: "Featured solution"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Integrated Biogas, Forage and Dairy Circular Economy Project" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "featured-location",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, {}), " Furi, Sheger City, Ethiopia"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "An integrated circular agriculture concept connecting livestock production, renewable energy, organic fertilizer, forage production, and clean transport energy." }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "featured-benefits",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Potential benefit areas" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { children: [
										"Reduced methane emissions",
										"Renewable energy",
										"Improved manure management",
										"Nutrient recycling & organic fertilizer",
										"Forage and feed production",
										"Reduced waste and fossil energy dependence",
										"Business and potential carbon finance opportunities"
									].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: item }, item)) })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									className: "solutions-button solutions-button-light",
									to: "/featured-project",
									children: ["Explore the project ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {})]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "featured-system",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "featured-system-label",
								children: "A connected resource cycle"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flow, {
								items: [
									"Livestock",
									"Manure",
									"Biodigester",
									"Biogas",
									"Energy",
									"Digestate",
									"Organic fertilizer",
									"Forage & feed"
								],
								circular: true
							})]
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "section solutions-connected",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "shell connected-inner",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "eyebrow",
							children: "The difference is in the connections"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Climate Solutions Work Better When They Work Together." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Agriculture, energy, resource recovery, data, finance, carbon, and technology are linked parts of practical climate solutions, not isolated problems." })
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "connected-network",
						"aria-label": "Interconnected solution areas around practical climate solutions",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "connected-center",
								children: [
									"Practical climate",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "solutions" })
								]
							}),
							[
								"Agriculture",
								"Energy",
								"Resource recovery",
								"Data",
								"Finance",
								"Carbon",
								"Technology"
							].map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: `connected-item connected-item-${index + 1}`,
								children: item
							}, item)),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
								viewBox: "0 0 100 100",
								"aria-hidden": "true",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
									cx: "50",
									cy: "50",
									r: "29"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M50 50L50 4M50 50L86 15M50 50L97 48M50 50L83 85M50 50L49 98M50 50L15 84M50 50L3 48" })]
							})
						]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "section solutions-africa",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "shell africa-inner",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "africa-map",
						"aria-label": "Illustrative outline map of Africa, with no project or coverage data",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
							viewBox: "0 0 260 300",
							role: "img",
							"aria-label": "Illustrative outline of the African continent",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M82 11 111 18 128 12 146 25 169 28 182 47 205 57 215 76 234 88 226 110 239 126 222 145 217 168 199 183 194 207 177 221 167 245 155 276 140 291 127 268 122 242 106 223 100 201 83 189 73 168 57 153 46 134 31 123 39 104 28 87 45 72 46 53 62 43 67 27Z" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
								className: "africa-contour",
								d: "M82 11 111 18 128 12 146 25 169 28 182 47 205 57 215 76 234 88 226 110 239 126 222 145 217 168 199 183 194 207 177 221 167 245 155 276 140 291 127 268 122 242 106 223 100 201 83 189 73 168 57 153 46 134 31 123 39 104 28 87 45 72 46 53 62 43 67 27Z"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Designed around Africa" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "africa-copy",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "eyebrow",
								children: "Local context. Practical ambition."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Designed Around Africa" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Africa requires climate solutions designed around its own production systems, institutions, markets, resources, and development priorities." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "We combine local implementation experience with international climate methods, digital technologies, engineering, science, and finance." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "africa-tags",
								children: [
									"People",
									"Partnerships",
									"Science",
									"Engineering",
									"Technology",
									"Finance",
									"Local knowledge"
								].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: item }, item))
							})
						]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "section solutions-benefits",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "shell",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "solutions-section-head",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "eyebrow",
							children: "A wider view of value"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "One Solution. Multiple Benefits." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "We consider the broader environmental, economic, and social value that connected climate solutions can support, without reducing impact to a single number." })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "benefit-network",
						children: benefitAreas.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: `benefit-item benefit-item-${index + 1}`,
							children: item
						}, item))
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "section solutions-build",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "shell",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "solutions-section-head",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "eyebrow",
							children: "Start with the challenge"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "What Climate Solution Are You Building?" })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Bring a project idea, a technical question, or a climate investment challenge. We can explore the right starting point together." })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "build-grid",
						children: buildOptions.map(([title, body], index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/contact",
							className: "build-option",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["0", index + 1] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: title }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: body }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { "aria-hidden": "true" })
							]
						}, title))
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "solutions-cta",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "shell solutions-cta-inner",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "solutions-eyebrow",
							children: "Africa Climate Actions PLC"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Have a Climate Challenge?" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Let’s turn it into a practical solution." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "solutions-cta-actions",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									className: "solutions-button solutions-button-light",
									to: "/contact",
									children: ["Partner with us ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									className: "solutions-button solutions-button-outline",
									to: "/contact",
									children: ["Develop a project ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									className: "solutions-button solutions-button-outline",
									to: "/carbon-markets",
									children: ["Explore climate finance ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {})]
								})
							]
						})
					]
				})
			})
		]
	});
}
var Route$3 = createFileRoute("/services")({
	head: () => ({ meta: [
		{ title: "Africa Climate Actions PLC | Climate Solutions Built for Africa" },
		{
			name: "description",
			content: "Africa Climate Actions PLC develops practical climate solutions across renewable energy, biogas, climate-smart agriculture, circular resource recovery, carbon markets, climate finance, digital MRV, and climate analytics."
		},
		{
			property: "og:title",
			content: "Africa Climate Actions PLC | Climate Solutions Built for Africa"
		},
		{
			property: "og:description",
			content: "Connected climate solutions across agriculture, energy, finance, data, and technology."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: SolutionsPage
});
var Route$2 = createFileRoute("/why-africa-climate-actions")({
	head: () => ({ meta: [{ title: "Why Africa Climate Actions | Africa Climate Actions PLC" }, {
		name: "description",
		content: "Learn how Africa Climate Actions connects science, engineering, finance, digital technologies, local knowledge, and partnerships."
	}] }),
	component: WhyAfricaPage
});
var ethiopia_cattle_default = "/assets/ethiopia-cattle-DNY0ELZ2.webp";
var biogas_clean_cooking_default = "/assets/biogas-clean-cooking-CHWZ80Qg.webp";
var soil_crops_default = "/assets/soil-crops-9T0ANxAV.webp";
var waste_biogas_facility_default = "/assets/waste-biogas-facility-BKmFL38x.webp";
var cng_clean_transport_default = "/assets/cng-clean-transport-DFcOpVJH.webp";
var organic_bio_fertilizer_default = "/assets/organic-bio-fertilizer-DqMp9b_S.webp";
var organic_waste_sorting_default = "/assets/organic-waste-sorting-CyLhtZF9.webp";
var agroforestry_canopy_default = "/assets/agroforestry-canopy-CjUeaN8H.webp";
var soil_carbon_regeneration_default = "/assets/soil-carbon-regeneration-CjlF79sr.webp";
var geospatial_drone_survey_default = "/assets/geospatial-drone-survey-BPUNvjFr.webp";
var east_africa_harvest_default = "/assets/east-africa-harvest-KF3FgGNu.webp";
var dairy_improved_feed_default = "/assets/dairy-improved-feed-M1q1i56P.webp";
var activeProjects = [
	{
		slug: "circular-biogas-digestate-crop-production",
		aliases: ["circular-biogas"],
		index: "01",
		title: "Circular Biogas, Digestate and Crop Production",
		location: "Kindo Koysha District, Wolaita Zone, South Ethiopia Regional State, Ethiopia",
		status: "Active · Implementation",
		summary: "Household livestock manure biogas systems that convert cattle manure into clean cooking energy and organic fertilizer, creating a circular production system linking livestock, manure, renewable energy, soil fertility, crops, forage, and household energy.",
		focusAreas: [
			"Clean cooking",
			"Biogas",
			"Organic fertilizer",
			"Forage",
			"Circular bioeconomy",
			"Climate mitigation"
		],
		heroImage: {
			src: ethiopia_cattle_default,
			alt: "Cattle herd in rural Ethiopia",
			caption: "Illustrative photograph: cattle husbandry in Ethiopia. Feedstock foundation for household biodigestion."
		},
		gallery: [
			{
				src: ethiopia_cattle_default,
				alt: "Smallholder cattle in Ethiopia",
				caption: "Livestock manure is collected daily to supply household anaerobic digesters."
			},
			{
				src: biogas_clean_cooking_default,
				alt: "Clean cooking flame from biogas",
				caption: "Biogas provides smokeless, renewable household cooking energy, replacing firewood."
			},
			{
				src: soil_crops_default,
				alt: "Young crops growing in nutrient-rich soil",
				caption: "Digestate is returned to farm soils as rich organic fertilizer for food crops and forage."
			}
		],
		coordinates: {
			lat: 6.932,
			lng: 37.534,
			label: "Kindo Koysha District, Wolaita Zone",
			precision: "Approximate district center (Kindo Koysha, Wolaita Zone)"
		},
		quickFacts: [
			{
				label: "Location",
				value: "Kindo Koysha District, Wolaita Zone, Ethiopia"
			},
			{
				label: "Scale",
				value: "Smallholder household systems"
			},
			{
				label: "Feedstock",
				value: "Cattle manure & livestock waste"
			},
			{
				label: "Energy Output",
				value: "Renewable biogas for household cooking"
			},
			{
				label: "Bio-Product",
				value: "Nutrient-rich organic digestate fertilizer"
			},
			{
				label: "Circular Loop",
				value: "Livestock → Manure → Biogas → Digestate → Forage & Crops"
			}
		],
		overview: "Africa Climate Actions PLC is implementing household livestock manure biogas systems that convert cattle manure into clean cooking energy and organic fertilizer. The biogas replaces firewood used for household cooking, while nutrient-rich digestate is returned to farms as organic fertilizer for food crops and livestock feed production. The project creates a circular production system linking livestock, manure, renewable energy, soil fertility, crops, forage, and household energy.",
		challenge: "Rural households in the Wolaita Zone face severe pressure on forest and biomass resources due to heavy reliance on firewood for daily cooking, causing persistent indoor smoke pollution and respiratory hazards. Concurrently, unmanaged cattle manure in homesteads loses valuable agricultural nutrients to open volatilization and generates fugitive greenhouse gas emissions rather than fueling local productivity.",
		solution: "Household biogas systems capture the energy value of cattle manure for clean cooking, and the resulting digestate is returned to farms as organic fertilizer, linking livestock, manure, renewable energy, soil fertility, crops, forage, and household energy in one circular system.",
		system: [
			{
				step: "Livestock Manure Collection",
				detail: "Cattle manure is gathered daily from household corrals and feeding areas."
			},
			{
				step: "Household Biodigestion",
				detail: "Manure is fed into sealed anaerobic digester units installed near the homestead."
			},
			{
				step: "Clean Biogas Recovery",
				detail: "Methane-rich biogas is piped directly to domestic low-pressure cooking stoves."
			},
			{
				step: "Firewood Displacement",
				detail: "Household cooking shifts from gathering forest firewood to smokeless renewable biogas."
			},
			{
				step: "Digestate Slurry Discharge",
				detail: "Effluent rich in bioavailable nitrogen, phosphorus, and potassium is collected."
			},
			{
				step: "Organic Fertilizer Application",
				detail: "Digestate is applied to household farm plots, enriching soil organic matter."
			},
			{
				step: "Crops & Forage Production",
				detail: "Enhanced crop yields and high-protein livestock forage close the circular bioeconomy loop."
			}
		],
		technology: "Household-scale anaerobic digestion systems designed for local livestock-keeping conditions, featuring durable fixed-dome and continuous-flow modular digesters with corrosion-resistant gas conveyance, low-pressure cookstoves, and designated slurry handling pits that facilitate easy digestate transfer onto crop and forage beds.",
		climateBenefits: [
			"Substantial reduction in firewood consumption, preserving local tree canopy and community forest cover.",
			"Direct mitigation of methane emissions through enclosed anaerobic capture of livestock manure.",
			"Improvement of soil organic matter and soil health, enhancing land-based carbon retention.",
			"Displacement of fossil-based and non-renewable biomass fuels in household cooking routines."
		],
		economicSocialBenefits: [
			"Elimination of indoor smoke and particulate matter, significantly reducing respiratory illnesses among women and children.",
			"Drastic reduction in hours spent gathering firewood, allowing more time for education, farm stewardship, and enterprise.",
			"Sustained supply of free organic fertilizer, boosting food crop yields and improving high-protein forage for livestock.",
			"Protection of household income by removing the need to purchase external cooking fuels and chemical fertilizers."
		],
		digitalMrv: "Project monitoring connects household activity records with standardized greenhouse gas accounting methods. Digester operational tracking, household fuel replacement logs, and compost/digestate application records provide transparent data to substantiate verified clean cooking energy adoption and emissions reductions.",
		partners: "The project is developed in close collaboration with relevant local institutions, agricultural extension offices, and farming communities in Kindo Koysha District and the Wolaita Zone. External partner formalization is currently in development."
	},
	{
		slug: "organic-waste-compressed-biogas-fertilizer",
		aliases: ["organic-waste-to-compressed-biogas"],
		index: "02",
		title: "Organic Waste to Compressed Biogas and Organic Fertilizer",
		location: "Sheger City, Ethiopia",
		status: "Active · Pilot",
		summary: "This pilot demonstrates how urban and agricultural organic waste can be converted into renewable transport fuel and marketable organic fertilizer, demonstrating a circular urban bioeconomy model connecting waste management, clean transport, livestock production, renewable energy, fertilizer production, and climate mitigation.",
		focusAreas: [
			"Organic waste",
			"Compressed biogas",
			"Clean transport",
			"Organic fertilizer",
			"Circular economy",
			"Resource recovery"
		],
		heroImage: {
			src: waste_biogas_facility_default,
			alt: "Anaerobic bio-energy and biogas upgrading facility",
			caption: "Illustrative bio-energy infrastructure: anaerobic digestion and gas upgrading system."
		},
		gallery: [
			{
				src: waste_biogas_facility_default,
				alt: "Industrial bio-energy facility",
				caption: "Anaerobic digestion plant engineered for municipal and agricultural organic feedstocks."
			},
			{
				src: organic_waste_sorting_default,
				alt: "Organic waste sorting and recovery",
				caption: "Organic fractions of municipal waste, cattle manure, and poultry manure are aggregated."
			},
			{
				src: cng_clean_transport_default,
				alt: "Clean transport vehicle powered by compressed biogas",
				caption: "Biogas is cleaned, upgraded to biomethane, and compressed for vehicle transport fuel."
			},
			{
				src: organic_bio_fertilizer_default,
				alt: "Organic bio-fertilizer application",
				caption: "Digestate is processed into marketable, high-nutrient organic fertilizer for agriculture."
			}
		],
		coordinates: {
			lat: 9.052,
			lng: 38.648,
			label: "Sheger City, Oromia",
			precision: "Approximate regional municipal area (Sheger City, Oromia)"
		},
		quickFacts: [
			{
				label: "Location",
				value: "Sheger City, Oromia, Ethiopia"
			},
			{
				label: "Project Phase",
				value: "Pilot demonstration & bioeconomy model"
			},
			{
				label: "Key Feedstocks",
				value: "Municipal organic waste, cattle manure, poultry manure"
			},
			{
				label: "Primary Energy Product",
				value: "Compressed Biogas (CBG) for vehicle fuel"
			},
			{
				label: "Co-Product",
				value: "Commercial-grade organic fertilizer"
			},
			{
				label: "Urban Impact",
				value: "Waste diversion, clean air, and fossil diesel displacement"
			}
		],
		overview: "This pilot demonstrates how urban and agricultural organic waste can be converted into renewable transport fuel and marketable organic fertilizer. Organic fractions of municipal solid waste, cattle manure, and poultry manure from integrated dairy and poultry production systems will be used as feedstocks. Anaerobic digestion produces biogas that can be cleaned and upgraded to compressed biogas for vehicle fuel. Digestate will be processed into organic fertilizer for agricultural use. The pilot demonstrates a circular urban bioeconomy model connecting waste management, clean transport, livestock production, renewable energy, fertilizer production, and climate mitigation.",
		challenge: "Rapidly urbanizing metropolitan areas such as Sheger City generate heavy quantities of municipal organic waste alongside livestock manure from peri-urban poultry and dairy farms. Without integrated recovery systems, these wastes are dumped in open landfills or unmanaged piles, generating hazardous methane emissions, contaminating local soil and water tables, and wasting organic nutrients while urban transit remains tied to imported fossil diesel.",
		solution: "Anaerobic digestion produces biogas that can be cleaned and upgraded to compressed biogas for vehicle fuel. Digestate will be processed into organic fertilizer for agricultural use — a circular urban bioeconomy model connecting waste management, clean transport, livestock production, renewable energy, fertilizer production, and climate mitigation.",
		system: [
			{
				step: "Feedstock Aggregation",
				detail: "Municipal organic solid waste fractions, dairy cattle manure, and poultry litter are collected."
			},
			{
				step: "Anaerobic Digestion",
				detail: "High-rate anaerobic digesters break down organic matter in controlled, sealed vessels."
			},
			{
				step: "Biogas Generation",
				detail: "Raw biogas containing methane and carbon dioxide is continuously produced."
			},
			{
				step: "Cleaning & Upgrading",
				detail: "H2S, moisture, and CO2 are removed to produce high-purity biomethane (>95% CH4)."
			},
			{
				step: "Gas Compression (CBG)",
				detail: "Biomethane is compressed to automotive cylinder pressures for vehicle fueling."
			},
			{
				step: "Digestate Processing",
				detail: "Solid and liquid digestate fractions are separated, stabilized, and conditioned."
			},
			{
				step: "Marketable Organic Fertilizer",
				detail: "Commercial organic fertilizer is bagged and supplied to peri-urban agricultural growers."
			}
		],
		technology: "Medium-to-large-scale anaerobic digestion with dedicated pre-treatment, advanced scrubbing and pressure swing adsorption (PSA) or membrane gas upgrading to vehicle-grade compressed biomethane (CBG), combined with mechanical dewatering and organic fertilizer granulation equipment.",
		climateBenefits: [
			"Elimination of fugitive methane emissions from open municipal waste dumps and manure stockpiles.",
			"Direct substitution of diesel and gasoline in urban commercial and public transport with renewable CBG.",
			"Decarbonization of regional agriculture by replacing synthetic fertilizers with biological organic nutrients.",
			"Significant reduction in urban landfill footprints and methane leakage."
		],
		economicSocialBenefits: [
			"Creation of new green jobs in waste logistics, bio-refinery plant operations, and fuel distribution.",
			"Lower fuel costs for municipal and commercial fleet operators transitioning to compressed biogas.",
			"Readily available, affordable organic fertilizer for surrounding crop and horticultural farmers.",
			"Improved public health and sanitary conditions by diverting decomposing municipal solid waste."
		],
		digitalMrv: "The pilot connects feedstock intake weigh scales, digester telemetry, gas production sensors, and vehicle dispensing records to automated emission calculation models, documenting verified climate performance and net emission reductions as the pilot scales.",
		partners: "The pilot is designed to link waste management, livestock production, municipal authorities, and clean transport operators in and around Sheger City. Formal stakeholder agreements and institutional frameworks are in active development."
	},
	{
		slug: "nature-based-carbon-market-pilot",
		aliases: ["nature-based-carbon-market"],
		index: "03",
		title: "Nature-Based Carbon Market Pilot",
		location: "Oromia and South Ethiopia Regional States, Ethiopia",
		status: "Active · In development",
		summary: "A nature-based carbon market pilot combining regenerative agriculture, agroforestry, improved soil management, and sustainable crop-livestock production, backed by a scalable AI-powered digital MRV system combining field data, geospatial information, remote sensing, and carbon accounting.",
		focusAreas: [
			"Soil organic carbon",
			"Agroforestry",
			"Regenerative agriculture",
			"Carbon markets",
			"AI",
			"Digital MRV"
		],
		heroImage: {
			src: agroforestry_canopy_default,
			alt: "Agroforestry and regenerative agricultural landscape",
			caption: "Illustrative landscape: agroforestry integration and tree canopy across cultivated farmland."
		},
		gallery: [
			{
				src: agroforestry_canopy_default,
				alt: "Agroforestry tree canopy over farmland",
				caption: "Multi-strata agroforestry enhances biomass carbon and stabilizes microclimates."
			},
			{
				src: soil_carbon_regeneration_default,
				alt: "Rich soil organic carbon and fertile earth",
				caption: "Regenerative agronomic practices restore depleted soil organic carbon pools."
			},
			{
				src: geospatial_drone_survey_default,
				alt: "Aerial geospatial drone surveying fields",
				caption: "Drone surveying, satellite remote sensing, and field data feed into the digital MRV engine."
			},
			{
				src: east_africa_harvest_default,
				alt: "Farmer holding harvest grain",
				caption: "Improved soil resilience translates directly to strengthened smallholder food security."
			}
		],
		coordinates: {
			lat: 7.15,
			lng: 38.52,
			label: "Oromia & South Ethiopia Regional States",
			precision: "Regional pilot landscape corridor (Oromia & South Ethiopia Regional States)"
		},
		quickFacts: [
			{
				label: "Location",
				value: "Oromia and South Ethiopia Regional States, Ethiopia"
			},
			{
				label: "Scope",
				value: "Smallholder farming landscapes & agroforestry corridors"
			},
			{
				label: "Interventions",
				value: "Regenerative agriculture, agroforestry, reduced tillage, cover crops"
			},
			{
				label: "Carbon Asset",
				value: "Soil Organic Carbon (SOC) & perennial tree biomass"
			},
			{
				label: "Verification System",
				value: "AI-assisted digital MRV & satellite remote sensing"
			},
			{
				label: "Target Pathway",
				value: "High-integrity carbon market crediting & farmer benefit-sharing"
			}
		],
		overview: "Africa Climate Actions PLC is developing a nature-based carbon market pilot combining regenerative agriculture, agroforestry, improved soil management, and sustainable crop-livestock production. The project will assess opportunities to increase soil organic carbon, improve farm productivity, strengthen climate resilience, and generate measurable greenhouse-gas mitigation. A scalable AI-powered digital MRV system will combine field data, geospatial information, remote sensing, digital records, and carbon accounting to support future expansion into a large soil organic carbon sequestration program.",
		challenge: "Decades of intensive continuous cultivation, biomass burning, and severe erosion have depleted soil organic carbon across Ethiopian farming regions. Degraded soils suffer poor moisture retention, leading to drought vulnerability, stagnating yields, and rural poverty. Despite enormous potential to sequester atmospheric carbon in African soils, smallholders have historically been excluded from carbon finance due to prohibitive ground-sampling costs and the absence of high-integrity verification systems.",
		solution: "The project will assess opportunities to increase soil organic carbon, improve farm productivity, strengthen climate resilience, and generate measurable greenhouse-gas mitigation. A scalable AI-powered digital MRV system will combine field data, geospatial information, remote sensing, digital records, and carbon accounting to support future expansion into a large soil organic carbon sequestration program.",
		system: [
			{
				step: "Farmer & Land Stratification",
				detail: "Smallholder plots are georeferenced and grouped into homogeneous agro-ecological strata."
			},
			{
				step: "Regenerative Agriculture",
				detail: "Farmers implement reduced tillage, crop residue retention, and multi-species cover cropping."
			},
			{
				step: "Agroforestry Integration",
				detail: "Multipurpose nitrogen-fixing and fruit trees are planted within crop and livestock borders."
			},
			{
				step: "Soil Baseline & Field Sampling",
				detail: "Targeted soil core testing establishes calibrated baseline soil organic carbon stocks."
			},
			{
				step: "Remote Sensing & AI Analytics",
				detail: "Satellite indices (NDVI, soil moisture, canopy cover) are processed via machine learning."
			},
			{
				step: "Digital MRV Carbon Accounting",
				detail: "IPCC Tier 2/3 biogeochemical models compute verified carbon sequestration deltas."
			},
			{
				step: "Carbon Market Readiness",
				detail: "Verified carbon credits are prepared for voluntary markets with direct community benefit sharing."
			}
		],
		technology: "A multi-tier digital MRV architecture: high-resolution satellite imagery (Sentinel-2, Landsat), digital elevation terrain modeling, localized soil spectral libraries, mobile GIS field surveying tools, and machine-learning models trained to estimate soil organic carbon dynamics with auditable accuracy.",
		climateBenefits: [
			"Durable atmospheric carbon dioxide removal and sequestration in mineral soil organic carbon pools.",
			"Significant perennial above-ground and below-ground woody biomass carbon accumulation.",
			"Enhanced landscape water infiltration and moisture storage, mitigating regional drought severity.",
			"Reduction in agricultural nitrous oxide emissions through balanced biological nutrient management."
		],
		economicSocialBenefits: [
			"Reversal of soil degradation, producing tangible increases in staple crop and forage productivity.",
			"Prospective carbon finance revenue channels providing diversified income directly to smallholders.",
			"Increased resilience to changing rainfall patterns and climate shocks.",
			"Protection of local watersheds, preserving vital downstream irrigation and domestic water resources."
		],
		digitalMrv: "Digital MRV is at the core of this pilot: field data, geospatial information, remote sensing, digital records, and carbon accounting combine to make soil carbon results measurable and credible. Scaled AI algorithms minimize manual sampling costs while meeting rigorous international carbon standard requirements.",
		partners: "The pilot is being developed with engagement across agricultural research institutions, regional bureau of agriculture stakeholders, and carbon market advisors in Oromia and South Ethiopia Regional States. Formal institutional partnerships are in active preparation."
	},
	{
		slug: "climate-finance-climate-smart-dairy",
		aliases: ["climate-finance-for-climate-smart-dairy"],
		index: "04",
		title: "Climate Finance for Climate-Smart Dairy",
		location: "Ethiopia (National focus across key dairy shed regions)",
		status: "Active · Investment development",
		summary: "This initiative assesses climate-finance opportunities and develops bankable investment concepts for climate-smart dairy development in Ethiopia, connecting increased milk production with improved feed systems, manure management, renewable energy, methane mitigation, and stronger farm economics.",
		focusAreas: [
			"Dairy",
			"Climate finance",
			"Food production",
			"Methane mitigation",
			"Adaptation",
			"Investment"
		],
		heroImage: {
			src: dairy_improved_feed_default,
			alt: "Climate-smart dairy cattle with optimized feed",
			caption: "Illustrative livestock management: dairy cattle with improved high-protein forage and feed."
		},
		gallery: [
			{
				src: dairy_improved_feed_default,
				alt: "Dairy cow eating improved forage feed",
				caption: "High-quality forage and balanced nutrition directly lower enteric methane intensity per liter of milk."
			},
			{
				src: "/assets/dairy-milk-production-BmgMPahQ.webp",
				alt: "Dairy milk production and collection",
				caption: "Clean handling and cold-chain infrastructure secure perishable milk value for farmers."
			},
			{
				src: media.farm,
				alt: "Dairy herd on pasture grazing land",
				caption: "Integrated pasture management strengthens dairy herd health and farm economics."
			},
			{
				src: media.solar,
				alt: "Solar energy installation",
				caption: "Decentralized solar cooling replaces diesel generators across rural milk collection centers."
			}
		],
		coordinates: {
			lat: 8.75,
			lng: 38.98,
			label: "Central Highlands & Dairy Milksheds, Ethiopia",
			precision: "National milkshed initiative corridor (Central Highlands & dairy sheds)"
		},
		quickFacts: [
			{
				label: "Geographic Scope",
				value: "Ethiopian dairy shed regions (Central Highlands & Regional Corridors)"
			},
			{
				label: "Focus Sector",
				value: "Climate-smart dairy production & cold-chain systems"
			},
			{
				label: "Core Interventions",
				value: "Improved forage, ration balancing, manure digesters, solar chilling"
			},
			{
				label: "Climate Impact",
				value: "Enteric methane reduction & manure emissions abatement"
			},
			{
				label: "Financial Instrument",
				value: "Bankable blended finance packages & concessional capital"
			},
			{
				label: "Target Beneficiaries",
				value: "Smallholder dairy farmers, commercial dairies, and rural milk cooperatives"
			}
		],
		overview: "This initiative assesses climate-finance opportunities and develops bankable investment concepts for climate-smart dairy development in Ethiopia. The work connects increased milk and food production with improved feed systems, manure management, renewable energy, greenhouse-gas mitigation, climate adaptation, and stronger farm economics. The objective is to identify investment packages that can attract climate finance while delivering measurable production, mitigation, adaptation, and livelihood benefits.",
		challenge: "Ethiopia possesses one of the largest cattle populations in Africa, yet dairy sector productivity remains severely constrained by poor-quality seasonal forage, inadequate veterinary care, lack of cold-chain preservation, and unmanaged animal manure. This low productivity creates very high greenhouse gas emissions intensity per unit of consumable milk. Meanwhile, smallholder dairy producers face prohibitive interest rates and lack bankable financing models to adopt climate-smart technologies.",
		solution: "The work connects increased milk and food production with improved feed systems, manure management, renewable energy, greenhouse-gas mitigation, climate adaptation, and stronger farm economics. The objective is to identify investment packages that can attract climate finance while delivering measurable production, mitigation, adaptation, and livelihood benefits.",
		system: [
			{
				step: "Milkshed Baseline Assessment",
				detail: "Herd inventory, feed sourcing, dairy yields, and emissions intensity profiles are mapped."
			},
			{
				step: "Nutritional & Feed Upgrading",
				detail: "High-protein fodder trees, Rhodes grass, and ration balancing cut enteric fermentation."
			},
			{
				step: "Manure Biogas Capture",
				detail: "Dairy manure is routed to anaerobic digesters for energy recovery and digestate recycling."
			},
			{
				step: "Solar Milk Chilling",
				detail: "Off-grid solar cooling equipment is deployed at rural milk aggregation points."
			},
			{
				step: "Productivity Multiplication",
				detail: "Per-cow daily milk production increases significantly, cutting emissions per liter."
			},
			{
				step: "Investment Modeling",
				detail: "Bankable financial packages are structured blending commercial capital with concessional climate finance."
			},
			{
				step: "Climate Capital Deployment",
				detail: "Funding facilities deploy capital to cooperatives, aggregators, and dairy producers."
			}
		],
		technology: "Greenhouse gas emission intensity modeling tools (GLEAM / IPCC Tier 2 for livestock), blended finance financial architecture models combining concessional climate debt and performance grants, alongside decentralized off-grid solar direct-drive milk cooling and anaerobic manure digestion units.",
		climateBenefits: [
			"Substantial reduction in enteric methane emissions intensity per liter of milk produced.",
			"Capture of dairy manure methane to generate clean on-farm thermal energy.",
			"Elimination of diesel fuel combustion through off-grid solar-powered milk collection chillers.",
			"Strengthened farm resilience to climate extremes through drought-tolerant forage cultivation."
		],
		economicSocialBenefits: [
			"Substantial increase in household milk sales and daily farm revenues for smallholder families.",
			"Significant reduction in post-harvest milk spoilage, expanding access to commercial dairy markets.",
			"Improved nutritional security, maternal health, and child nutrition in dairy-producing communities.",
			"Attraction of sustainable foreign and domestic climate investment into rural value chains."
		],
		digitalMrv: "Greenhouse gas assessment and monitoring designs support the investment case, connecting herd productivity data, feed composition records, and milk production volumes with verified climate finance reporting frameworks.",
		partners: "The initiative engages dairy development stakeholders, livestock research bodies, financial institutions, and international climate finance facilities across Ethiopia. Partnership structures are currently in development."
	},
	{
		slug: "digital-mrv-climate-intelligence",
		aliases: ["high-integrity-digital-mrv"],
		index: "05",
		title: "High-Integrity Digital MRV and Climate Intelligence",
		location: "National and project applications",
		status: "Active · In development",
		summary: "Scalable digital MRV approaches supporting greenhouse-gas inventories, NDC implementation tracking, carbon-market projects, and climate investment, connecting field and sensor data, activity records, greenhouse-gas accounting, AI-assisted analytics, dashboards, and structured reporting.",
		focusAreas: [
			"GHG inventories",
			"NDC tracking",
			"Carbon markets",
			"Sensors",
			"AI analytics",
			"Climate data"
		],
		heroImage: {
			src: media.data,
			alt: "Satellite and digital data infrastructure in agricultural fields",
			caption: "Illustrative technology: digital connectivity, telemetry, and data infrastructure."
		},
		gallery: [
			{
				src: media.data,
				alt: "Satellite infrastructure in agricultural landscapes",
				caption: "Telecommunications and sensor connectivity linking field records with cloud accounting."
			},
			{
				src: "/assets/digital-mrv-dashboard-3p10v6Qq.webp",
				alt: "Climate intelligence dashboard and data visualization",
				caption: "Automated analytics dashboards provide auditable tracking for NDC indicators and carbon projects."
			},
			{
				src: "/assets/earth-observation-satellite-DA0nqIKW.webp",
				alt: "Earth observation satellite in orbit",
				caption: "High-frequency remote sensing monitors land-use dynamics, canopy cover, and biomass."
			},
			{
				src: "/assets/field-sensor-station-BpHxNMiN.webp",
				alt: "Environmental field sensor station",
				caption: "Ground IoT sensors record microclimatic, soil moisture, and greenhouse gas activity parameters."
			}
		],
		coordinates: {
			lat: 9.022,
			lng: 38.746,
			label: "National Operations Hub, Addis Ababa",
			precision: "National operations & data infrastructure hub (Addis Ababa / National scope)"
		},
		quickFacts: [
			{
				label: "Deployment Scope",
				value: "National systems, sectoral programs, & project applications"
			},
			{
				label: "Key Pillars",
				value: "Ground IoT, satellite remote sensing, activity records, AI QA/QC"
			},
			{
				label: "Core Accounting",
				value: "IPCC 2006/2019 Tier 1-3 GHG calculation engines"
			},
			{
				label: "Primary Use Cases",
				value: "National GHG inventories, NDC tracking, carbon crediting, climate finance"
			},
			{
				label: "Sectors Served",
				value: "Energy, AFOLU (Agriculture & Forestry), Waste management, Clean Transport"
			},
			{
				label: "Platform Standards",
				value: "UNFCCC Paris Agreement Article 6 & international carbon registries"
			}
		],
		overview: "Africa Climate Actions PLC is developing scalable digital MRV approaches to support greenhouse-gas inventories, NDC implementation tracking, carbon-market projects, and climate investment. The system connects field and sensor data, activity records, greenhouse-gas accounting, data-quality controls, AI-assisted analytics, dashboards, and structured reporting. Applications can support national inventory improvement, NDC indicators, mitigation programs, carbon projects, renewable energy, agriculture, livestock, waste management, and nature-based solutions.",
		challenge: "Across Africa, climate initiatives face severe data fragmentation, reliance on static paper surveys, slow manual reporting cycles, and exorbitant third-party auditing costs. These barriers hinder national ministries from accurately reporting NDC milestones, prevent financial institutions from tracking climate portfolio performance, and delay high-integrity project developers from accessing global carbon finance.",
		solution: "The system connects field and sensor data, activity records, greenhouse-gas accounting, data-quality controls, AI-assisted analytics, dashboards, and structured reporting. Applications can support national inventory improvement, NDC indicators, mitigation programs, carbon projects, renewable energy, agriculture, livestock, waste management, and nature-based solutions.",
		system: [
			{
				step: "Data Ingestion",
				detail: "Ground sensors, mobile survey apps, remote sensing feeds, and activity registers feed into the system."
			},
			{
				step: "Quality Control & Validation",
				detail: "Automated algorithmic checks flag anomalies, missing records, and spatial outliers."
			},
			{
				step: "GHG Accounting Engines",
				detail: "Sector-specific engines calculate emissions and removals based on IPCC standards."
			},
			{
				step: "AI Geospatial Analytics",
				detail: "Machine learning verifies land cover shifts, canopy density, and biomass trends."
			},
			{
				step: "Interactive Dashboards",
				detail: "Stakeholders monitor live mitigation metrics, NDC milestones, and project KPIs."
			},
			{
				step: "Audit Trail Generation",
				detail: "Immutable digital logs ensure complete data provenance and verification readiness."
			},
			{
				step: "Structured Reporting",
				detail: "Automated outputs produce compliance-ready reports for UNFCCC, donors, and carbon registries."
			}
		],
		technology: "A connected digital architecture: field and sensor data collection, activity records, greenhouse-gas accounting engines, automated data quality controls, AI-assisted analytics, interactive dashboards, and structured reporting outputs engineered for scalability across African environments.",
		climateBenefits: [
			"Stronger, transparent national greenhouse gas inventories and timely NDC implementation tracking.",
			"Rigorous verification for voluntary and compliance carbon market projects, eliminating double-counting.",
			"Real-time evidence for climate adaptation and mitigation programs to optimize resource allocation.",
			"Standardized carbon accounting across energy, agricultural, forestry, and waste management sectors."
		],
		economicSocialBenefits: [
			"Drastically reduces transaction and verification costs for African climate and carbon projects.",
			"Accelerates access to international climate finance and carbon market revenues for local stakeholders.",
			"Builds national technological capacity and data sovereignty in climate intelligence governance.",
			"Equips policymakers and investors with reliable empirical data for long-term sustainable planning."
		],
		digitalMrv: "This project is the digital MRV capability itself — built to serve national systems and individual projects across energy, agriculture, livestock, waste, and nature-based solutions with end-to-end transparency and verifiable data integrity.",
		partners: "Applications are developed for national institutions, project developers, development partners, and carbon market participants working on inventories, NDC implementation, and green investments. Institutional partnerships are in active preparation."
	}
];
function getProject(slug) {
	return activeProjects.find((p) => p.slug === slug || p.aliases?.includes(slug));
}
function ProjectMap({ projects, selectedSlug, onSelectProject, singleProjectMode = false, className = "", height = 520 }) {
	const mapContainerRef = import_react.useRef(null);
	const mapInstanceRef = import_react.useRef(null);
	const markersRef = import_react.useRef({});
	const [isClient, setIsClient] = import_react.useState(false);
	const [mapReady, setMapReady] = import_react.useState(false);
	const [activeSlug, setActiveSlug] = import_react.useState(selectedSlug || (singleProjectMode && projects[0] ? projects[0].slug : void 0));
	import_react.useEffect(() => {
		setIsClient(true);
	}, []);
	import_react.useEffect(() => {
		if (selectedSlug && selectedSlug !== activeSlug) setActiveSlug(selectedSlug);
	}, [selectedSlug]);
	import_react.useEffect(() => {
		if (!isClient || !mapContainerRef.current) return;
		let isMounted = true;
		async function initLeaflet() {
			try {
				const L = (await import("../_libs/leaflet.mjs").then((n) => /* @__PURE__ */ __toESM(n.t()))).default;
				await Promise.resolve({});
				if (!isMounted || !mapContainerRef.current) return;
				if (mapInstanceRef.current) {
					mapInstanceRef.current.remove();
					mapInstanceRef.current = null;
				}
				const defaultCenter = singleProjectMode && projects[0] ? [projects[0].coordinates.lat, projects[0].coordinates.lng] : [8.5, 38.8];
				const defaultZoom = singleProjectMode ? 8 : 6.2;
				const map = L.map(mapContainerRef.current, {
					center: defaultCenter,
					zoom: defaultZoom,
					minZoom: 5,
					maxZoom: 16,
					scrollWheelZoom: false,
					zoomControl: true
				});
				L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
					maxZoom: 18,
					attribution: "&copy; <a href=\"https://www.openstreetmap.org/copyright\" target=\"_blank\" rel=\"noopener noreferrer\">OpenStreetMap</a> contributors"
				}).addTo(map);
				const markersMap = {};
				projects.forEach((project) => {
					const markerHtml = `
            <div class="custom-marker-wrapper ${project.slug === activeSlug ? "is-selected" : ""}" data-slug="${project.slug}">
              <div class="marker-pulse"></div>
              <div class="marker-pin">
                <span class="marker-index">${project.index}</span>
              </div>
              <div class="marker-tooltip">${project.title}</div>
            </div>
          `;
					const customIcon = L.divIcon({
						className: "custom-leaflet-marker",
						html: markerHtml,
						iconSize: [42, 42],
						iconAnchor: [21, 38],
						popupAnchor: [0, -38]
					});
					const marker = L.marker([project.coordinates.lat, project.coordinates.lng], {
						icon: customIcon,
						title: project.title
					}).addTo(map);
					const popupContent = `
            <div class="map-popup-card">
              <div class="map-popup-eyebrow">Project ${project.index} · ${project.status}</div>
              <h4 class="map-popup-title">${project.title}</h4>
              <div class="map-popup-location">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
                <span>${project.location}</span>
              </div>
              <div class="map-popup-precision">
                <span class="precision-badge">📍 ${project.coordinates.precision}</span>
              </div>
              <p class="map-popup-desc">${project.summary}</p>
              <div class="map-popup-actions">
                <a href="/projects/${project.slug}" class="map-popup-btn">
                  View Project Details <span>&rarr;</span>
                </a>
              </div>
            </div>
          `;
					marker.bindPopup(popupContent, {
						maxWidth: 320,
						className: "custom-leaflet-popup"
					});
					marker.on("click", () => {
						setActiveSlug(project.slug);
						onSelectProject?.(project.slug);
					});
					markersMap[project.slug] = marker;
				});
				markersRef.current = markersMap;
				mapInstanceRef.current = map;
				setMapReady(true);
				if (activeSlug && markersMap[activeSlug]) setTimeout(() => {
					if (isMounted && mapInstanceRef.current) {
						const target = projects.find((p) => p.slug === activeSlug);
						if (target) {
							map.panTo([target.coordinates.lat, target.coordinates.lng]);
							markersMap[activeSlug].openPopup();
						}
					}
				}, 400);
			} catch (err) {
				console.error("Error initializing map:", err);
			}
		}
		initLeaflet();
		return () => {
			isMounted = false;
			if (mapInstanceRef.current) {
				mapInstanceRef.current.remove();
				mapInstanceRef.current = null;
			}
		};
	}, [
		isClient,
		projects,
		singleProjectMode
	]);
	import_react.useEffect(() => {
		if (!mapReady || !mapInstanceRef.current || !activeSlug) return;
		const marker = markersRef.current[activeSlug];
		const project = projects.find((p) => p.slug === activeSlug);
		if (marker && project) {
			mapInstanceRef.current.flyTo([project.coordinates.lat, project.coordinates.lng], singleProjectMode ? 9 : 8.5, { duration: 1.2 });
			marker.openPopup();
		}
	}, [
		activeSlug,
		mapReady,
		projects,
		singleProjectMode
	]);
	const handleResetView = () => {
		if (!mapInstanceRef.current) return;
		if (singleProjectMode && projects[0]) mapInstanceRef.current.flyTo([projects[0].coordinates.lat, projects[0].coordinates.lng], 8, { duration: 1 });
		else mapInstanceRef.current.flyTo([8.5, 38.8], 6.2, { duration: 1 });
	};
	const handleFlyToProject = (slug) => {
		setActiveSlug(slug);
		onSelectProject?.(slug);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `project-map-wrapper ${className}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "project-map-header",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "project-map-title",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Compass, { className: "w-4 h-4 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: singleProjectMode ? "Project Geographic Location" : "Interactive Project Portfolio Map — Ethiopia" })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "project-map-actions",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: handleResetView,
						className: "project-map-btn",
						title: "Reset to Ethiopia overview",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Reset View" })]
					})
				})]
			}),
			!singleProjectMode && projects.length > 1 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "project-map-tabs",
				role: "tablist",
				"aria-label": "Select a project on the map",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					className: `project-map-tab ${!activeSlug ? "is-active" : ""}`,
					onClick: () => {
						setActiveSlug(void 0);
						handleResetView();
					},
					children: [
						"All Ethiopia (",
						projects.length,
						")"
					]
				}), projects.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					className: `project-map-tab ${activeSlug === p.slug ? "is-active" : ""}`,
					onClick: () => handleFlyToProject(p.slug),
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "tab-index",
						children: p.index
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "tab-title",
						children: p.title.split(",")[0]
					})]
				}, p.slug))]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				ref: mapContainerRef,
				className: "project-map-canvas",
				style: { height: typeof height === "number" ? `${height}px` : height },
				children: !isClient && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "project-map-fallback",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "fallback-inner",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "w-8 h-8 text-primary animate-bounce" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Loading interactive project map..." })]
					})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "project-map-footer",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "precision-info",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, { className: "w-3.5 h-3.5 text-primary flex-shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Location Note:" }), " Markers indicate verified district, municipal, or regional landscape centers. Where site-level coordinates are in active development or confidential, approximate regional markers are displayed."] })]
				})
			})
		]
	});
}
function ProjectsPage() {
	const [selectedSlug, setSelectedSlug] = import_react.useState(void 0);
	const mapSectionRef = import_react.useRef(null);
	const handleLocateOnMap = (slug) => {
		setSelectedSlug(slug);
		if (mapSectionRef.current) mapSectionRef.current.scrollIntoView({
			behavior: "smooth",
			block: "start"
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "projects-page-root",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "page-banner projects-banner",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "shell",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "breadcrumb",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/",
									children: "Home"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, {}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Projects" })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "eyebrow",
							children: "Active Project Portfolio"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: "What Africa Climate Actions PLC is working on now." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Five active projects across Ethiopia connecting household and urban bioenergy, regenerative agroforestry, climate-smart dairy finance, and high-integrity digital MRV. Each initiative is engineered for measurable greenhouse gas mitigation, local economic vitality, and climate resilience." })
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "section project-map-section",
				ref: mapSectionRef,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "shell",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "section-intro",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "eyebrow",
							children: "Geographic Footprint"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Active project locations across Ethiopia." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "section-description",
							children: "Explore where our circular bioeconomy, nature-based carbon, and climate data initiatives are deployed or under active pilot development."
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProjectMap, {
						projects: activeProjects,
						selectedSlug,
						onSelectProject: (slug) => setSelectedSlug(slug),
						height: 520
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "portfolio-summary-bar",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "shell",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "portfolio-stats-grid",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "portfolio-stat-item",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "stat-number",
										children: "05"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "stat-label",
										children: "Active Initiatives"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Covering rural districts, urban bioeconomies, and national programs." })
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "portfolio-stat-item",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "stat-number",
										children: "100%"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "stat-label",
										children: "Circular & Integrated"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Linking waste, clean energy, soil fertility, and food security." })
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "portfolio-stat-item",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "stat-number",
										children: "AI + MRV"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "stat-label",
										children: "High-Integrity Verification"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Empirical field records, remote sensing, and auditable GHG accounting." })
								]
							})
						]
					})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "section projects-list-section",
				id: "active-projects-grid",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "shell",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "section-intro",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "eyebrow",
							children: "Project Portfolio"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Explore our active initiatives." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "section-description",
							children: "Select any project to inspect technical specifications, system workflow diagrams, verified benefits, and regional photo galleries."
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "active-projects",
						children: activeProjects.map((project) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
							className: "active-project-card",
							id: `card-${project.slug}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/projects/$slug",
								params: { slug: project.slug },
								className: "active-project-media",
								"aria-label": `View details for ${project.title}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: project.heroImage.src,
									alt: project.heroImage.alt,
									loading: "lazy",
									width: 640,
									height: 420
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "active-project-status",
									children: project.status
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "active-project-body",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "active-project-top",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "active-project-num",
											children: project.index
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => handleLocateOnMap(project.slug),
											className: "locate-marker-btn",
											title: "Show location on map",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "w-3.5 h-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Locate on Map" })]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/projects/$slug",
										params: { slug: project.slug },
										children: project.title
									}) }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "active-project-location",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "w-3.5 h-3.5 flex-shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: project.location })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: project.summary }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "active-project-tags",
										children: project.focusAreas.map((area) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "active-project-tag",
											children: area
										}, area))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "active-project-footer",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											asChild: true,
											variant: "brand",
											size: "sm",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
												to: "/projects/$slug",
												params: { slug: project.slug },
												children: ["Explore Project ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "w-4 h-4 ml-1" })]
											})
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
											to: "/projects/$slug",
											params: { slug: project.slug },
											className: "text-link active-project-details-link",
											children: ["View Full Specifications ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "w-4 h-4" })]
										})]
									})
								]
							})]
						}, project.slug))
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "about-cta projects-cta",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "shell about-cta-inner",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "eyebrow",
							children: "Work With Us"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Interested in partnering on one of these projects? Let's talk." }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "cta-subtext",
							children: "Whether you are an institutional development partner, regional government agency, clean energy investor, or community cooperative, we invite open collaboration."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "hero-actions",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								asChild: true,
								variant: "brand",
								size: "lg",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
									to: "/contact",
									children: ["Partner With Us ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "w-4 h-4 ml-1" })]
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								asChild: true,
								variant: "heroOutline",
								size: "lg",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: "tel:+251923275050",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "w-4 h-4 mr-2" }), " Call Our Team"]
								})
							})]
						})
					]
				})
			})
		]
	});
}
var Route$1 = createFileRoute("/projects/")({
	head: () => ({ meta: [
		{ title: "Projects | Africa Climate Actions PLC" },
		{
			name: "description",
			content: "Explore Africa Climate Actions PLC projects connecting climate technology, agriculture, renewable energy, digital MRV, climate finance, and practical solutions for Africa."
		},
		{
			property: "og:title",
			content: "Projects | Africa Climate Actions PLC"
		},
		{
			property: "og:description",
			content: "Projects that connect energy, agriculture, climate finance, engineering, and digital systems."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	] }),
	component: ProjectsPage
});
var Route = createFileRoute("/projects/$slug")({
	loader: ({ params }) => {
		const project = getProject(params.slug);
		if (!project) throw notFound();
		return project;
	},
	head: ({ loaderData }) => {
		const title = loaderData ? `${loaderData.title} | Projects | Africa Climate Actions PLC` : "Project | Africa Climate Actions PLC";
		const description = loaderData?.summary ?? "An active climate-technology and sustainable development project by Africa Climate Actions PLC.";
		return { meta: [
			{ title },
			{
				name: "description",
				content: description
			},
			{
				property: "og:title",
				content: title
			},
			{
				property: "og:description",
				content: description
			},
			{
				property: "og:type",
				content: "article"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			}
		] };
	},
	component: ProjectDetailPage
});
function ProjectDetailPage() {
	const project = Route.useLoaderData();
	const otherProjects = activeProjects.filter((p) => p.slug !== project.slug);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "project-detail-root",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "page-banner project-detail-banner",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "shell",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "breadcrumb",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/",
									children: "Home"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-3 h-3" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/projects",
									children: "Projects"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "w-3 h-3" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: project.title })
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "project-detail-header-meta",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "project-detail-badge",
								children: ["Project ", project.index]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "project-status-badge",
								children: project.status
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: project.title }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "project-detail-location-bar",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "w-4 h-4 text-primary flex-shrink-0" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "location-text",
									children: project.location
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "precision-pill",
									children: project.coordinates.precision
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "project-detail-summary-lead",
							children: project.summary
						})
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "section project-detail-body",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "shell project-detail-grid",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "project-detail-main",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
								className: "content-section",
								id: "project-overview",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "section-header-row",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "section-step-num",
										children: "01"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Project overview" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: project.overview })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
								className: "content-section",
								id: "project-location",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "section-header-row",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "section-step-num",
											children: "02"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Location & regional setting" })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Geographic Area:" }),
										" ",
										project.location,
										"."
									] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "location-coordinates-box",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "coord-item",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "coord-label",
													children: "Latitude"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "coord-val",
													children: [project.coordinates.lat.toFixed(4), "° N"]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "coord-item",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "coord-label",
													children: "Longitude"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "coord-val",
													children: [project.coordinates.lng.toFixed(4), "° E"]
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "coord-item",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "coord-label",
													children: "Precision Context"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "coord-val",
													children: project.coordinates.precision
												})]
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "detail-map-container",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProjectMap, {
											projects: [project],
											selectedSlug: project.slug,
											singleProjectMode: true,
											height: 380
										})
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
								className: "content-section",
								id: "climate-challenge",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "section-header-row",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "section-step-num",
										children: "03"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Climate challenge" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: project.challenge })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
								className: "content-section",
								id: "our-solution",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "section-header-row",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "section-step-num",
										children: "04"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Our solution" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: project.solution })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
								className: "content-section",
								id: "system-workflow",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "section-header-row",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "section-step-num",
										children: "05"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "How the system works" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "system-workflow-grid",
									children: project.system.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "workflow-card",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "workflow-card-head",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "workflow-step-num",
												children: String(index + 1).padStart(2, "0")
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h4", { children: item.step })]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: item.detail })]
									}, item.step))
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
								className: "content-section",
								id: "technology",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "section-header-row",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "section-step-num",
										children: "06"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Technology & engineering" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: project.technology })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
								className: "content-section",
								id: "climate-benefits",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "section-header-row",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "section-step-num",
										children: "07"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Climate benefits" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "project-benefits-list",
									children: project.climateBenefits.map((benefit, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "benefit-icon",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-4 h-4 text-primary" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: benefit })] }, i))
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
								className: "content-section",
								id: "economic-social-benefits",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "section-header-row",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "section-step-num",
										children: "08"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Economic and social benefits" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "project-benefits-list",
									children: project.economicSocialBenefits.map((benefit, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "benefit-icon",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "w-4 h-4 text-primary" })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: benefit })] }, i))
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
								className: "content-section",
								id: "digital-mrv",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "section-header-row",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "section-step-num",
										children: "09"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Digital MRV & verification" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: project.digitalMrv })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
								className: "content-section",
								id: "partners",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "section-header-row",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "section-step-num",
											children: "10"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Project partners & stakeholders" })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: project.partners }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "partners-note",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Info, { className: "w-4 h-4 text-muted-foreground flex-shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Africa Climate Actions PLC publishes partner recognitions only upon execution of formal bilateral project agreements and institutional clearance." })]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
								className: "content-section",
								id: "current-status",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "section-header-row",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "section-step-num",
										children: "11"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Current implementation status" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "status-highlight-card",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "status-pill",
										children: project.status
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "This initiative is actively progressing under the designated stage outlined above. All activities adhere strictly to planned milestones without unverified progress or output claims." })]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
								className: "content-section",
								id: "photo-gallery",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "section-header-row",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "section-step-num",
											children: "12"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Project photo gallery" })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "gallery-intro",
										children: "Visual context highlighting technical processes, agronomic systems, and operational environments."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "project-gallery-grid",
										children: project.gallery.map((img, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
											className: "gallery-item",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "gallery-image-wrap",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
													src: img.src,
													alt: img.alt,
													loading: "lazy"
												})
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figcaption", {
												className: "gallery-caption",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: img.alt }),
													" — ",
													img.caption
												]
											})]
										}, i))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "gallery-disclosure",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "Notice:" }), " Photographs are illustrative stock images representing technical and environmental contexts, downloaded under commercial license with full provenance retained."]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
								className: "content-section contact-project-section",
								id: "contact-project",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "section-header-row",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "section-step-num",
										children: "13"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Contact us about this project" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "project-contact-card",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "contact-card-copy",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", { children: [
											"Interested in ",
											project.title,
											"?"
										] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Discuss project collaboration, investment opportunities, technology deployment, or field implementation directly with our technical leads." })]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "contact-card-actions",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											asChild: true,
											variant: "brand",
											size: "lg",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
												to: "/contact",
												children: ["Contact Us About This Project ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "w-4 h-4 ml-1" })]
											})
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											asChild: true,
											variant: "outline",
											size: "lg",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
												href: "tel:+251923275050",
												children: "Call Technical Team"
											})
										})]
									})]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "back-to-projects-bottom",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									asChild: true,
									variant: "outline",
									size: "default",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
										to: "/projects",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-4 h-4 mr-2" }), " Back to All Projects"]
									})
								})
							})
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
						className: "project-detail-side",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
								className: "page-photo project-side-photo",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: project.heroImage.src,
									alt: project.heroImage.alt,
									loading: "lazy"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("figcaption", {
									className: "image-caption",
									children: project.heroImage.caption
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "project-side-panel",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Key Specifications" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dl", {
									className: "project-specs-list",
									children: project.quickFacts.map((fact) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "spec-row",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", { children: fact.label }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: fact.value })]
									}, fact.label))
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "project-side-panel",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Focus Areas" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "active-project-tags",
									children: project.focusAreas.map((area) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "active-project-tag",
										children: area
									}, area))
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "project-side-panel",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Current Status" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-semibold text-primary",
										children: project.status
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-muted-foreground mt-1",
										children: "Factual status based on verified company project pipeline."
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "project-side-panel project-side-cta",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: "Inquire About This Project" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Discuss partnership, co-investment, or field implementation." }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										asChild: true,
										variant: "brand",
										size: "lg",
										className: "w-full",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
											to: "/contact",
											children: ["Get in Touch ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "w-4 h-4 ml-1" })]
										})
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/projects",
								className: "text-link side-back-link",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-4 h-4" }), " Back to all projects"]
							})
						]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
				className: "section related-projects-section",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "shell",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "section-intro",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "eyebrow",
							children: "Explore More"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Other active projects in our portfolio." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							variant: "outline",
							size: "sm",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/projects",
								children: ["View All Projects ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "w-4 h-4 ml-1" })]
							})
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "related-projects-grid",
						children: otherProjects.slice(0, 4).map((related) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "related-project-card",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/projects/$slug",
								params: { slug: related.slug },
								className: "related-project-media",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: related.heroImage.src,
									alt: related.heroImage.alt,
									loading: "lazy"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "related-status",
									children: related.status
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "related-project-body",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "related-num",
										children: related.index
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/projects/$slug",
										params: { slug: related.slug },
										children: related.title
									}) }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "related-location",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "w-3 h-3 flex-shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: related.location.split(",")[0] })]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
										to: "/projects/$slug",
										params: { slug: related.slug },
										className: "text-link related-link",
										children: ["View Project ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "w-3.5 h-3.5" })]
									})
								]
							})]
						}, related.slug))
					})]
				})
			})
		]
	});
}
var IndexRoute = Route$14.update({
	id: "/",
	path: "/",
	getParentRoute: () => Route$15
});
var AboutRoute = Route$13.update({
	id: "/about",
	path: "/about",
	getParentRoute: () => Route$15
});
var CarbonMarketsRoute = Route$12.update({
	id: "/carbon-markets",
	path: "/carbon-markets",
	getParentRoute: () => Route$15
});
var ClimateBusinessModelsRoute = Route$11.update({
	id: "/climate-business-models",
	path: "/climate-business-models",
	getParentRoute: () => Route$15
});
var ContactRoute = Route$10.update({
	id: "/contact",
	path: "/contact",
	getParentRoute: () => Route$15
});
var DigitalMrvRoute = Route$9.update({
	id: "/digital-mrv",
	path: "/digital-mrv",
	getParentRoute: () => Route$15
});
var FeaturedProjectRoute = Route$8.update({
	id: "/featured-project",
	path: "/featured-project",
	getParentRoute: () => Route$15
});
var ImpactRoute = Route$7.update({
	id: "/impact",
	path: "/impact",
	getParentRoute: () => Route$15
});
var PartnersRoute = Route$6.update({
	id: "/partners",
	path: "/partners",
	getParentRoute: () => Route$15
});
var PrivacyRoute = Route$5.update({
	id: "/privacy",
	path: "/privacy",
	getParentRoute: () => Route$15
});
var ProjectsRoute = Route$4.update({
	id: "/projects",
	path: "/projects",
	getParentRoute: () => Route$15
});
var ServicesRoute = Route$3.update({
	id: "/services",
	path: "/services",
	getParentRoute: () => Route$15
});
var WhyAfricaClimateActionsRoute = Route$2.update({
	id: "/why-africa-climate-actions",
	path: "/why-africa-climate-actions",
	getParentRoute: () => Route$15
});
var ProjectsIndexRoute = Route$1.update({
	id: "/",
	path: "/",
	getParentRoute: () => ProjectsRoute
});
var ProjectsRouteChildren = {
	ProjectsSlugRoute: Route.update({
		id: "/$slug",
		path: "/$slug",
		getParentRoute: () => ProjectsRoute
	}),
	ProjectsIndexRoute
};
var rootRouteChildren = {
	IndexRoute,
	AboutRoute,
	CarbonMarketsRoute,
	ClimateBusinessModelsRoute,
	ContactRoute,
	DigitalMrvRoute,
	FeaturedProjectRoute,
	ImpactRoute,
	PartnersRoute,
	PrivacyRoute,
	ProjectsRoute: ProjectsRoute._addFileChildren(ProjectsRouteChildren),
	ServicesRoute,
	WhyAfricaClimateActionsRoute
};
var routeTree = Route$15._addFileChildren(rootRouteChildren)._addFileTypes();
var getRouter = () => {
	const queryClient = new QueryClient();
	return createRouter({
		routeTree,
		context: { queryClient },
		scrollRestoration: true,
		defaultPreloadStaleTime: 0
	});
};
//#endregion
export { getRouter };
