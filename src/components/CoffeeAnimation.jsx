import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowUpRight } from "lucide-react";

import "./CoffeeAnimation.css";

gsap.registerPlugin(ScrollTrigger);

const FRAME_COUNT = 360;
const MOBILE_FRAME_STEP = 3;
const MOBILE_FRAME_COUNT = 120;

const stages = [
    {
        id: "home",
        number: "01",
        label: "THE ORIGIN",
        title: "Let Coffee Take Shape.",
        description:
            "An extraordinary journey from carefully selected beans to unforgettable moments.",
        button: "Discover the Experience",
        link: "#transformation",
    },
    {
        id: "transformation",
        number: "02",
        label: "THE TRANSFORMATION",
        title: "Crafted to Perfection.",
        description:
            "Every drop reveals the richness, depth and character of exceptional coffee.",
        button: "Discover the Craft",
        link: "#pouring",
    },
    {
        id: "pouring",
        number: "03",
        label: "THE ART OF POURING",
        title: "A Moment of Pure Indulgence.",
        description:
            "Where precision meets passion, creating a truly remarkable experience.",
        button: "The Perfect Cup",
        link: "#perfect-cup",
    },
    {
        id: "perfect-cup",
        number: "04",
        label: "THE PERFECT CUP",
        title: "Perfection in Every Sip.",
        description:
            "More than coffee. A ritual worth slowing down for.",
        button: "Explore Our Menu",
        link: "#menu",
    },
];


