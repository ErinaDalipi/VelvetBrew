import { useEffect, useRef } from "react";
import { ArrowUpRight, Coffee, Flame, Sprout } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const principles = [
    {
        number: "01",
        icon: Sprout,
        title: "Selected Beans",
        description:
            "Exceptional coffee begins with carefully selected beans.",
    },
    {
        number: "02",
        icon: Flame,
        title: "Careful Roasting",
        description:
            "Bringing out the richness and character of every bean.",
    },
    {
        number: "03",
        icon: Coffee,
        title: "Perfect Brewing",
        description:
            "Crafted with precision, served with passion.",
    },
];

export default function OurStory() {
    const sectionRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {

            gsap.utils.toArray(".story-reveal").forEach((element) => {
                gsap.from(element, {
                    opacity: 0,
                    y: 65,
                    duration: 1.3,
                    ease: "power3.out",

                    scrollTrigger: {
                        trigger: element,
                        start: "top 85%",
                        once: true,
                    },
                });
            });

            // Image parallax

            gsap.utils.toArray(".story-image").forEach((image) => {
                gsap.fromTo(
                    image,
                    { yPercent: -8 },
                    {
                        yPercent: 8,
                        ease: "none",

                        scrollTrigger: {
                            trigger: image.parentElement,
                            start: "top bottom",
                            end: "bottom top",
                            scrub: true,
                        },
                    }
                );
            });

            // Principles animation

            gsap.from(".story-principle", {
                opacity: 0,
                y: 50,
                stagger: 0.18,
                duration: 1,
                ease: "power3.out",

                scrollTrigger: {
                    trigger: ".story-principles",
                    start: "top 85%",
                    once: true,
                },
            });

        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section id="story" ref={sectionRef} className="our-story" >
            <div className="story-topline story-reveal">
                <span>VELVET BREW / OUR STORY</span>
                <span>EST. 2026</span>
            </div>

            {/* First chapter */}

            <div className="story-layout">
                <div className="story-text story-reveal">

                    <span className="story-eyebrow">
                        01 — BEYOND THE BEAN
                    </span>

                    <h2> Good coffee. <br />Beautiful<br /><em>moments.</em></h2>
                    <p>
                        Coffee is more than a drink. It is the quiet
                        beginning of a morning, the warmth of a
                        conversation, and the little moments that
                        make life extraordinary.
                    </p>

                    <p>
                        At Velvet Brew, we believe every cup deserves
                        attention, intention and a touch of artistry.
                    </p>

                    <a href="#craft" className="story-link">
                        Discover our philosophy
                        <ArrowUpRight size={20} />
                    </a>

                </div>

                <div className="story-image-wrapper">

                    <img src="/images/story/OurStory.jpg" alt="Carefully roasted coffee beans" className="story-image" loading="lazy"/>

                    <span className="story-image-label">
                        THE ORIGIN OF FLAVOUR
                    </span>

                </div>

            </div>

            {/* Second chapter */}

            <div id="craft" className="story-layout story-reverse">

                <div className="story-image-wrapper">

                    <img src="/images/story/coffee-craft.jpg" alt="Barista carefully preparing coffee" className="story-image" loading="lazy"  />

                    <span className="story-image-label">
                        THE BEAUTY OF THE PROCESS
                    </span>

                </div>

                <div className="story-text story-reveal">

                    <span className="story-eyebrow">
                        02 — THE CRAFT
                    </span>

                    <h2> Made with <br /> <em>intention.</em></h2>

                    <p>
                        From the first carefully selected bean
                        to the final pour, every detail matters.
                    </p>

                    <p>
                        A little patience. A lot of passion.
                        An extraordinary cup.
                    </p>

                    <a href="#menu" className="story-link">
                        Explore our collection
                        <ArrowUpRight size={20} />
                    </a>

                </div>

            </div>

            {/* Philosophy */}

            <div className="story-principles">

                {principles.map((item) => {
                    const Icon = item.icon;

                    return (
                        <article key={item.number} className="story-principle" >

                            <div className="principle-top">

                                <span>{item.number}</span>

                                <Icon size={30} strokeWidth={1.2} />

                            </div>

                            <h3>{item.title}</h3>

                            <p>{item.description}</p>

                        </article>
                    );
                })}

            </div>

            <div className="story-quote story-reveal">

                <span>THE VELVET PHILOSOPHY</span>

                <h2> Life happens. <br /> <em>Coffee makes it better.</em> </h2>

            </div>
        </section>
    );
}