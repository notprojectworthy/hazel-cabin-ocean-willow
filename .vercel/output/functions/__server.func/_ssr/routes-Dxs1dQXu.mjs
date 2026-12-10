import { i as __toESM } from "../_runtime.mjs";
import { K as require_react, b as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { a as Play, c as Hourglass, d as BookOpen, i as SkipBack, l as HandHeart, n as Ticket, o as Pause, r as SkipForward, s as MessageCircle, u as Flower2 } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-Dxs1dQXu.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var story = [
	{
		when: "2 December 2026",
		title: "The Beginning",
		body: "The day we officially became us."
	},
	{
		when: "Our conversations",
		title: "Getting closer",
		body: "Even through screens, we found ways to make each other part of our days."
	},
	{
		when: "16 December 2026",
		title: "Our First Date",
		body: "Our first movie date. Finally getting to make a memory together outside our screens."
	}
];
var letter = [
	"Dear Claire,",
	"I wanted to make something for you because there are some things I don't always express properly.",
	"First, I'm sorry about the flowers.",
	"You took the time to make those paper flowers by hand, and I should have appreciated them. I understand why you were upset, and I genuinely regret making you feel like your effort didn't matter.",
	"It did matter. The fact that you made something for me yourself makes it even more special.",
	"I don't want you to feel that the little things you do go unnoticed or unappreciated. I appreciate the thought behind them, and I should have shown that from the beginning.",
	"I'm still learning how to do things better, but I never want you to feel that your effort is wasted.",
	"Thank you for making something so thoughtful for me."
];
var appreciate = [
	{
		title: "Your thoughtfulness",
		note: "You think about the little things. That stays with me."
	},
	{
		title: "The effort you put into little things",
		note: "You give time to things that could have been easy. I see that."
	},
	{
		title: "The way you make ordinary conversations special",
		note: "Even a normal chat feels like something I want to come back to."
	},
	{
		title: "The memories we're beginning to create",
		note: "We're only at the start, and I already want to keep these days."
	},
	{
		title: "Something made with your own hands",
		note: "You made paper flowers for me. That means more than something bought."
	},
	{
		title: "Our first date",
		note: "A movie, together, not through a screen. I'm really looking forward to it."
	}
];
var flowerNotes = [
	"Made by your hands, appreciated with all my heart.",
	"It's the thought behind the flower that makes it special.",
	"Some flowers don't need water to stay meaningful."
];
var firstDate = {
	year: 2026,
	month: 12,
	day: 16,
	heading: "December 16. Our first little adventure.",
	lines: [
		"After all our conversations through screens, we finally get to make a memory together.",
		"We're going to watch a movie.",
		"And Claire... I have a few things planned for you too. I'm keeping those a surprise for now."
	]
};
var playlistMeta = {
	title: "Hopeless Romantic Love Mix",
	url: "https://open.spotify.com/playlist/37i9dQZF1EIeSQj5uvW1La",
	uri: "spotify:playlist:37i9dQZF1EIeSQj5uvW1La",
	embed: "https://open.spotify.com/embed/playlist/37i9dQZF1EIeSQj5uvW1La?utm_source=generator"
};
var closing = [
	"Thank you for being part of my life.",
	"I'm sorry for the times I don't express things properly. I hope you know that I appreciate the little things, the effort, the conversations and the memories we're making.",
	"We started our story on December 2nd.",
	"And on December 16th, we get to make our first movie-date memory.",
	"I have something waiting for you.",
	"Until then, here's a little reminder:",
	"You are appreciated, Claire."
];
function SectionHeading({ index, title, id }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "section-head",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "kicker",
			children: index
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			id,
			children: title
		})]
	});
}
var icons = [
	HandHeart,
	Hourglass,
	MessageCircle,
	BookOpen,
	Flower2,
	Ticket
];
function Appreciation() {
	const [open, setOpen] = (0, import_react.useState)(null);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "section",
		id: "appreciate",
		"aria-labelledby": "appreciate-title",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "section-inner",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
					id: "appreciate-title",
					index: "03  ·  You",
					title: "Things I appreciate about you"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "story-intro",
					children: "Open a card."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "cards",
					children: appreciate.map((item, index) => {
						const Icon = icons[index] ?? Flower2;
						const shown = open === index;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							className: "note-card",
							"aria-pressed": shown,
							onClick: () => setOpen(shown ? null : index),
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "icon-wrap",
									"aria-hidden": "true",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
										size: 20,
										strokeWidth: 1.5
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: item.title }),
								shown ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "note",
									children: item.note
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "hint",
									children: "A short note"
								})
							]
						}, item.title);
					})
				})
			]
		})
	});
}
function pad(value) {
	return value.toString().padStart(2, "0");
}
function readClock(now) {
	const target = new Date(firstDate.year, firstDate.month - 1, firstDate.day);
	const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
	if (today.getTime() > target.getTime()) return {
		phase: "after",
		days: "",
		hours: "",
		minutes: "",
		seconds: "",
		label: "16 December 2026. Our first movie date."
	};
	if (today.getTime() === target.getTime()) return {
		phase: "today",
		days: "",
		hours: "",
		minutes: "",
		seconds: "",
		label: "Today is 16 December. Our first movie date."
	};
	const diff = target.getTime() - now.getTime();
	const days = Math.floor(diff / 864e5);
	const hours = Math.floor(diff % 864e5 / 36e5);
	const minutes = Math.floor(diff % 36e5 / 6e4);
	const seconds = Math.floor(diff % 6e4 / 1e3);
	return {
		phase: "before",
		days: pad(days),
		hours: pad(hours),
		minutes: pad(minutes),
		seconds: pad(seconds),
		label: `${days} days, ${hours} hours and ${minutes} minutes until 16 December 2026`
	};
}
function FirstDate() {
	const [clock, setClock] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		const tick = () => setClock(readClock(/* @__PURE__ */ new Date()));
		tick();
		const id = window.setInterval(tick, 1e3);
		return () => window.clearInterval(id);
	}, []);
	const phase = clock?.phase ?? "before";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "section",
		id: "date",
		"aria-labelledby": "date-title",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "section-inner date-layout",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "date-copy",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "kicker",
						children: "04 · 16 December 2026"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						id: "date-title",
						children: firstDate.heading
					}),
					firstDate.lines.map((line) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "lede",
						children: line
					}, line)),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "date-lockup",
						"aria-hidden": "true",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "16" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							"December",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							"2026"
						] })]
					}),
					phase === "before" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "count",
						role: "group",
						"aria-label": clock?.label ?? "Counting down to 16 December 2026",
						children: [
							["days", clock?.days ?? "—"],
							["hours", clock?.hours ?? "—"],
							["mins", clock?.minutes ?? "—"],
							["secs", clock?.seconds ?? "—"]
						].map(([unit, value]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: value }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: unit })] }, unit))
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "arrived",
						children: clock?.label
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("figure", {
				className: "date-figure",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: "/images/cinema.jpg",
					width: 1400,
					height: 933,
					alt: "Two cinema seats with a paper flower left on the armrest"
				})
			})]
		})
	});
}
var blooms = [
	{
		src: "/images/flower-blush.jpg",
		alt: "Blush paper flower"
	},
	{
		src: "/images/flower-rose.jpg",
		alt: "Dusty rose paper flower"
	},
	{
		src: "/images/flower-cream.jpg",
		alt: "Cream paper flower"
	}
];
function Flowers() {
	const [active, setActive] = (0, import_react.useState)(null);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "section flowers",
		id: "flowers",
		"aria-labelledby": "flowers-title",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "section-inner",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
					id: "flowers-title",
					index: "05  ·  From you",
					title: "Flowers that mean a little more."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "story-intro narrow",
					children: "The thought, the time, and the effort matter to me."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					className: "garden-photo",
					src: "/images/paper-garden.jpg",
					width: 1600,
					height: 900,
					alt: "A small arrangement of handmade paper flowers on linen"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flower-row",
					children: blooms.map((bloom, index) => {
						const pressed = active === index;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "flower-btn",
							"aria-pressed": pressed,
							"aria-label": bloom.alt,
							onClick: () => setActive(pressed ? null : index),
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: bloom.src,
								width: 700,
								height: 700,
								alt: ""
							})
						}, bloom.src);
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "flower-note",
					"aria-live": "polite",
					children: active === null ? "Touch a flower." : flowerNotes[active]
				})
			]
		})
	});
}
var links = [
	{
		href: "#story",
		label: "Our story"
	},
	{
		href: "#letter",
		label: "Letter"
	},
	{
		href: "#appreciate",
		label: "You"
	},
	{
		href: "#date",
		label: "The date"
	},
	{
		href: "#flowers",
		label: "Flowers"
	},
	{
		href: "#playlist",
		label: "Playlist"
	},
	{
		href: "#surprise",
		label: "Last thing"
	}
];
function Header() {
	const [open, setOpen] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (!open) return;
		const onKey = (event) => {
			if (event.key === "Escape") setOpen(false);
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, [open]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: "site-header",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				className: "brand",
				href: "#top",
				children: "For Claire"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
				className: "nav",
				"aria-label": "On this page",
				children: links.map((link) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: link.href,
					children: link.label
				}, link.href))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				className: "menu-toggle",
				"aria-expanded": open,
				"aria-controls": "site-menu",
				onClick: () => setOpen((value) => !value),
				children: open ? "Close" : "Menu"
			}),
			open ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
				id: "site-menu",
				className: "menu-panel",
				"aria-label": "On this page",
				children: links.map((link) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: link.href,
					onClick: () => setOpen(false),
					children: link.label
				}, link.href))
			}) : null
		]
	});
}
function Hero() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "hero",
		id: "top",
		"aria-labelledby": "hero-title",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "hero-copy",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "kicker rise d1",
					children: "A small gift"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
					id: "hero-title",
					className: "rise d2",
					children: [
						"For Claire,",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "with love." })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "lede rise d3",
					children: "A little corner of the internet, made just for you."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "byline rise d3",
					children: "From Kevin"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					className: "btn rise d4",
					href: "#story",
					children: "Open this little surprise"
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("figure", {
			className: "hero-frame rise d2",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: "/images/hero-rose.jpg",
				width: 1100,
				height: 1467,
				alt: "A handmade blush paper rose on cream linen"
			})
		})]
	});
}
function Petals() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "petals",
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "petal" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "petal" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "petal" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "petal" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "petal" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "petal" })
		]
	});
}
function PetalBurst() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "burst",
		"aria-hidden": "true",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {})
		]
	});
}
function Letter() {
	const [open, setOpen] = (0, import_react.useState)(false);
	const sheetRef = (0, import_react.useRef)(null);
	function toggle() {
		const next = !open;
		setOpen(next);
		if (next) window.setTimeout(() => sheetRef.current?.focus(), 250);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "section",
		id: "letter",
		"aria-labelledby": "letter-title",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "section-inner letter-block",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
					id: "letter-title",
					index: "02  ·  For you",
					title: "A letter"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "narrow",
					children: "There are a few things I want you to have in writing."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: `stationery ${open ? "is-open" : ""}`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						className: "envelope-btn",
						"aria-expanded": open,
						"aria-controls": "kevin-letter",
						onClick: toggle,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "env",
							"aria-hidden": "true",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "env-flap" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "env-seal",
								children: "K"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "envelope-cta",
							children: open ? "Fold the letter" : "Open the letter"
						})]
					}), open ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						id: "kevin-letter",
						className: "letter-reveal",
						ref: sheetRef,
						tabIndex: -1,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PetalBurst, {}),
							letter.map((paragraph) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: paragraph }, paragraph)),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "signature",
								children: [
									"With love,",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
									"Kevin ♡"
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								className: "fold",
								onClick: toggle,
								children: "Fold it away"
							})
						]
					}) : null]
				})
			]
		})
	});
}
var tracks = [
	{
		title: "a thousand years",
		artist: "Christina Perri",
		uri: "spotify:track:6lanRgr6wXibZr8KgzXxBl",
		url: "https://open.spotify.com/track/6lanRgr6wXibZr8KgzXxBl",
		durationMs: 285120
	},
	{
		title: "Best Part (feat. H.E.R.)",
		artist: "Daniel Caesar,, H.E.R.",
		uri: "spotify:track:1Q7EgiMOuwDcB0PJC6AzON",
		url: "https://open.spotify.com/track/1Q7EgiMOuwDcB0PJC6AzON",
		durationMs: 209831
	},
	{
		title: "Those Eyes",
		artist: "New West",
		uri: "spotify:track:2psRActEWsTlYYd7EDoyVR",
		url: "https://open.spotify.com/track/2psRActEWsTlYYd7EDoyVR",
		durationMs: 220750
	},
	{
		title: "Until I Found You (with Em Beihold) - Em Beihold Version",
		artist: "Stephen Sanchez,, Em Beihold",
		uri: "spotify:track:18E1LAdiOj79wZqSOYMHE7",
		url: "https://open.spotify.com/track/18E1LAdiOj79wZqSOYMHE7",
		durationMs: 176440
	},
	{
		title: "Ishq Sufiyana (Male)",
		artist: "Vishal-Shekhar,, Kamal Khan",
		uri: "spotify:track:5zcfnScTSFGCHGY1yeXWke",
		url: "https://open.spotify.com/track/5zcfnScTSFGCHGY1yeXWke",
		durationMs: 325257
	},
	{
		title: "Still",
		artist: "KAROL G,, Bruno Mars",
		uri: "spotify:track:1dj1bE6SpLu8jLotrzWsJF",
		url: "https://open.spotify.com/track/1dj1bE6SpLu8jLotrzWsJF",
		durationMs: 220600
	},
	{
		title: "Tum Ho Toh (From \"Saiyaara\")",
		artist: "Vishal Mishra,, Hansika Pareek,, Raj Shekhar",
		uri: "spotify:track:6G8vN5EUtcDxOXOXadF6kp",
		url: "https://open.spotify.com/track/6G8vN5EUtcDxOXOXadF6kp",
		durationMs: 318217
	},
	{
		title: "Something About You",
		artist: "Eyedress,, Dent May",
		uri: "spotify:track:3oNQ6NkihVzQkV5qhk2Pbe",
		url: "https://open.spotify.com/track/3oNQ6NkihVzQkV5qhk2Pbe",
		durationMs: 153312
	},
	{
		title: "Khat",
		artist: "Navjot Ahuja",
		uri: "spotify:track:3gixnmepHSsyAuho34rprN",
		url: "https://open.spotify.com/track/3gixnmepHSsyAuho34rprN",
		durationMs: 296222
	},
	{
		title: "I Wanna Be Yours",
		artist: "Arctic Monkeys",
		uri: "spotify:track:5XeFesFbtLpXzIVDNQP22n",
		url: "https://open.spotify.com/track/5XeFesFbtLpXzIVDNQP22n",
		durationMs: 183956
	},
	{
		title: "Desde Que Te Tengo",
		artist: "Carín León",
		uri: "spotify:track:27aIkG6qb03S40uNAorXkM",
		url: "https://open.spotify.com/track/27aIkG6qb03S40uNAorXkM",
		durationMs: 226666
	},
	{
		title: "Tera Naam Doon (From \"Entertainment\")",
		artist: "Sachin-Jigar,, Atif Aslam,, Shalmali Kholgade,, Priya Saraiya",
		uri: "spotify:track:6p358EIjLEoDZI5vu99k6N",
		url: "https://open.spotify.com/track/6p358EIjLEoDZI5vu99k6N",
		durationMs: 283868
	},
	{
		title: "De Love",
		artist: "1Kilo",
		uri: "spotify:track:24yhU1uQVX0u5Rvc0gProL",
		url: "https://open.spotify.com/track/24yhU1uQVX0u5Rvc0gProL",
		durationMs: 187421
	},
	{
		title: "Nothing's Gonna Change My Love for You",
		artist: "George Benson",
		uri: "spotify:track:0vB4Vd6PtkJSEnWsmqATnZ",
		url: "https://open.spotify.com/track/0vB4Vd6PtkJSEnWsmqATnZ",
		durationMs: 242678
	},
	{
		title: "O Rangrez",
		artist: "Shankar-Ehsaan-Loy,, Shreya Ghoshal,, Javed Bashir,, Yusuf Mohammed,, Vajid Ali",
		uri: "spotify:track:5JCDVLwteSXuwVqjCa7SwH",
		url: "https://open.spotify.com/track/5JCDVLwteSXuwVqjCa7SwH",
		durationMs: 384761
	},
	{
		title: "Fakira",
		artist: "Vishal-Shekhar,, Sanam Puri,, Neeti Mohan",
		uri: "spotify:track:6zfKeRGBzsk6EnJnpoDd6I",
		url: "https://open.spotify.com/track/6zfKeRGBzsk6EnJnpoDd6I",
		durationMs: 288019
	},
	{
		title: "Humsafar (From \"Badrinath Ki Dulhania\")",
		artist: "Akhil Sachdeva,, Mansheel Gujral",
		uri: "spotify:track:7aE1lfskJLMHQnzCCP1zsV",
		url: "https://open.spotify.com/track/7aE1lfskJLMHQnzCCP1zsV",
		durationMs: 268463
	},
	{
		title: "Churai Janda Eh",
		artist: "Jassie Gill",
		uri: "spotify:track:7LsDlVM8bResEZ0aR2P5IN",
		url: "https://open.spotify.com/track/7LsDlVM8bResEZ0aR2P5IN",
		durationMs: 255371
	},
	{
		title: "Glue Song",
		artist: "beabadoobee",
		uri: "spotify:track:3iBgrkexCzVuPy4O9vx7Mf",
		url: "https://open.spotify.com/track/3iBgrkexCzVuPy4O9vx7Mf",
		durationMs: 135066
	},
	{
		title: "Ordinary",
		artist: "Alex Warren",
		uri: "spotify:track:2RkZ5LkEzeHGRsmDqKwmaJ",
		url: "https://open.spotify.com/track/2RkZ5LkEzeHGRsmDqKwmaJ",
		durationMs: 186964
	},
	{
		title: "Ishqa Ve",
		artist: "Zeeshan Ali,, Yuvraj Tung,, Sandeep Aulakh,, Honey Dhillon",
		uri: "spotify:track:0febwTwLDSZzrt46i1RBF5",
		url: "https://open.spotify.com/track/0febwTwLDSZzrt46i1RBF5",
		durationMs: 207102
	},
	{
		title: "Una y Otra Vez",
		artist: "Manuel Medrano",
		uri: "spotify:track:0bK3jxkbq5cDKWr68KtO8G",
		url: "https://open.spotify.com/track/0bK3jxkbq5cDKWr68KtO8G",
		durationMs: 190605
	},
	{
		title: "Amor de Fim de Noite",
		artist: "Orochi,, Papatinho",
		uri: "spotify:track:1Nmcs8zk7LfcvHRgLtTM5J",
		url: "https://open.spotify.com/track/1Nmcs8zk7LfcvHRgLtTM5J",
		durationMs: 221142
	},
	{
		title: "Dunia Yang Nanti",
		artist: "Raim Laode",
		uri: "spotify:track:1sVQuuvFDKu6vklPVeiUXT",
		url: "https://open.spotify.com/track/1sVQuuvFDKu6vklPVeiUXT",
		durationMs: 202100
	},
	{
		title: "Lovers Rock",
		artist: "TV Girl",
		uri: "spotify:track:6dBUzqjtbnIa1TwYbyw5CM",
		url: "https://open.spotify.com/track/6dBUzqjtbnIa1TwYbyw5CM",
		durationMs: 213920
	},
	{
		title: "Risk It All",
		artist: "Bruno Mars",
		uri: "spotify:track:5y2ijHECwFYWqcAHKTZgzD",
		url: "https://open.spotify.com/track/5y2ijHECwFYWqcAHKTZgzD",
		durationMs: 204068
	},
	{
		title: "Tera Rastaa Chhodoon Na",
		artist: "Vishal-Shekhar,, Amitabh Bhattacharya,, Anusha Mani",
		uri: "spotify:track:3zm4wlfbYW9p4mzK8rMIB8",
		url: "https://open.spotify.com/track/3zm4wlfbYW9p4mzK8rMIB8",
		durationMs: 252963
	},
	{
		title: "Forever and Ever and Always",
		artist: "Ryan Mack",
		uri: "spotify:track:5LkELYe47Ziiqw6WsFlhuW",
		url: "https://open.spotify.com/track/5LkELYe47Ziiqw6WsFlhuW",
		durationMs: 140038
	},
	{
		title: "Maine Khud Ko",
		artist: "Mustafa Zahid",
		uri: "spotify:track:05REArTDZQd59A9Y4XC0Aq",
		url: "https://open.spotify.com/track/05REArTDZQd59A9Y4XC0Aq",
		durationMs: 329072
	},
	{
		title: "Unchained Melody",
		artist: "The Righteous Brothers",
		uri: "spotify:track:2qhASBzpbFhPRtrnZ5lLnz",
		url: "https://open.spotify.com/track/2qhASBzpbFhPRtrnZ5lLnz",
		durationMs: 218013
	},
	{
		title: "Saudebazi (Encore)",
		artist: "Pritam,, Javed Ali",
		uri: "spotify:track:1tPPINau3vBP8Q89JTn0ER",
		url: "https://open.spotify.com/track/1tPPINau3vBP8Q89JTn0ER",
		durationMs: 354862
	},
	{
		title: "I Think They Call This Love",
		artist: "Elliot James Reay",
		uri: "spotify:track:4oHQ8n9OKQ3599e8noCrDX",
		url: "https://open.spotify.com/track/4oHQ8n9OKQ3599e8noCrDX",
		durationMs: 193573
	},
	{
		title: "The First Time",
		artist: "Damiano David",
		uri: "spotify:track:2t4RCWbICUqhPKVQeA7VPq",
		url: "https://open.spotify.com/track/2t4RCWbICUqhPKVQeA7VPq",
		durationMs: 218266
	},
	{
		title: "Dooron Dooron",
		artist: "Paresh Pahuja,, Shiv Tandan,, Meghdeep Bose",
		uri: "spotify:track:0q5e5KtUOhYQujmhLP0pKd",
		url: "https://open.spotify.com/track/0q5e5KtUOhYQujmhLP0pKd",
		durationMs: 215946
	},
	{
		title: "Beso",
		artist: "Jósean Log",
		uri: "spotify:track:4PpuZIMmeng6qPicveSI22",
		url: "https://open.spotify.com/track/4PpuZIMmeng6qPicveSI22",
		durationMs: 211021
	},
	{
		title: "this is how you fall in love",
		artist: "Jeremy Zucker,, Chelsea Cutler",
		uri: "spotify:track:1aEsTgCsv8nOjEgyEoRCpS",
		url: "https://open.spotify.com/track/1aEsTgCsv8nOjEgyEoRCpS",
		durationMs: 174586
	},
	{
		title: "Die With A Smile",
		artist: "Lady Gaga,, Bruno Mars",
		uri: "spotify:track:7so0lgd0zP2Sbgs2d7a1SZ",
		url: "https://open.spotify.com/track/7so0lgd0zP2Sbgs2d7a1SZ",
		durationMs: 251667
	},
	{
		title: "Saibo",
		artist: "Sachin-Jigar,, Shreya Ghoshal,, Tochi Raina",
		uri: "spotify:track:2dDHtDrDaxTB7QR6EoCSne",
		url: "https://open.spotify.com/track/2dDHtDrDaxTB7QR6EoCSne",
		durationMs: 195253
	},
	{
		title: "That Part",
		artist: "Lauren Spencer Smith",
		uri: "spotify:track:7ggnnK9KC8ZKhahPdnY0c3",
		url: "https://open.spotify.com/track/7ggnnK9KC8ZKhahPdnY0c3",
		durationMs: 174050
	},
	{
		title: "Tera Fitoor",
		artist: "Arijit Singh,, Himesh Reshammiya,, Kumaar",
		uri: "spotify:track:1YMLgvsQdE27r30q0fsLeV",
		url: "https://open.spotify.com/track/1YMLgvsQdE27r30q0fsLeV",
		durationMs: 31e4
	},
	{
		title: "Khuda Bhi",
		artist: "Tony Kakkar,, Mohit Chauhan,, Manoj Muntashir",
		uri: "spotify:track:0ZDIbqhCCa0i3j5WDZioEP",
		url: "https://open.spotify.com/track/0ZDIbqhCCa0i3j5WDZioEP",
		durationMs: 300419
	},
	{
		title: "Dhoonde Akhiyaan - From \"Jabariya Jodi\"",
		artist: "Yasser Desai,, Altamash Faridi,, Rashmi Virag",
		uri: "spotify:track:0LWvXKwhanlGMrTcWd5zTe",
		url: "https://open.spotify.com/track/0LWvXKwhanlGMrTcWd5zTe",
		durationMs: 275399
	},
	{
		title: "Foi assim",
		artist: "Sotam,, Rob,, Pulim",
		uri: "spotify:track:6fPALIGFkjmlHKuiiZLRl6",
		url: "https://open.spotify.com/track/6fPALIGFkjmlHKuiiZLRl6",
		durationMs: 147214
	},
	{
		title: "So Easy (To Fall In Love)",
		artist: "Olivia Dean",
		uri: "spotify:track:6sGIMrtIzQjdzNndVxe397",
		url: "https://open.spotify.com/track/6sGIMrtIzQjdzNndVxe397",
		durationMs: 169e3
	},
	{
		title: "Rishte Naate - From \"De Dana Dan\"",
		artist: "Rahat Fateh Ali Khan,, Suzanne D'Mello",
		uri: "spotify:track:6alUOXeJ3T6vi8dkN8QSbi",
		url: "https://open.spotify.com/track/6alUOXeJ3T6vi8dkN8QSbi",
		durationMs: 274586
	},
	{
		title: "Ceritanya Jatuh Cinta",
		artist: "Aku Jeje",
		uri: "spotify:track:0f9J5rMcMhCQiPGSJHvr7G",
		url: "https://open.spotify.com/track/0f9J5rMcMhCQiPGSJHvr7G",
		durationMs: 186570
	},
	{
		title: "Stuck",
		artist: "LANY",
		uri: "spotify:track:0GfWxo8gFJKgQ96tBrq3qo",
		url: "https://open.spotify.com/track/0GfWxo8gFJKgQ96tBrq3qo",
		durationMs: 183803
	},
	{
		title: "Terpukau",
		artist: "Astrid",
		uri: "spotify:track:0irPA8LmsoQYkqE5I7v3aj",
		url: "https://open.spotify.com/track/0irPA8LmsoQYkqE5I7v3aj",
		durationMs: 252093
	},
	{
		title: "Una Canción de Amor para La Pulga",
		artist: "Camilo",
		uri: "spotify:track:773PYkiPCYQOYIXeaROEyv",
		url: "https://open.spotify.com/track/773PYkiPCYQOYIXeaROEyv",
		durationMs: 170301
	},
	{
		title: "Kinna Sona",
		artist: "Sunil Kamath,, Mithoon,, Amitabh Varma",
		uri: "spotify:track:2gXZp1zDDA5bnPsLwrSMRj",
		url: "https://open.spotify.com/track/2gXZp1zDDA5bnPsLwrSMRj",
		durationMs: 303755
	}
];
var apiPromise = null;
function loadSpotify() {
	if (!apiPromise) {
		apiPromise = new Promise((resolve, reject) => {
			const timer = window.setTimeout(() => reject(/* @__PURE__ */ new Error("Spotify took too long")), 9e3);
			window.onSpotifyIframeApiReady = (api) => {
				window.clearTimeout(timer);
				resolve(api);
			};
			const script = document.createElement("script");
			script.src = "https://open.spotify.com/embed/iframe-api/v1";
			script.async = true;
			script.dataset.spotifyApi = "true";
			script.onerror = () => {
				window.clearTimeout(timer);
				reject(/* @__PURE__ */ new Error("Spotify script failed"));
			};
			document.body.appendChild(script);
		});
		apiPromise.catch(() => {
			apiPromise = null;
		});
	}
	return apiPromise;
}
function formatSeconds(total) {
	const safe = Math.max(0, Math.floor(total));
	return `${Math.floor(safe / 60)}:${(safe % 60).toString().padStart(2, "0")}`;
}
function formatMs(ms) {
	return formatSeconds(Math.round(ms / 1e3));
}
var bridge = {
	onController: (_controller) => {},
	onFallback: () => {}
};
var EmbedHost = (0, import_react.memo)(function EmbedHost() {
	const hostRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		if (!hostRef.current) return;
		let dead = false;
		let controller = null;
		loadSpotify().then((api) => {
			if (dead || !hostRef.current) return;
			api.createController(hostRef.current, {
				uri: playlistMeta.uri,
				width: "100%",
				height: 152
			}, (created) => {
				if (dead) {
					created.destroy();
					return;
				}
				controller = created;
				bridge.onController(created);
			});
		}).catch(() => {
			if (dead || !hostRef.current) return;
			hostRef.current.innerHTML = `<iframe title="Hopeless Romantic Love Mix on Spotify" src="${playlistMeta.embed}" width="100%" height="380" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>`;
			bridge.onFallback();
		});
		return () => {
			dead = true;
			controller?.destroy();
		};
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		ref: hostRef,
		className: "embed-host"
	});
});
function Playlist() {
	const controllerRef = (0, import_react.useRef)(null);
	const [ready, setReady] = (0, import_react.useState)(false);
	const [fallback, setFallback] = (0, import_react.useState)(false);
	const [index, setIndex] = (0, import_react.useState)(0);
	const [playing, setPlaying] = (0, import_react.useState)(false);
	const [position, setPosition] = (0, import_react.useState)(0);
	const [duration, setDuration] = (0, import_react.useState)(0);
	const song = tracks[index] ?? tracks[0];
	function onPlayback(data) {
		if (typeof data.isPaused === "boolean") setPlaying(!data.isPaused);
		const unit = (data.duration ?? 0) > 1e3 || (data.position ?? 0) > 1e3 ? 1e3 : 1;
		const nextDuration = Math.max(0, (data.duration ?? 0) / unit);
		const nextPosition = Math.max(0, (data.position ?? 0) / unit);
		if (nextDuration > 0) setDuration(nextDuration);
		setPosition(nextPosition);
		if (data.playingURI) {
			const found = tracks.findIndex((track) => data.playingURI?.includes(track.uri.split(":")[2] ?? ""));
			if (found >= 0) setIndex(found);
		}
	}
	bridge.onController = (controller) => {
		controllerRef.current = controller;
		controller.addListener("playback_update", (event) => {
			if (event.data) onPlayback(event.data);
		});
		setReady(true);
	};
	bridge.onFallback = () => setFallback(true);
	function playTrack(nextIndex) {
		const track = tracks[nextIndex];
		const controller = controllerRef.current;
		if (!track) return;
		setIndex(nextIndex);
		setPosition(0);
		if (!controller) {
			if (fallback) window.open(track.url, "_blank", "noopener,noreferrer");
			return;
		}
		controller.loadUri(track.uri);
		window.setTimeout(() => controller.play(), 180);
		setPlaying(true);
	}
	function toggle() {
		const controller = controllerRef.current;
		if (!controller || !song) return;
		if (playing) {
			controller.pause();
			setPlaying(false);
			return;
		}
		controller.loadUri(song.uri);
		controller.play();
		setPlaying(true);
	}
	function seek(value) {
		controllerRef.current?.seek(value);
		setPosition(value);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "section",
		id: "playlist",
		"aria-labelledby": "playlist-title",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "section-inner",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
					id: "playlist-title",
					index: "06  ·  Listen",
					title: "A little soundtrack for us."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "story-intro narrow",
					children: [playlistMeta.title, ". Press play and it starts here, through Spotify. Pick any song below."]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "player-card",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "now",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: `disc ${playing ? "is-on" : ""}`,
								"aria-hidden": "true",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
									src: "/images/album-cover.jpg",
									width: 900,
									height: 900,
									alt: ""
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "kicker",
									children: "Now"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: song?.title }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "artist",
									children: song?.artist
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "transport",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											"aria-label": "Previous song",
											disabled: !ready,
											onClick: () => playTrack((index - 1 + tracks.length) % tracks.length),
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SkipBack, { size: 18 })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											className: "play-main",
											"aria-label": playing ? "Pause" : "Play",
											disabled: !ready,
											onClick: toggle,
											children: playing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, { size: 20 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { size: 20 })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											"aria-label": "Next song",
											disabled: !ready,
											onClick: () => playTrack((index + 1) % tracks.length),
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SkipForward, { size: 18 })
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "times",
									"aria-hidden": "true",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: formatSeconds(position) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: duration > 0 ? formatSeconds(duration) : song ? formatMs(song.durationMs) : "0:00" })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									className: "seek",
									type: "range",
									min: 0,
									max: Math.max(duration, 1),
									step: 1,
									value: Math.min(position, Math.max(duration, 1)),
									"aria-label": "Seek in the current song",
									disabled: !ready || duration <= 0,
									onChange: (event) => seek(Number(event.target.value))
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									className: "spotify-link",
									href: playlistMeta.url,
									target: "_blank",
									rel: "noreferrer",
									children: "Open the playlist in Spotify"
								})
							] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmbedHost, {}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
							className: "track-list",
							"aria-label": "Songs in the playlist",
							children: tracks.map((track, trackIndex) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrackRow, {
								track,
								current: trackIndex === index,
								disabled: !ready && !fallback,
								onPlay: () => playTrack(trackIndex)
							}) }, track.uri))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "player-note",
							children: fallback ? "The player below is Spotify itself. Use its play button, or open a song in Spotify." : ready ? "If a song only previews, open it in Spotify to hear the full track." : "Opening the player…"
						})
					]
				})
			]
		})
	});
}
function TrackRow({ track, current, disabled, onPlay }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `track ${current ? "is-current" : ""}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: onPlay,
				disabled,
				"aria-current": current ? "true" : void 0,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: track.title }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: track.artist })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "dur",
				children: formatMs(track.durationMs)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				className: "track-out",
				href: track.url,
				target: "_blank",
				rel: "noreferrer",
				children: "Spotify"
			})
		]
	});
}
function Surprise() {
	const [open, setOpen] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "section",
		id: "surprise",
		"aria-labelledby": "surprise-title",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "section-inner gift-wrap",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				id: "surprise-title",
				className: "sr-only",
				children: "One last thing"
			}), !open ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				className: "gift-btn",
				onClick: () => setOpen(true),
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "gift",
					"aria-hidden": "true",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "gift-lid",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "bow" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "lid-ribbon" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "gift-box",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "ribbon-v" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "ribbon-h" })]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "gift-label",
					children: "One last thing, Claire..."
				})]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: `gift-wrap is-open`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "gift",
					"aria-hidden": "true",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "gift-lid",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "bow" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "lid-ribbon" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "gift-box",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "ribbon-v" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "ribbon-h" })]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "final-note",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PetalBurst, {}),
						closing.map((line) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: line.startsWith("You are appreciated") ? "remember" : void 0,
							children: line
						}, line)),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "signature",
							children: [
								"With love,",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
								"Kevin ♡"
							]
						})
					]
				})]
			})]
		})
	});
}
function Timeline() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "section",
		id: "story",
		"aria-labelledby": "story-title",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "section-inner",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
					id: "story-title",
					index: "01  ·  Us",
					title: "Our little story"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "story-intro",
					children: "So far, most of this has happened through a screen. That still counts."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
					className: "timeline",
					children: story.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "milestone",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "when",
								children: item.when
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: item.title }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: item.body })
						]
					}, item.title))
				})
			]
		})
	});
}
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
			className: "skip",
			href: "#story",
			children: "Skip to our story"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Petals, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hero, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Timeline, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Letter, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Appreciation, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FirstDate, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Flowers, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Playlist, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Surprise, {})
		] }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
			className: "footer",
			children: "Made for Claire, by Kevin."
		})
	] });
}
//#endregion
export { Home as component };