export default function CoffeeAnimation() {
    const wrapperRef = useRef(null);
    const sceneRef = useRef(null);
    const canvasRef = useRef(null);
    const progressRef = useRef(null);
    const numberRef = useRef(null);

    useEffect(() => {
        const wrapper = wrapperRef.current;
        const scene = sceneRef.current;
        const canvas = canvasRef.current;
        const ctx = canvas?.getContext("2d", {
            alpha: false,
            desynchronized: true
        });
        if (!wrapper || !scene || !ctx) return;

        const sections = [...wrapper.querySelectorAll(".coffee-chapter")];
        const mobileCopies = [...wrapper.querySelectorAll(".coffee-mobile-stage")];
        const mm = gsap.matchMedia();
        const frames = new Map();
        let mobile = false;
        let disposed = false;
        let generation = 0;
        let pending = 0;
        let lastFrame = -1;
        let wanted = 0;
        let scrollRequest = 0;
        let scrollDirection = 1;
        let previousWanted = 0;
        let lastStage = -1;

        
function loadFrame(index) {
    if (
        index < 0 ||
        index >= FRAME_COUNT ||
        frames.has(index)
    ) return;

    const image = new Image();
    image.decoding = "async";

    const entry = {
        image,
        ready: false,
        pending: true
    };

    const token = generation;

    frames.set(index, entry);
    pending++;

    image.onload = () => {
        if (disposed || token !== generation) return;
        if (!entry.pending) return;

        entry.pending = false;
        pending--;

        entry.ready = true;
        render();
    };

    image.onerror = () => {
        if (disposed || token !== generation) return;
        if (!entry.pending) return;

        entry.pending = false;
        pending--;

        frames.delete(index);
    };

    image.src = `/frames/frame-${String(index + 1).padStart(4, "0")}.webp`;
}

function prepareFrames() {
    if (!mobile) return;

    for (const [index, entry] of frames) {
        if (
            Math.abs(index - wanted) > 18 &&
            entry.ready
        ) {
            frames.delete(index);
        }
    }

    if (pending < 4) {
        loadFrame(wanted);
    }

    for (let offset = 1; offset <= 5; offset++) {
        if (pending >= 4) break;

        loadFrame(
            wanted + offset * MOBILE_FRAME_STEP * scrollDirection
        );
    }

    for (let offset = 1; offset <= 2; offset++) {
        if (pending >= 4) break;

        loadFrame(
            wanted - offset * MOBILE_FRAME_STEP * scrollDirection
        );
    }
}
        function render() {
            if (disposed) return;
            prepareFrames();
            let index = wanted;
            if (!frames.get(index)?.ready) {
                let closest = Infinity;
                for (const [i, entry] of frames) {
                    if (entry.ready && Math.abs(i - wanted) < closest) {
                        index = i;
                        closest = Math.abs(i - wanted);
                    }
                }
                if (!frames.get(index)?.ready) return;
            }
            if (lastFrame === index || !canvas.width || !canvas.height) return;
            const image = frames.get(index).image;
            const W = canvas.width;
            const H = canvas.height;
            const iw = image.naturalWidth;
            const ih = image.naturalHeight;
            const progress = index / (FRAME_COUNT - 1);
            const zoom = 1.08 + 0.06 * Math.exp(-Math.pow((progress - 0.33) / 0.18, 2));

            ctx.clearRect(0, 0, W, H);

            if (!mobile) {
                const scale = Math.max(W / iw, H / ih) * zoom;
                const width = iw * scale;
                const height = ih * scale;
                ctx.drawImage(image, (W - width) / 2, (H - height) / 2, width, height);
            
            } else {
                const focus = [0.66, 0.67, 0.65, 0.63];
                const phase = progress * 3;
                const left = Math.min(2, Math.floor(phase));
                const mix = phase - left;
                const t = mix * mix * (3 - 2 * mix);

                const center =
                    focus[left] +
                    (focus[left + 1] - focus[left]) * t;

                const scale = Math.max(W / iw, H / ih);

                const width = iw * scale;
                const height = ih * scale;

                const x = Math.max(
                    W - width,
                    Math.min(0, W / 2 - width * center)
                );

                const y = (H - height) / 2;

                ctx.drawImage(image, x, y, width, height);
            }

            lastFrame = index;
        }

        function resizeCanvas() {
            const width = Math.round(canvas.clientWidth);
            const height = Math.round(canvas.clientHeight);
            if (canvas.width !== width || canvas.height !== height) {
                canvas.width = width;
                canvas.height = height;
                lastFrame = -1;
            }
            render();
        }

        
function updateProgress(progress) {
    const p = Math.max(0, Math.min(1, progress));

    const nextWanted = mobile
        ? Math.round(p * (MOBILE_FRAME_COUNT - 1)) * MOBILE_FRAME_STEP
        : Math.round(p * (FRAME_COUNT - 1));

    if (mobile && nextWanted !== previousWanted) {
        scrollDirection = nextWanted > previousWanted ? 1 : -1;
        previousWanted = nextWanted;
    }

    wanted = nextWanted;

    if (progressRef.current) {
        progressRef.current.style.width = `${p * 100}%`;
    }

    const position = p * (stages.length - 1);
    const stage = Math.round(position);

    if (stage !== lastStage) {
        lastStage = stage;

        if (numberRef.current) {
            numberRef.current.textContent = stages[stage].number;
        }

        if (mobile) {
            mobileCopies.forEach((copy, i) => {
                const active = i === stage;
                copy.dataset.active = String(active);
                copy.inert = !active;
            });
        }
    }

    render();
}


        function resetFrames() {
    generation++;
    pending = 0;

    frames.forEach(({ image }) => {
        image.onload = null;
        image.onerror = null;
    });

    frames.clear();

    lastFrame = -1;
    lastStage = -1;
    previousWanted = 0;
    scrollDirection = 1;
}

        function syncMobileScroll() {
            scrollRequest = 0;
            const distance = Math.max(1, wrapper.offsetHeight - scene.offsetHeight);
            updateProgress(-wrapper.getBoundingClientRect().top / distance);
        }

        function queueMobileScroll() {
            if (scrollRequest) return;
            scrollRequest = requestAnimationFrame(syncMobileScroll);
        }

        function setup(isMobile) {
            mobile = isMobile;
            resetFrames();
            wanted = 0;
            resizeCanvas();

            if (isMobile) {
                window.addEventListener("scroll", queueMobileScroll, { passive: true });
                window.addEventListener("resize", queueMobileScroll);
                syncMobileScroll();
                return () => {
                    window.removeEventListener("scroll", queueMobileScroll);
                    window.removeEventListener("resize", queueMobileScroll);
                    cancelAnimationFrame(scrollRequest);
                    scrollRequest = 0;
                    sections.forEach((section) => {
                        section.querySelector(".chapter-content").style.removeProperty("opacity");
                    });
                    resetFrames();
                };
            }

            for (let i = 0; i < FRAME_COUNT; i++) loadFrame(i);
            const state = { progress: 0 };
            gsap.to(state, {
                progress: 1,
                ease: "none",
                onUpdate: () => updateProgress(state.progress),
                scrollTrigger: {
                    trigger: wrapper,
                    start: "top top",
                    end: "bottom bottom",
                    scrub: 0.5,
                    invalidateOnRefresh: true,
                    onRefresh: resizeCanvas,
                },
            });

            sections.forEach((section, index) => {
                const content = section.querySelector(".chapter-content");
                if (index !== 0) {
                    gsap.fromTo(content, { opacity: 0, y: 80, filter: "blur(8px)" }, {
                        opacity: 1, y: 0, filter: "blur(0px)", ease: "none",
                        scrollTrigger: { trigger: section, start: "top 95%", end: "top 35%", scrub: true },
                    });
                }
                if (index !== sections.length - 1) {
                    gsap.to(content, {
                        opacity: 0, ease: "none",
                        scrollTrigger: { trigger: section, start: "bottom 65%", end: "bottom 20%", scrub: true },
                    });
                }
            });

            updateProgress(state.progress);
            return () => resetFrames();
        }

        mm.add("(min-width: 769px)", () => setup(false));
        mm.add("(max-width: 768px)", () => setup(true));

        const observer = new ResizeObserver(resizeCanvas);
        observer.observe(canvas);
        window.addEventListener("resize", resizeCanvas);
        const refresh = requestAnimationFrame(() => ScrollTrigger.refresh());

        return () => {
            disposed = true;
            cancelAnimationFrame(refresh);
            observer.disconnect();
            window.removeEventListener("resize", resizeCanvas);
            mm.revert();
            resetFrames();
        };
    }, []);

    function chapterContent(stage, index) {
        const Heading = index === 0 ? "h1" : "h2";
        return (
            <>
                <div className="flex items-center gap-4 mb-7">
                    <span className="w-10 h-px bg-[#926343]" />
                    <span className="text-xs tracking-[0.3em] text-[#926343] font-semibold">
                        {stage.number} — {stage.label}
                    </span>
                </div>
                <Heading className="chapter-title">{stage.title}</Heading>
                <p className="chapter-description">{stage.description}</p>
                <a href={stage.link} className="coffee-button inline-flex items-center gap-6 mt-9 rounded-full bg-[#2D1B12] text-[#F5E5D8] px-7 py-4">
                    {stage.button}<ArrowUpRight size={20} />
                </a>
            </>
        );
    }

    return (
        <div ref={wrapperRef} className="coffee-experience">
            <div className="coffee-backdrop">
                <div ref={sceneRef} className="coffee-sticky">
                    <canvas ref={canvasRef} className="coffee-canvas" aria-hidden="true" />

                    <div className="coffee-mobile-copy">
                        {stages.map((stage, index) => (
                            <div key={stage.id} className="coffee-mobile-stage" data-active={index === 0 ? "true" : "false"} >
                                {chapterContent(stage, index)}
                            </div>
                        ))}
                    </div>
                    <div className="coffee-progress">
                        
                        <div className="flex justify-between mb-3 text-xs tracking-widest">
                            <span ref={numberRef}>01</span><span className="opacity-50">04</span>
                        </div>
                        <div className="w-32 md:w-44 h-[2px] bg-[#2D1B12]/20">
                            <div ref={progressRef} className="h-full bg-[#2D1B12]" style={{ width: "0%" }} />
                        </div>
                    </div>
                </div>
            </div>

            <div className="coffee-chapters">
                {stages.map((stage, index) => (
                    <section id={stage.id} key={stage.id} className="coffee-chapter">
                        <div className="chapter-content">
                            {chapterContent(stage, index)}
                        </div>
                        {index === 0 && (
                            <a href="#transformation" className="chapter-scroll">
                                <div className="scroll-indicator w-10 h-10 rounded-full border border-[#795A47] flex items-center justify-center">
                                    <ArrowDown size={17} />
                                </div>
                                <span className="text-[10px] tracking-[0.2em]">SCROLL TO DISCOVER</span>
                            </a>
                        )}
                    </section>
                ))}
            </div>
        </div>
    );
}
