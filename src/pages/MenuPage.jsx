import { useState, useRef, useLayoutEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ArrowLeft, Coffee } from "lucide-react";
import gsap from "gsap";
import { menuData } from "../data/MenuData";

export default function MenuPage() {
    const [activeCategory, setActiveCategory] = useState("coffee");

    const contentRef = useRef(null);
    const handleCategoryChange = (id) => {
    setActiveCategory(id);

    contentRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
    });
};
    const category = menuData.find(
        (item) => item.id === activeCategory
    );

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {

            gsap.from(".menu-category-heading", {
                opacity: 0,
                y: 25,
                duration: 0.7,
                ease: "power3.out",
            });

            gsap.from(".full-menu-image", {
                opacity: 0,
                scale: 1.06,
                duration: 1,
                ease: "power3.out",
            });

            gsap.from(".full-menu-item", {
                opacity: 0,
                y: 20,
                stagger: 0.06,
                duration: 0.6,
                ease: "power2.out",
            });

        }, contentRef);

        return () => ctx.revert();

    }, [activeCategory]);

    return (
        <main className="full-menu-page">


<section className="full-menu-hero">

    

    <span className="full-menu-eyebrow">
        VELVET BREW — THE COLLECTION
    </span>

    <h1>
        A taste for <em>every moment.</em>
    </h1>

    <p>
        From your morning coffee to your favourite sweet treat.
        Discover your next favourite.
    </p>

</section>

            <div className="menu-category-bar">

                <div className="menu-category-tabs" role="group" aria-label="Menu categories" >

                    {menuData.map((item) => (

                        <button key={item.id} type="button" aria-pressed={activeCategory === item.id} className={`menu-category-tab ${
                                activeCategory === item.id
                                    ? "active" : ""
                            }`}
                            onClick={() => handleCategoryChange(item.id)} >

                            {item.name}
                        </button>
                    ))}
                </div>
            </div>

            <section className="full-menu-content" ref={contentRef} >

                <div className="menu-category-heading">

                    <div>

                        <span className="full-menu-eyebrow">
                            THE VELVET SELECTION
                        </span>

                        <h2>{category.name}</h2>

                        <p>{category.subtitle}</p>

                    </div>

                    <div className="menu-currency">

                        <span>
                            {String(category.items.length).padStart(2, "0")}
                            {" "}SELECTIONS
                        </span>

                        <span>PRICES IN MKD / DEN</span>

                    </div>

                </div>

                {category.layout === "cards" ? (

                    <div className="full-menu-grid">

                        {category.items.map((item, index) => (

                            <article className="full-menu-card full-menu-item" key={item.name} >

                                <div className="full-menu-card-image">

                                    <img src={item.image} alt={item.name} loading="lazy"/>

                                    <span className="menu-card-number">
                                        {String(index + 1).padStart(2, "0")}
                                    </span>

                                </div>

                                <div className="full-menu-card-info">

                                    <div className="menu-card-title">

                                        <h3>{item.name}</h3>

                                        <span>{item.price} den</span>

                                    </div>

                                    <p>{item.description}</p>

                                </div>

                            </article>

                        ))}

                    </div>

                ) : (

                    /* Coffee & Drinks */

                    <div className="full-menu-list-layout">

                        <div className="full-menu-image-wrapper">

                            <img key={category.id} src={category.image} alt={category.name} className="full-menu-image" />

                        </div>

                        <div className="full-menu-list">

                            {category.items.map((item, index) => (

                                <article key={item.name} className="full-menu-row full-menu-item">

                                    <span className="menu-item-number">
                                        {String(index + 1).padStart(2, "0")}
                                    </span>

                                    <div className="menu-item-details">

                                        <h3>{item.name}</h3>

                                        {item.description && (
                                            <p>{item.description}</p>
                                        )}

                                    </div>

                                    <span className="menu-item-price">
                                        {item.price}
                                        <small> den</small>
                                    </span>

                                </article>

                            ))}

                        </div>

                    </div>

                )}

                <div className="menu-ending">

                    <Coffee size={30} strokeWidth={1} />

                    <p>
                        Good taste. Beautiful moments.
                    </p>

                    <span>THE VELVET BREW EXPERIENCE</span>

                </div>

            </section>

        </main>
    );
}