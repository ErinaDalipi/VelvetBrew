import { useState, useEffect, useRef } from "react";
import { ArrowUpRight, X, Coffee } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const categories = [
    "All Menu",
    "Coffee",
    "Cold Drinks",
    "Tea",
    "Desserts",
    "Breakfast",
];

const products = [
    {
        id: 1,
        name: "Signature Espresso",
        category: "Coffee",
        label: "THE CLASSIC",
        price: "70",
        image: "/images/menu/Espresso.png",
        description: "Rich, bold and beautifully balanced.",
        intensity: 5,
    },
    {
        id: 2,
        name: "Velvet Cappuccino",
        category: "Coffee",
        label: "THE SMOOTH",
        price: "100",
        image: "/images/menu/Cappuccino.png",
        description: "Silky milk foam meets our signature espresso.",
        intensity: 3,
    },
    {
        id: 3,
        name: "Iced Caramel Latte",
        category: "Cold Drinks",
        label: "THE REFRESHING",
        price: "140",
        image: "/images/menu/IcedLatte.png",
        description: "Chilled espresso with milk and golden caramel.",
        intensity: 2,
    },


    {
        id: 4,
        name: "Matcha Latte",
        category: "Tea",
        label: "THE GREEN",
        price: "180",
        image: "/images/menu/Matcha.png",
        description: "Smooth matcha blended with creamy milk.",
    },

    {
        id: 5,
        name: "Classic Tiramisu",
        category: "Desserts",
        label: "THE INDULGENCE",
        price: "100",
        image: "/images/menu/Tiramisu.png",
        description: "Layers of mascarpone, espresso and cocoa.",
    },
    {
        id: 6,
        name: "Velvet Pancakes",
        category: "Breakfast",
        label: "THE MORNING",
        price: "130",
        image: "/images/menu/Pancakes.png",
        description: "Fluffy pancakes with fresh fruit and maple syrup.",
    },

];

export default function CoffeeMenu({ fullMenu = false }) {
    const [category, setCategory] = useState("All Menu");
    const [selected, setSelected] = useState(null);

    const sectionRef = useRef(null);
    const gridRef = useRef(null);
    const dialogRef = useRef(null);

   const filteredProducts = !fullMenu ? products : category === "All Menu" ? products: products.filter((product) => product.category === category);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(".menu-heading", {
                opacity: 0,
                y: 60,
                duration: 1.2,
                ease: "power3.out",

                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 80%",
                    once: true,
                },
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                ".menu-card",
                {
                    opacity: 0,
                    y: 35,
                },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.65,
                    stagger: 0.1,
                    ease: "power3.out",
                }
            );
        }, gridRef);

        return () => ctx.revert();
    }, [category]);

    useEffect(() => {
        if (selected && !dialogRef.current.open) {
            dialogRef.current.showModal();
        }
    }, [selected]);

    return (
        <section id="menu" ref={sectionRef} className="coffee-menu-section">

            <div className="menu-heading text-center">

    <span className="menu-eyebrow">
        THE VELVET MENU
    </span>

    <h2 className="menu-title">
        Discover Our Menu.
    </h2>

    <p className="menu-subtitle">
        From your morning coffee to your favourite sweet treat.
    </p>

</div>
            <div className="menu-filters">

                {fullMenu && (
    <div className="menu-filters">
        {categories.map((item) => (
            <button key={item} onClick={() => setCategory(item)} aria-pressed={category === item}
                className={`menu-filter ${ category === item ? "active" : ""}`}>
                {item}
            </button>
        ))}
    </div>
)}
            </div>

            <div ref={gridRef} className="menu-grid">

                {filteredProducts.map((product) => (
                    <article key={product.id} className="menu-card" >
                        <button className="menu-image-wrapper" onClick={() => setSelected(product)}
                            aria-label={`View ${product.name}`}>
                            <img src={product.image} alt={product.name} loading="lazy"/>

                           <span className="menu-image-number">
    {String(product.id).padStart(2, "0")}
</span>

                            <span className="menu-view-button">
                                <ArrowUpRight size={23} />
                            </span>

                            <span className="menu-image-caption">
                                DISCOVER THE TASTE
                            </span>
                        </button>

                        <div className="menu-card-info">

                            <span className="menu-product-label">
                                {product.label}
                            </span>

                            <div className="flex items-center justify-between gap-4">

                                <h3>{product.name}</h3>

                                <span className="menu-price">
                                    {product.price} den
                                </span>

                            </div>

                            <p>{product.description}</p>

                        </div>
                    </article>
                ))}

            </div>
            {!fullMenu && (
                <div className="menu-bottom">
                    <a href="/menu" className="full-menu-button">
                        View Full Menu
                        <ArrowUpRight size={21} />
                    </a>
                </div>
            )}

            <dialog ref={dialogRef} className="coffee-dialog" onClose={() => setSelected(null)}
                onClick={(event) => { if (event.target === event.currentTarget) {dialogRef.current.close(); }}}
                aria-labelledby="coffee-dialog-title">
                {selected && (
                    <div className="coffee-modal">
                        <button className="modal-close" aria-label="Close details" onClick={() => dialogRef.current.close()}>
                            <X size={24} />
                        </button>

                        <img src={selected.image} alt={selected.name} className="modal-image"/>

                        <div className="modal-content">

                            <span className="menu-eyebrow">
                                {selected.label}
                            </span>

                            <h2 id="coffee-dialog-title">
                                {selected.name}
                            </h2>

                            <p>{selected.description}</p>

                            {typeof selected.intensity === "number" && (
    <div className="mt-8">

        <span className="text-xs tracking-widest">
            COFFEE INTENSITY
        </span>

        <div className="flex gap-2 mt-3">

            {Array.from({ length: 5 }, (_, index) => (
                <Coffee  key={index}  size={23} className={index < selected.intensity ? "text-[#68391E]" : "text-[#D8C1AE]"} />))}
        </div>
    </div>
)}
             <div className="modal-price">
                  {selected.price} den
             </div>

            <button className="coffee-button bg-[#2D1B12] text-[#F5E5D8] rounded-full px-7 py-4 mt-5"
                    onClick={() => dialogRef.current.close()} >
                      Continue Exploring
            </button>

            </div>
     </div>
                )}
            </dialog>

        </section>
    );
}