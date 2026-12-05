"use client";

import { useEffect, useMemo, useRef, useState, type CSSProperties, type FormEvent } from "react";

type Department = "Women" | "Men" | "Kids";
type Product = { id: string; name: string; group: Department; detail: string; price: number; image: string; badge?: string; sizes?: string[]; colors?: string[]; detailsVerified?: boolean; imageVerified?: boolean; priceVerified?: boolean; stock?: number };
type CartItem = { product: Product; size: string; color: string; quantity: number };

const photo = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=800&q=85`;
const products: Product[] = [
  { id: "w-tee", name: "Everyday Boxy Tee", group: "Women", detail: "Soft cotton · Relaxed fit", price: 899, image: photo("photo-1521572163474-6864f9cf17ab"), badge: "FEATURED" },
  { id: "w-denim", name: "Easy Wide-Leg Denim", group: "Women", detail: "Washed indigo · High rise", price: 2199, image: photo("photo-1541099649105-f69ad21f3246"), badge: "NEW", sizes: ["26", "28", "30", "32", "34", "36"] },
  { id: "w-dress", name: "Sunday Midi Dress", group: "Women", detail: "Lightweight cotton · Midi", price: 1799, image: photo("photo-1515886657613-9f3515b0c78f") },
  { id: "w-shirt", name: "The Linen Shirt", group: "Women", detail: "Breezy linen blend · Easy fit", price: 1499, image: photo("photo-1598554747436-c9293d6a588f") },
  { id: "w-hoodie", name: "Cloud Fleece Hoodie", group: "Women", detail: "Brushed fleece · Unisex", price: 1899, image: photo("photo-1556821840-3a63f95609a7") },
  { id: "w-kurta", name: "Everyday Straight Kurta", group: "Women", detail: "Cotton blend · Side slits", price: 1299, image: photo("photo-1583391733956-6c78276477e3"), badge: "EASY DAY" },
  { id: "w-coord", name: "Weekend Co-ord Set", group: "Women", detail: "Two-piece · Soft woven", price: 2499, image: photo("photo-1483985988355-763728e1935b") },
  { id: "m-tee", name: "Heavyweight Street Tee", group: "Men", detail: "Heavy cotton · Oversized", price: 999, image: photo("photo-1523398002811-999ca8dec234"), badge: "FEATURED" },
  { id: "m-shirt", name: "Relaxed Oxford Shirt", group: "Men", detail: "Cotton poplin · Button-down", price: 1699, image: photo("photo-1598033129183-c4f50c736f10") },
  { id: "m-cargo", name: "Utility Cargo Pants", group: "Men", detail: "Everyday twill · Relaxed", price: 1999, image: photo("photo-1517438476312-10d79c077509"), badge: "JUST IN", sizes: ["28", "30", "32", "34", "36", "38", "40"] },
  { id: "m-denim", name: "Loose Fit Blue Jeans", group: "Men", detail: "Washed denim · Wide leg", price: 2299, image: photo("photo-1542272604-787c3835535d"), sizes: ["28", "30", "32", "34", "36", "38", "40"] },
  { id: "m-hoodie", name: "Core Zip Hoodie", group: "Men", detail: "Mid-weight fleece · Layer up", price: 2199, image: "https://images.openai.com/static-rsc-4/SsbuvAVKszEvZ9bZN86_Fj_4Eajeg55kT34wkzOjRbQc8Im6V6DOIL-jMlYUXbyONKto0gUdsJGeDm5IAvyITh49g81hNtAcghoisNLwaum1Wpmg75554BeZoIzVpbuSJ_LKojwt8Za52A1t7Kl-R_I2FKptJqeA1xDIKlso_Ok?purpose=inline" },
  { id: "m-jacket", name: "SONI NOIR 01 Bomber Jacket", group: "Men", detail: "Black shell · Zip front · Relaxed fit", price: 3299, image: photo("photo-1551028719-00167b16eac5"), badge: "BLACK SERIES", colors: ["Black", "Ivory"] },
  { id: "e-kurta", name: "Festive Cotton Kurta Set", group: "Men", detail: "Kurta + trouser · Occasion ready", price: 2799, image: photo("photo-1610030469983-98e550d6193c"), badge: "FESTIVE" },
  { id: "e-saree", name: "Soft Drape Saree", group: "Women", detail: "Easy drape · Blouse fabric", price: 3499, image: photo("photo-1617627143750-d86bc21e42bb"), sizes: ["FREE SIZE"] },
  { id: "e-dress", name: "Little Anarkali Dress", group: "Kids", detail: "Flowy festive fit · Lined", price: 1999, image: photo("photo-1583391733956-6c78276477e3") },
  { id: "e-lehenga", name: "Little Celebration Lehenga", group: "Kids", detail: "Three-piece · Occasion wear", price: 3499, image: photo("photo-1595777457583-95e059d581b8"), badge: "OCCASION" },
  { id: "a-leggings", name: "Move Easy Kids Leggings", group: "Kids", detail: "Stretch jersey · Easy movement", price: 799, image: photo("photo-1506629905607-d9cf7e7f1e7d") },
  { id: "a-track", name: "Mini All-Day Track Set", group: "Kids", detail: "Two-piece · Sweat-wicking", price: 1599, image: photo("photo-1517836357463-d25dfeac3438"), badge: "MOVE IN IT" },
  { id: "a-top", name: "Junior Training Tee", group: "Kids", detail: "Quick-dry knit · Lightweight", price: 599, image: photo("photo-1538805060514-97d9cc17730c") },
  { id: "a-jogger", name: "Soft Touch Men's Joggers", group: "Men", detail: "Stretch cotton · Tapered leg", price: 1399, image: photo("photo-1552902865-b72c031ac5ea") },
  { id: "k-tee", name: "Little Day-Out Tee", group: "Kids", detail: "Gentle cotton · Easy wash", price: 499, image: photo("photo-1503919005314-30d93d07d823"), badge: "KIDS" },
  { id: "k-dress", name: "Play-All-Day Dress", group: "Kids", detail: "Soft cotton · Easy pull-on", price: 899, image: photo("photo-1471286174890-9c112ffca5b4") },
  { id: "k-hoodie", name: "Mini Cloud Hoodie", group: "Kids", detail: "Cosy fleece · Room to grow", price: 1099, image: photo("photo-1519238263530-99bdd11df2ea") },
  { id: "k-kurta", name: "Little Festive Kurta Set", group: "Kids", detail: "Kurta + bottoms · Soft feel", price: 1499, image: photo("photo-1519689680058-324335c77eba") },
  { id: "w-cami", name: "Ribbed Everyday Tank", group: "Women", detail: "Stretch cotton · Layering staple", price: 699, image: photo("photo-1566206091558-7f218b696731"), sizes: ["XS", "S", "M", "L", "XL"] },
  { id: "w-blouse", name: "Daylight Wrap Blouse", group: "Women", detail: "Soft drape · Tie waist", price: 1399, image: photo("photo-1568252542512-9fe8fe9c87bb"), sizes: ["XS", "S", "M", "L", "XL", "XXL"] },
  { id: "w-skirt", name: "Easy Denim Midi Skirt", group: "Women", detail: "Mid-wash denim · Front slit", price: 1599, image: photo("photo-1583496661160-fb5886a0aaaa"), sizes: ["XS", "S", "M", "L", "XL"] },
  { id: "w-knit", name: "Soft Knit Cardigan", group: "Women", detail: "Cosy knit · Button front", price: 1899, image: photo("photo-1576566588028-4147f3842f27"), sizes: ["XS", "S", "M", "L", "XL", "XXL"] },
  { id: "w-trouser", name: "Tailored Straight Trousers", group: "Women", detail: "Easy suiting · Straight leg", price: 1699, image: photo("photo-1506629905607-d9cf7e7f1e7d"), sizes: ["XS", "S", "M", "L", "XL"] },
  { id: "w-jumpsuit", name: "One-and-Done Jumpsuit", group: "Women", detail: "Soft woven · Adjustable waist", price: 2299, image: photo("photo-1539109136881-3be0616acf4b"), sizes: ["XS", "S", "M", "L", "XL"] },
  { id: "w-lounge", name: "Slow Morning Lounge Set", group: "Women", detail: "Two-piece · Cotton jersey", price: 1799, image: photo("photo-1583847268964-b28dc8f51f92"), sizes: ["S", "M", "L", "XL", "XXL"] },
  { id: "w-shorts", name: "Weekend Cotton Shorts", group: "Women", detail: "Pull-on waist · Side pockets", price: 999, image: photo("photo-1591195853828-11db59a44f6b"), sizes: ["XS", "S", "M", "L", "XL"] },
  { id: "w-blazer", name: "Relaxed Weekend Blazer", group: "Women", detail: "Light tailoring · Easy layer", price: 2799, image: photo("photo-1591047139829-d91aecb6caea"), sizes: ["XS", "S", "M", "L", "XL", "XXL"] },
  { id: "w-tunic", name: "Printed Everyday Tunic", group: "Women", detail: "Airy cotton · Easy length", price: 1199, image: photo("photo-1598554747436-c9293d6a588f"), sizes: ["S", "M", "L", "XL", "XXL"] },
  { id: "m-polo", name: "Weekend Pique Polo", group: "Men", detail: "Textured cotton · Clean collar", price: 1099, image: photo("photo-1625910513413-5fc45e2dd6bd"), sizes: ["S", "M", "L", "XL", "XXL", "3XL"] },
  { id: "m-overshirt", name: "Checked Layering Overshirt", group: "Men", detail: "Brushed twill · Button front", price: 1899, image: photo("photo-1598033129183-c4f50c736f10"), sizes: ["S", "M", "L", "XL", "XXL"] },
  { id: "m-crew", name: "Daily Crew Sweatshirt", group: "Men", detail: "Mid-weight fleece · Easy fit", price: 1599, image: photo("photo-1578681994506-b8f463449011"), sizes: ["S", "M", "L", "XL", "XXL", "3XL"] },
  { id: "m-chino", name: "Straight Fit Chinos", group: "Men", detail: "Stretch cotton · Everyday wear", price: 1799, image: photo("photo-1473966968600-fa801b869a1a"), sizes: ["30", "32", "34", "36", "38", "40"] },
  { id: "m-shacket", name: "Light Layer Shacket", group: "Men", detail: "Soft twill · Roomy layering fit", price: 2399, image: photo("photo-1551028719-00167b16eac5"), sizes: ["S", "M", "L", "XL", "XXL"] },
  { id: "m-shorts", name: "Easy Cotton Shorts", group: "Men", detail: "Pull-on waist · Weekend ready", price: 999, image: photo("photo-1591195853828-11db59a44f6b"), sizes: ["30", "32", "34", "36", "38", "40"] },
  { id: "m-thermal", name: "Warm Base-Layer Top", group: "Men", detail: "Soft stretch jersey · Long sleeve", price: 899, image: photo("photo-1556821840-3a63f95609a7"), sizes: ["S", "M", "L", "XL", "XXL"] },
  { id: "m-kurta", name: "Classic Collar Kurta", group: "Men", detail: "Cotton blend · Festive essential", price: 1499, image: photo("photo-1610030469983-98e550d6193c"), sizes: ["S", "M", "L", "XL", "XXL", "3XL"] },
  { id: "m-knit", name: "Soft Touch Knit Sweater", group: "Men", detail: "Textured knit · Easy layering", price: 1999, image: photo("photo-1618354691373-d851c5c3a990"), sizes: ["S", "M", "L", "XL", "XXL"] },
  { id: "m-jogger", name: "Everyday Tapered Joggers", group: "Men", detail: "Stretch cotton · Drawstring waist", price: 1399, image: photo("photo-1552902865-b72c031ac5ea"), sizes: ["S", "M", "L", "XL", "XXL", "3XL"] },
  { id: "k-shirt", name: "Little Colour-Block Tee", group: "Kids", detail: "Gentle cotton · Everyday play", price: 549, image: photo("photo-1503919005314-30d93d07d823"), sizes: ["2–3Y", "4–5Y", "6–7Y", "8–9Y", "10–11Y", "12–13Y"] },
  { id: "k-jeans", name: "Pull-On Playtime Jeans", group: "Kids", detail: "Soft denim · Comfy elastic waist", price: 999, image: photo("photo-1519238263530-99bdd11df2ea"), sizes: ["2–3Y", "4–5Y", "6–7Y", "8–9Y", "10–11Y", "12–13Y"] },
  { id: "k-shorts", name: "Mini Cotton Shorts", group: "Kids", detail: "Easy pull-on · For sunny days", price: 449, image: photo("photo-1503454537195-1dcabb73ffb9"), sizes: ["2–3Y", "4–5Y", "6–7Y", "8–9Y", "10–11Y", "12–13Y"] },
  { id: "k-pj", name: "Cosy Nights Pyjama Set", group: "Kids", detail: "Soft jersey · Top and bottoms", price: 899, image: photo("photo-1519689680058-324335c77eba"), sizes: ["2–3Y", "4–5Y", "6–7Y", "8–9Y", "10–11Y", "12–13Y"] },
  { id: "k-sweatshirt", name: "Mini Day-Off Sweatshirt", group: "Kids", detail: "Cosy fleece · Easy crew neck", price: 799, image: photo("photo-1519238263530-99bdd11df2ea"), sizes: ["2–3Y", "4–5Y", "6–7Y", "8–9Y", "10–11Y", "12–13Y"] },
  { id: "k-check", name: "Little Check Shirt", group: "Kids", detail: "Soft cotton · Button front", price: 749, image: photo("photo-1519457431-44ccd64a579b"), sizes: ["2–3Y", "4–5Y", "6–7Y", "8–9Y", "10–11Y", "12–13Y"] },
  { id: "k-rain", name: "Ready-for-Rain Jacket", group: "Kids", detail: "Light shell · Hooded layer", price: 1299, image: photo("photo-1544923246-77307dd654cb"), sizes: ["2–3Y", "4–5Y", "6–7Y", "8–9Y", "10–11Y", "12–13Y"] },
  { id: "k-leggings", name: "Everyday Stretch Leggings", group: "Kids", detail: "Soft stretch · Easy movement", price: 499, image: photo("photo-1471286174890-9c112ffca5b4"), sizes: ["2–3Y", "4–5Y", "6–7Y", "8–9Y", "10–11Y", "12–13Y"] },
  { id: "k-set", name: "Playground Tee & Shorts Set", group: "Kids", detail: "Matching two-piece · Cotton", price: 899, image: photo("photo-1503919005314-30d93d07d823"), sizes: ["2–3Y", "4–5Y", "6–7Y", "8–9Y", "10–11Y", "12–13Y"] },
];

const announcementMessages = [
  "SONI CLOTHES · EVERYDAY & OCCASION",
  "EXPLORE MEN · WOMEN · KIDS",
  "STREET ENERGY · PREMIUM EDIT",
];
const heroSlides = [
  {
    eyebrow: "SONI CLOTHES / NOIR EDIT", firstLine: "Own the", secondLine: "night.",
    body: "Meet the SONI NOIR 01 bomber: a black-on-black statement layer for your after-dark streetwear edit.",
    cta: "SHOP THE JACKET", action: "add", productId: "m-jacket", collection: "All",
    noteLeft: "SONI NOIR / 01", noteRight: "BLACK ON BLACK", artLabel: "SONI CLOTHES / 01",
    artTag: "SONI CLOTHES EDITORIAL", artTitle: "NOIR", artSubtitle: "AFTER DARK",
    artFooter: "THE BLACK BOMBER", artDetail: "SONI CLOTHES / EDIT 01", image: photo("photo-1551028719-00167b16eac5"),
  },
  {
    eyebrow: "SONI CLOTHES / STREET EDIT", firstLine: "Move in", secondLine: "your own.",
    body: "Easy layers and everyday pieces with room to make the look yours.",
    cta: "EXPLORE STREET", action: "street", productId: "", collection: "STREET",
    noteLeft: "SONI CLOTHES / STREET", noteRight: "MADE TO MOVE", artLabel: "SONI CLOTHES / 02",
    artTag: "THE STREET EDIT", artTitle: "STREET", artSubtitle: "EVERY DAY",
    artFooter: "LAYER YOUR WAY", artDetail: "MEN · WOMEN · KIDS", image: photo("photo-1523398002811-999ca8dec234"),
  },
  {
    eyebrow: "SONI CLOTHES FOR EVERY GENERATION", firstLine: "Everyday", secondLine: "your way.",
    body: "Find an easy favourite for every day, every plan and every generation.",
    cta: "SHOP ALL STYLES", action: "all", productId: "", collection: "All",
    noteLeft: "SONI CLOTHES", noteRight: "ALL THE GOOD DAYS", artLabel: "SONI CLOTHES / 03",
    artTag: "THE SONI CLOTHES COLLECTION", artTitle: "YOUR", artSubtitle: "OWN STYLE",
    artFooter: "ONE STORE · EVERY STYLE", artDetail: "STREET & PREMIUM", image: photo("photo-1483985988355-763728e1935b"),
  },
];
const newArrivalProducts = products.filter((product) => product.badge === "NEW" || product.badge === "JUST IN");
const featuredProducts = products.filter((product) => product.badge === "FEATURED");

const groups = ["All", "Men", "Women", "Kids"] as const;
const collections = ["All", "STREET", "PREMIUM"] as const;
const money = (amount: number) => `₹${amount.toLocaleString("en-IN")}`;
const variantSummary = (size: string, color: string) => `${color === "Details pending" ? "Colour to be confirmed" : color} · ${size === "Details pending" ? "Size to be confirmed" : `Size ${size}`}`;
const sellingPrice = (product: Product) => product.price;
const premiumIds = new Set(["w-denim", "w-kurta", "w-coord", "w-knit", "w-jumpsuit", "w-blazer", "e-kurta", "e-saree", "m-jacket", "m-shacket", "m-kurta", "m-knit", "e-lehenga", "k-kurta", "k-rain"]);
const colorPalettes = [
  [{ name: "Black", hex: "#292927" }, { name: "Ivory", hex: "#e7dfd3" }, { name: "Olive", hex: "#70785c" }],
  [{ name: "Navy", hex: "#293c55" }, { name: "Stone", hex: "#bdb4a4" }, { name: "Cocoa", hex: "#745447" }],
  [{ name: "Rose", hex: "#bd8185" }, { name: "Cream", hex: "#eee5d3" }, { name: "Sage", hex: "#9ba58e" }],
  [{ name: "Sky", hex: "#92bad0" }, { name: "Cherry", hex: "#a53c44" }, { name: "Butter", hex: "#e5cf76" }],
];
function colorsFor(product: Product) {
  if (!product.detailsVerified || !product.colors) return [];
  return product.colors.map((name) => ({ name, hex: colorPalettes.flat().find((color) => color.name === name)?.hex ?? "#aaa" }));
}
function previewVariant(product: Product) {
  if (!product.detailsVerified) return { size: "Details pending", color: "Details pending" };
  return { size: product.sizes?.includes("M") ? "M" : product.sizes?.[0] ?? "Details pending", color: colorsFor(product)[0]?.name ?? "Details pending" };
}
function productCollection(product: Product) { return premiumIds.has(product.id) ? "PREMIUM" : "STREET"; }

function ProductCard({ product, onAdd, onWishlist, wishlisted, onSizeGuide, onOpenDetails }: { product: Product; onAdd: (product: Product, size: string, color: string) => void; onWishlist: (id: string) => void; wishlisted: boolean; onSizeGuide: (group: Department) => void; onOpenDetails: (product: Product) => void }) {
  const availableSizes = product.detailsVerified ? product.sizes ?? [] : [];
  const availableColors = colorsFor(product);
  const [size, setSize] = useState(previewVariant(product).size);
  const [color, setColor] = useState(previewVariant(product).color);
  return (
    <article className="product-card">
      <div className="product-image" data-color={color}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={product.image} alt={product.imageVerified ? product.name : `Sample editorial image for ${product.name}; product photo is not verified`} loading="lazy" />
        {!product.imageVerified && <span className="sample-image-flag">SAMPLE IMAGE</span>}
        {product.badge && <span className="product-label">{["NEW", "JUST IN", "BESTSELLER"].includes(product.badge) ? "SAMPLE" : product.badge}</span>}
        <span className="collection-label">{productCollection(product)}</span>
        <button className={`wishlist-button${wishlisted ? " is-saved" : ""}`} aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`} aria-pressed={wishlisted} onClick={() => onWishlist(product.id)}>{wishlisted ? "♥" : "♡"}</button>
        <button className="quick-add" aria-label={`Add ${product.name} to bag`} onClick={() => onAdd(product, size, color)}>+</button>
      </div>
      <div className="product-meta"><div><h3><button className="product-title-button" onClick={() => onOpenDetails(product)}>{product.name}</button></h3><p>{product.detailsVerified ? product.detail : "Product details to be confirmed"}</p></div><span className="product-price">{product.priceVerified ? money(sellingPrice(product)) : `SAMPLE · ${money(sellingPrice(product))}`}</span></div>
      <button className="product-details-link" onClick={() => onOpenDetails(product)}>VIEW PRODUCT DETAILS ↗</button>
      <div className="variant-row"><div className="color-choice"><span>COLOUR · {availableColors.length ? color : "NOT CONFIRMED"}</span><div>{availableColors.length ? availableColors.map((item) => <button key={item.name} className={color === item.name ? "selected" : ""} style={{ "--swatch": item.hex } as CSSProperties} aria-label={`${item.name} colour`} title={item.name} onClick={() => setColor(item.name)} />) : <small className="variant-pending">Details pending</small>}</div></div><label className="size-picker"><span>SIZE</span>{availableSizes.length ? <select value={size} onChange={(event) => setSize(event.target.value)} aria-label={`Choose size for ${product.name}`}>{availableSizes.map((item) => <option key={item}>{item}</option>)}</select> : <small className="variant-pending">Details pending</small>}</label></div>
      <button className="size-guide-link" onClick={() => onSizeGuide(product.group)}>SIZE & FIT GUIDE ↗</button>
      <p className="product-stock-note">{product.stock === undefined ? "STOCK NOT SYNCED" : product.stock > 0 ? `${product.stock} IN STOCK` : "OUT OF STOCK"}</p>
      <details className="product-care"><summary>FABRIC & CARE</summary><p>{product.detailsVerified ? product.detail : "Verified fabric composition and care instructions are pending. Check the garment label and supplier information before purchase."}</p></details>
      <button className="add-button" onClick={() => onAdd(product, size, color)}>ADD TO BAG <span>↗</span></button>
    </article>
  );
}

function ProductRail({ id, eyebrow, title, items, wishlist, onAdd, onWishlist, onSizeGuide, onOpenDetails, onViewAll }: { id: string; eyebrow: string; title: string; items: Product[]; wishlist: string[]; onAdd: (product: Product, size: string, color: string) => void; onWishlist: (id: string) => void; onSizeGuide: (group: Department) => void; onOpenDetails: (product: Product) => void; onViewAll: () => void }) {
  const railRef = useRef<HTMLDivElement>(null);
  if (!items.length) return null;
  return (
    <section id={id} className="featured-rail-section">
      <div className="section-heading"><div><p className="eyebrow">{eyebrow}</p><h2>{title}</h2></div><div className="rail-actions"><button onClick={() => railRef.current?.scrollBy({ left: -360, behavior: "smooth" })} aria-label={`Scroll ${title} backward`}>←</button><button onClick={() => railRef.current?.scrollBy({ left: 360, behavior: "smooth" })} aria-label={`Scroll ${title} forward`}>→</button><a href="#shop" className="rail-view-all" onClick={onViewAll}>VIEW ALL <span>↗</span></a></div></div>
      <div ref={railRef} className="featured-rail" tabIndex={0} aria-label={title}>{items.map((product) => <ProductCard key={`${id}-${product.id}`} product={product} onAdd={onAdd} onWishlist={onWishlist} wishlisted={wishlist.includes(product.id)} onSizeGuide={onSizeGuide} onOpenDetails={onOpenDetails} />)}</div>
    </section>
  );
}

function ProductDetailsPanel({ product, onClose, onAdd, onSizeGuide }: { product: Product; onClose: () => void; onAdd: (product: Product, size: string, color: string) => void; onSizeGuide: (group: Department) => void }) {
  const variant = previewVariant(product);
  return (
    <div className="guide-backdrop product-detail-backdrop" onClick={onClose}>
      <section className="product-detail-modal" role="dialog" aria-modal="true" aria-labelledby="product-detail-title" onClick={(event) => event.stopPropagation()}>
        <button className="close-drawer product-detail-close" aria-label="Close product details" onClick={onClose}>×</button>
        <div className="product-detail-image">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={product.image} alt={product.imageVerified ? product.name : `Sample editorial image for ${product.name}; product photo is not verified`} />
          {!product.imageVerified && <span className="sample-image-flag">SAMPLE IMAGE</span>}
        </div>
        <div className="product-detail-copy">
          <p className="eyebrow">{product.group.toUpperCase()} / {productCollection(product)}</p>
          <h2 id="product-detail-title">{product.name}</h2>
          <p className="product-detail-price">{product.priceVerified ? money(sellingPrice(product)) : `SAMPLE · ${money(sellingPrice(product))}`}</p>
          <p className="product-detail-description">{product.detailsVerified ? product.detail : "Verified product description is pending from the seller."}</p>
          <dl className="product-detail-facts">
            <div><dt>Fabric & care</dt><dd>{product.detailsVerified ? product.detail : "To be confirmed"}</dd></div>
            <div><dt>Sizes</dt><dd>{product.detailsVerified ? product.sizes?.join(", ") || "One size" : "To be confirmed"}</dd></div>
            <div><dt>Colours</dt><dd>{product.detailsVerified ? product.colors?.join(", ") || "To be confirmed" : "To be confirmed"}</dd></div>
            <div><dt>Availability</dt><dd>{product.stock === undefined ? "Stock not synced" : product.stock > 0 ? `${product.stock} available` : "Out of stock"}</dd></div>
          </dl>
          <button className="size-guide-link" onClick={() => onSizeGuide(product.group)}>SIZE & FIT GUIDE ↗</button>
          <button className="button-dark product-detail-add" onClick={() => { onAdd(product, variant.size, variant.color); onClose(); }}>ADD TO SAMPLE BAG <span>↗</span></button>
          <p className="product-detail-note">Sample listing only. Final product details and ordering are not live yet.</p>
        </div>
      </section>
    </div>
  );
}

type NavigationIconName = "home" | "shop" | "account" | "wishlist" | "cart" | "search" | "menu";

function NavigationIcon({ name }: { name: NavigationIconName }) {
  const paths = {
    home: <><path d="m3 10 9-7 9 7" /><path d="M5 9v12h14V9" /><path d="M9 21v-7h6v7" /></>,
    shop: <><path d="M3 9h18l-1.7-6H4.7L3 9Z" /><path d="M5 9v12h14V9" /><path d="M9 21v-7h6v7" /></>,
    account: <><circle cx="12" cy="8" r="3.2" /><path d="M5 21v-1.2a7 7 0 0 1 14 0V21Z" /></>,
    wishlist: <path d="M20.8 8.8c0 5.4-8.8 10.2-8.8 10.2S3.2 14.2 3.2 8.8A4.2 4.2 0 0 1 12 6.5a4.2 4.2 0 0 1 8.8 2.3Z" />,
    cart: <><path d="M5 8h14l-1 13H6L5 8Z" /><path d="M9 8a3 3 0 0 1 6 0" /></>,
    search: <><circle cx="10.8" cy="10.8" r="6.2" /><path d="m16 16 4.5 4.5" /></>,
    menu: <><path d="M4 7h16" /><path d="M4 12h16" /><path d="M4 17h16" /></>,
  };

  return <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>;
}

export default function Home() {
  const [activeGroup, setActiveGroup] = useState<(typeof groups)[number]>("All");
  const [activeCollection, setActiveCollection] = useState<(typeof collections)[number]>("All");
  const [search, setSearch] = useState("");
  const searchInputRef = useRef<HTMLInputElement>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [bagOpen, setBagOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [accountView, setAccountView] = useState<"login" | "register" | "recover">("login");
  const [accountMessage, setAccountMessage] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [notice, setNotice] = useState("");
  const [orderPreview, setOrderPreview] = useState(false);
  const [checkoutBusy, setCheckoutBusy] = useState(false);
  const [checkoutError, setCheckoutError] = useState("");
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [wishlistOnly, setWishlistOnly] = useState(false);
  const [sizeGuide, setSizeGuide] = useState<Department | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cartReady, setCartReady] = useState(false);
  const [wishlistReady, setWishlistReady] = useState(false);
  const [announcementIndex, setAnnouncementIndex] = useState(0);
  const [heroSlide, setHeroSlide] = useState(0);
  const currentHeroSlide = heroSlides[heroSlide] ?? heroSlides[0];
  useEffect(() => {
    const interval = window.setInterval(() => setAnnouncementIndex((index) => (index + 1) % announcementMessages.length), 6500);
    return () => window.clearInterval(interval);
  }, []);
  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem("soni-clothes-cart") || "[]");
      if (Array.isArray(stored)) {
        const restored = stored.flatMap((entry): CartItem[] => {
          if (!entry || typeof entry !== "object") return [];
          const value = entry as Record<string, unknown>;
          const product = products.find((item) => item.id === value.productId);
          const size = value.size;
          const color = value.color;
          const quantity = value.quantity;
          if (!product || typeof size !== "string" || typeof color !== "string" || typeof quantity !== "number" || !Number.isInteger(quantity) || quantity < 1 || quantity > 10) return [];
          const confirmed = previewVariant(product);
          const safeSize = product.detailsVerified && product.sizes?.includes(size) ? size : confirmed.size;
          const safeColor = product.detailsVerified && product.colors?.includes(color) ? color : confirmed.color;
          return [{ product, size: safeSize, color: safeColor, quantity }];
        });
        setCart(restored);
      }
    } catch {
      setCart([]);
    }
    setCartReady(true);
  }, []);
  useEffect(() => {
    if (!cartReady) return;
    localStorage.setItem("soni-clothes-cart", JSON.stringify(cart.map(({ product, ...item }) => ({ productId: product.id, ...item }))));
  }, [cart, cartReady]);
  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem("soni-clothes-wishlist") || "[]");
      if (Array.isArray(stored)) setWishlist(stored.filter((id): id is string => typeof id === "string" && products.some((product) => product.id === id)));
    } catch {
      setWishlist([]);
    }
    setWishlistReady(true);
  }, []);
  useEffect(() => {
    if (wishlistReady) localStorage.setItem("soni-clothes-wishlist", JSON.stringify(wishlist));
  }, [wishlist, wishlistReady]);
  const visibleProducts = useMemo(() => products.filter((product) => (activeGroup === "All" || product.group === activeGroup) && (activeCollection === "All" || productCollection(product) === activeCollection) && (!wishlistOnly || wishlist.includes(product.id)) && `${product.name} ${product.group} ${product.detail} ${productCollection(product)}`.toLowerCase().includes(search.toLowerCase())), [activeGroup, activeCollection, search, wishlistOnly, wishlist]);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => sum + sellingPrice(item.product) * item.quantity, 0);

  function toggleWishlist(id: string) { setWishlist((items) => items.includes(id) ? items.filter((item) => item !== id) : [...items, id]); }

  function resetShopFilters() {
    setActiveGroup("All");
    setActiveCollection("All");
    setWishlistOnly(false);
    setSearch("");
    setMenuOpen(false);
  }

  function showCollection(group: (typeof groups)[number], collection: (typeof collections)[number] = "All") {
    setActiveGroup(group);
    setActiveCollection(collection);
    setWishlistOnly(false);
    setSearch("");
    setMenuOpen(false);
  }

  function openWishlist() {
    setActiveGroup("All");
    setActiveCollection("All");
    setWishlistOnly(true);
    setSearch("");
    setBagOpen(false);
    setCheckoutOpen(false);
    setAccountOpen(false);
    setMenuOpen(false);
    document.querySelector("#shop")?.scrollIntoView({ behavior: "smooth" });
  }

  function openSearch() {
    setMenuOpen(false);
    setAccountOpen(false);
    setBagOpen(false);
    setCheckoutOpen(false);
    setActiveGroup("All");
    setActiveCollection("All");
    setWishlistOnly(false);
    setSearch("");
    document.querySelector("#shop")?.scrollIntoView({ behavior: "smooth" });
    window.setTimeout(() => searchInputRef.current?.focus(), 350);
  }

  function openMenu() {
    setBagOpen(false);
    setCheckoutOpen(false);
    setAccountOpen(false);
    setMenuOpen(true);
  }

  function openBag() {
    setBagOpen(true);
    setCheckoutOpen(false);
    setAccountOpen(false);
    setMenuOpen(false);
  }

  function openAccount() {
    setBagOpen(false);
    setCheckoutOpen(false);
    setAccountOpen(true);
    setAccountView("login");
    setAccountMessage("");
    setMenuOpen(false);
  }

  function handleAccountSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (accountView === "register") {
      const form = new FormData(event.currentTarget);
      if (form.get("password") !== form.get("passwordConfirm")) {
        setAccountMessage("Passwords do not match. Please check both fields.");
        return;
      }
      setAccountMessage("Account creation is not connected yet. No account was created and your password was not saved.");
      return;
    }
    if (accountView === "recover") {
      setAccountMessage("Password reset is not connected yet, so no reset email was sent.");
      return;
    }
    setAccountMessage("Secure sign-in is not connected yet. Your password was not saved.");
  }

  function moveHeroSlide(direction: number) {
    setHeroSlide((current) => (current + direction + heroSlides.length) % heroSlides.length);
  }

  function handleHeroAction() {
    if (currentHeroSlide.action === "add") {
      const product = products.find((item) => item.id === currentHeroSlide.productId);
      if (product) {
        const variant = previewVariant(product);
        addToBag(product, variant.size, variant.color);
      }
      return;
    }
    setActiveGroup("All");
    setActiveCollection(currentHeroSlide.action === "street" ? "STREET" : "All");
    setWishlistOnly(false);
    setSearch("");
    document.querySelector("#shop")?.scrollIntoView({ behavior: "smooth" });
  }

  function addToBag(product: Product, size: string, color: string) {
    setCart((items) => {
      const found = items.find((item) => item.product.id === product.id && item.size === size && item.color === color);
      return found ? items.map((item) => item === found ? { ...item, quantity: item.quantity + 1 } : item) : [...items, { product, size, color, quantity: 1 }];
    });
    setNotice(size === "Details pending" || color === "Details pending" ? `${product.name} added to your sample bag · options to be confirmed` : `${product.name} · ${color} · ${size} added to your bag`);
    window.setTimeout(() => setNotice(""), 2200);
  }

  function changeQuantity(productId: string, size: string, color: string, delta: number) {
    setCart((items) => items.map((item) => item.product.id === productId && item.size === size && item.color === color ? { ...item, quantity: item.quantity + delta } : item).filter((item) => item.quantity > 0));
  }

  async function startShopifyCheckout() {
    setCheckoutBusy(true);
    setCheckoutError("");
    try {
      const response = await fetch("/api/shopify-checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items: cart.map(({ product, size, color, quantity }) => ({ productId: product.id, size, color, quantity })) }),
      });
      const result = await response.json();
      if (!response.ok || typeof result.checkoutUrl !== "string") throw new Error(result.error || "Shopify checkout is not available yet.");
      window.location.assign(result.checkoutUrl);
    } catch (error) {
      setCheckoutError(error instanceof Error ? error.message : "Shopify checkout is not available yet.");
      setCheckoutBusy(false);
    }
  }

  return (
    <main id="top">
      <div className="announcement" aria-live="off"><button type="button" aria-label="Previous announcement" onClick={() => setAnnouncementIndex((index) => (index - 1 + announcementMessages.length) % announcementMessages.length)}>‹</button><span>{announcementMessages[announcementIndex]}</span><button type="button" aria-label="Next announcement" onClick={() => setAnnouncementIndex((index) => (index + 1) % announcementMessages.length)}>›</button></div>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Soni Clothes home">SONI CLOTHES<span> / STYLE STUDIO</span></a>
        <button className="menu-toggle" onClick={openMenu} aria-label="Open collections menu" aria-haspopup="dialog"><NavigationIcon name="menu" /><span>MENU</span></button>
        <button className="mobile-search-toggle" onClick={openSearch} aria-label="Search products"><NavigationIcon name="search" /></button>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#top">HOME</a>
          <a href="#shop" onClick={resetShopFilters}>SHOP</a>
          <a href="#shop" onClick={() => showCollection("Men")}>MEN</a>
          <a href="#shop" onClick={() => showCollection("Women")}>WOMEN</a>
          <a href="#shop" onClick={() => showCollection("Kids")}>KIDS</a>
        </nav>
        <div className="header-actions" aria-label="Your shopping tools">
          <button className="header-action" onClick={openSearch} aria-label="Search products"><NavigationIcon name="search" /><span>SEARCH</span></button>
          <button className="header-action" onClick={openAccount} aria-label="Open account panel" aria-haspopup="dialog"><NavigationIcon name="account" /><span>ACCOUNT</span></button>
          <button className="header-action" onClick={openWishlist} aria-label={`Open wishlist, ${wishlist.length} saved items`}><NavigationIcon name="wishlist" /><span>WISHLIST</span>{wishlist.length > 0 && <b className="header-count">{wishlist.length}</b>}</button>
          <button className="header-action" onClick={openBag} aria-label={`Open cart, ${cartCount} items`} aria-haspopup="dialog"><NavigationIcon name="cart" /><span>CART</span>{cartCount > 0 && <b className="header-count">{cartCount}</b>}</button>
        </div>
      </header>
      <nav className="mobile-dock" aria-label="Quick navigation">
        <a href="#top"><NavigationIcon name="home" /><span>Home</span></a>
        <a href="#shop" onClick={resetShopFilters}><NavigationIcon name="shop" /><span>Shop</span></a>
        <button onClick={openWishlist} aria-label={`Wishlist, ${wishlist.length} saved items`}><NavigationIcon name="wishlist" /><span>Wishlist</span>{wishlist.length > 0 && <b className="dock-count">{wishlist.length}</b>}</button>
        <button onClick={openAccount} aria-label="Open account panel"><NavigationIcon name="account" /><span>Account</span></button>
        <button onClick={openBag} aria-label={`Cart, ${cartCount} items`}><NavigationIcon name="cart" /><span>Cart</span>{cartCount > 0 && <b className="dock-count">{cartCount}</b>}</button>
      </nav>

      <section className="hero hero-noir" aria-roledescription="carousel" aria-label="Soni Clothes featured collections">
        <div className="hero-copy"><p className="eyebrow"><span className="live-dot" /> {currentHeroSlide.eyebrow}</p><h1>{currentHeroSlide.firstLine}<br /><em>{currentHeroSlide.secondLine}</em></h1><p className="hero-text">{currentHeroSlide.body}</p><div className="hero-actions"><button className="button-dark" onClick={handleHeroAction}>{currentHeroSlide.cta} <span>↗</span></button><a className="text-link" href="#shop" onClick={resetShopFilters}>SHOP ALL <span>→</span></a></div><div className="hero-note"><span>{currentHeroSlide.noteLeft}</span><span>{currentHeroSlide.noteRight}</span></div><div className="hero-carousel-controls"><button onClick={() => moveHeroSlide(-1)} aria-label="Previous featured slide">←</button><div>{heroSlides.map((slide, index) => <button key={slide.artLabel} className={heroSlide === index ? "active" : ""} onClick={() => setHeroSlide(index)} aria-label={`Show featured slide ${index + 1}`} aria-current={heroSlide === index ? "true" : undefined} />)}</div><span>0{heroSlide + 1} / 0{heroSlides.length}</span><button onClick={() => moveHeroSlide(1)} aria-label="Next featured slide">→</button></div></div>
        <div className="hero-art hero-jacket-art" role="img" aria-label={`${currentHeroSlide.artTitle} ${currentHeroSlide.artSubtitle} editorial image`} style={{ "--hero-image": `url("${currentHeroSlide.image}")` } as CSSProperties}><div className="hero-art-top"><span>{currentHeroSlide.artLabel}</span><span>{currentHeroSlide.artTag}</span></div>{heroSlide === 0 && <span className="jacket-print">SONI<br /><i>NOIR</i></span>}<div className="hero-art-title">{currentHeroSlide.artTitle}<br /><i>{currentHeroSlide.artSubtitle}</i></div><div className="hero-art-bottom"><span>{currentHeroSlide.artFooter}<br />{currentHeroSlide.artDetail}</span><span className="round-arrow">↗</span></div><span className="hero-art-stamp">F<br /><small>0{heroSlide + 1}</small></span></div>
        <span className="vertical-note">SONI CLOTHES · 0{heroSlide + 1}</span>
      </section>

      <ProductRail id="new-arrivals" eyebrow="JUST LANDED IN THE EDIT" title="New arrivals." items={newArrivalProducts} wishlist={wishlist} onAdd={addToBag} onWishlist={toggleWishlist} onSizeGuide={setSizeGuide} onOpenDetails={setSelectedProduct} onViewAll={resetShopFilters} />

      <section className="department-chooser" aria-label="Shop by department">
        <div className="chooser-heading"><div><p className="eyebrow">SONI CLOTHES · MADE FOR EVERY GENERATION</p><h2>One store. <em>Every style.</em></h2><p className="chooser-intro">Everyday fits, standout layers and little favourites for the whole family.</p></div><a className="chooser-shop-link" href="#shop" onClick={() => { setActiveGroup("All"); setActiveCollection("All"); setSearch(""); }}>SHOP ALL {products.length} SAMPLE STYLES <span>↘</span></a></div>
        <div className="department-grid">{([
          { name: "Men", image: photo("photo-1515886657613-9f3515b0c78f"), note: "THE EVERYDAY EDIT" },
          { name: "Women", image: photo("photo-1539109136881-3be0616acf4b"), note: "DRESS YOUR WAY" },
          { name: "Kids", image: photo("photo-1503919005314-30d93d07d823"), note: "LITTLE BIG ENERGY" },
        ] as const).map((department, index) => <a className={`department-card department-${department.name.toLowerCase()}`} href="#shop" key={department.name} onClick={() => showCollection(department.name)}><img src={department.image} alt={`${department.name} clothing`} loading={index === 0 ? "eager" : "lazy"} /><span className="department-shade" /><span className="department-card-copy"><small>0{index + 1} / {products.filter((product) => product.group === department.name).length} STYLES</small><strong>{department.name}</strong><span>{department.note} <b>↗</b></span></span></a>)}</div>
      </section>

      <ProductRail id="featured-styles" eyebrow="SONI CLOTHES EDIT" title="Featured styles." items={featuredProducts} wishlist={wishlist} onAdd={addToBag} onWishlist={toggleWishlist} onSizeGuide={setSizeGuide} onOpenDetails={setSelectedProduct} onViewAll={resetShopFilters} />

      <div className="ticker"><div>YOUR STYLE, YOUR WAY <span>✳</span> STREET ENERGY <span>✳</span> PREMIUM FOREVER PIECES <span>✳</span> LITTLE BIG ENERGY <span>✳</span> YOUR STYLE, YOUR WAY <span>✳</span></div></div>

      <section id="shop" className="collection-section store-section">
        <div className="section-heading"><div><p className="eyebrow">THE SONI CLOTHES STORE</p><h2>Find your fit.</h2></div><p className="section-description">Explore sample styles for Men, Women and Kids. Verified product details and stock are being prepared.</p></div>
        <p className="catalog-data-note" role="note">Catalog preview: product names, photos, prices and descriptions are examples. Real fabric, size, colour and stock details will appear after the seller catalog is added.</p>
        <div className="store-controls"><div className="department-tabs" aria-label="Filter by department">{groups.map((group) => <button key={group} className={activeGroup === group ? "active" : ""} onClick={() => { setActiveGroup(group); setWishlistOnly(false); }}>{group === "All" ? `ALL (${products.length})` : `${group.toUpperCase()} (${products.filter((product) => product.group === group).length})`}</button>)}</div><div className="collection-tabs" aria-label="Filter by collection">{collections.map((collection) => <button key={collection} className={!wishlistOnly && activeCollection === collection ? "active" : ""} onClick={() => { setActiveCollection(collection); setWishlistOnly(false); }}>{collection}</button>)}<button className={wishlistOnly ? "active" : ""} onClick={() => setWishlistOnly((value) => !value)}>♡ SAVED ({wishlist.length})</button></div><label className="search-box"><span>⌕</span><input ref={searchInputRef} value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search the store" aria-label="Search products" /></label></div>
        <div className="catalog-caption"><span>{visibleProducts.length} SAMPLE LISTINGS</span><span>{activeGroup === "All" ? "MEN · WOMEN · KIDS" : `${activeGroup.toUpperCase()} EDIT`} · PRICES, OPTIONS & STOCK TO CONFIRM</span></div>
        {visibleProducts.length ? <div className="product-grid">{visibleProducts.map((product) => <ProductCard key={product.id} product={product} onAdd={addToBag} onWishlist={toggleWishlist} wishlisted={wishlist.includes(product.id)} onSizeGuide={setSizeGuide} onOpenDetails={setSelectedProduct} />)}</div> : <p className="empty-results">{wishlistOnly ? "No saved pieces yet. Tap ♡ on a product to keep it here." : "No pieces match that search yet. Try another name or category."}</p>}
      </section>

      <section className="look-section" id="style-ideas"><div className="help-section-heading"><p className="eyebrow">STYLE IT YOUR WAY</p><h2>Complete the look.</h2><p>Pick a piece, then add a matching favourite from the sample catalog.</p></div><div className="look-grid">{[["Street layers", "m-tee", "m-jacket"], ["Weekend easy", "w-tee", "w-denim"], ["Little occasion", "k-shirt", "e-dress"]].map(([title, firstId, secondId]) => { const first = products.find((item) => item.id === firstId)!; const second = products.find((item) => item.id === secondId)!; return <article className="look-card" key={title}><div><span>THE STYLE NOTE</span><h3>{title}</h3><p>{first.name} + {second.name}</p></div><button onClick={() => { addToBag(first, previewVariant(first).size, previewVariant(first).color); addToBag(second, previewVariant(second).size, previewVariant(second).color); }}>ADD BOTH · {money(sellingPrice(first) + sellingPrice(second))} ↗</button></article>; })}</div></section>

      <section className="style-ideas"><div><p className="eyebrow">A LITTLE INSPIRATION</p><h2>What’s the occasion?</h2><p>Browse a few easy starting points for your next outfit.</p></div><div className="idea-links"><button onClick={() => { setActiveGroup("All"); setActiveCollection("STREET"); setWishlistOnly(false); document.querySelector("#shop")?.scrollIntoView({ behavior: "smooth" }); }}>Streetwear & layers ↗</button><button onClick={() => { setActiveGroup("Women"); setActiveCollection("All"); setWishlistOnly(false); document.querySelector("#shop")?.scrollIntoView({ behavior: "smooth" }); }}>Everyday & occasion ↗</button><button onClick={() => { setActiveGroup("Kids"); setActiveCollection("All"); setWishlistOnly(false); document.querySelector("#shop")?.scrollIntoView({ behavior: "smooth" }); }}>Little day-out fits ↗</button></div></section>

      <section className="reviews-section"><div><p className="eyebrow">REAL PEOPLE, REAL FEEDBACK</p><h2>Customer reviews.</h2><p>Verified reviews will show up here after real purchases. We haven’t received any yet, so there are no ratings or customer photos to display.</p></div><span className="review-count">0 VERIFIED REVIEWS</span></section>

      <section className="trust-section" id="help"><div className="help-section-heading"><p className="eyebrow">HERE WHEN YOU NEED US</p><h2>Good to know.</h2><p>Clear info helps everyone shop with confidence.</p></div><div className="trust-grid"><article><span>01 / DELIVERY</span><h3>Delivery updates</h3><p>Order tracking will be available after a delivery partner is connected. Estimated dates shown before launch are examples only.</p></article><article><span>02 / RETURNS</span><h3>Returns & exchanges</h3><p>Please check each seller’s confirmed return window and item conditions before ordering. Final policy details are still to be set.</p></article><article><span>03 / PAYMENT</span><h3>Secure checkout</h3><p>Online payment is not active yet. A payment provider needs to be connected before real orders can be placed.</p></article><article><span>04 / CONTACT</span><h3>Need help?</h3><p>For now, use the site preview to explore styles. Store support details will be added before the shop opens.</p></article></div></section>

      <section id="faqs" className="faq-section"><div className="help-section-heading"><p className="eyebrow">QUICK ANSWERS</p><h2>FAQs.</h2></div><div className="faq-list"><details><summary>How do I choose my size?</summary><p>Open the Size & Fit Guide on a product card and compare the measurements with a similar garment you already own. Product sizes here are sample information.</p></details><details><summary>Are the customer reviews live?</summary><p>There are no verified customer reviews yet. Reviews can be added after real orders and customer feedback.</p></details><details><summary>Can I track an order or request a return?</summary><p>Not yet. Tracking, returns and exchanges need the store and delivery partner to be connected, with the final policies confirmed.</p></details><details><summary>Is checkout accepting real payments?</summary><p>No. Checkout is a preview until an authorized payment provider is configured by a parent or guardian.</p></details></div></section>

      <section className="manifesto"><div className="manifesto-mark">F<span>.</span></div><p>Style your own way.<br /><em>Every single day.</em></p><a href="#about">A LITTLE ABOUT US <span>↗</span></a></section>
      <section className="editorial-banner"><div><p className="eyebrow">GOOD CLOTHES. GOOD MOOD.</p><h2>Made for<br /><em>your moments.</em></h2><a href="#shop" className="button-light">EXPLORE THE STORE <span>↗</span></a></div><div className="editorial-aside"><span>FROM EVERYDAY TO OCCASION</span><p>01 / PICK A FIT<br />02 / MAKE IT YOURS<br />03 / WEAR IT OUT</p></div></section>
      <section id="about" className="about-strip"><span>HELLO, FROM SONI CLOTHES</span><p>Clothes for everyday plans and special moments. Verified product information is being prepared for the collection.</p><a href="#top">BACK TO TOP ↑</a></section>
      <nav className="footer-accordions" aria-label="More store information"><details><summary>INFORMATION</summary><div><a href="#about">About Soni Clothes</a><a href="#help">Store information</a></div></details><details><summary>QUICK LINKS</summary><div><a href="#top">Home</a><a href="#shop" onClick={resetShopFilters}>Shop all styles</a><a href="#new-arrivals">New arrivals</a><a href="#featured-styles">Featured styles</a></div></details><details><summary>HELP & POLICIES</summary><div><a href="#help">Delivery, returns & payment status</a><a href="#faqs">FAQs</a></div></details></nav>
      <footer className="site-footer"><a className="wordmark" href="#top">SONI CLOTHES</a><span>© 2026 SONI CLOTHES</span></footer>

      {sizeGuide && <div className="guide-backdrop" onClick={() => setSizeGuide(null)}><section className="guide-modal" role="dialog" aria-modal="true" aria-labelledby="size-guide-title" onClick={(event) => event.stopPropagation()}><button className="close-drawer guide-close" aria-label="Close size guide" onClick={() => setSizeGuide(null)}>×</button><p className="eyebrow">A BETTER FIT STARTS HERE</p><h2 id="size-guide-title">{sizeGuide} size guide</h2><p>Sample guide only. Always compare with the supplier’s confirmed measurements before buying.</p>{sizeGuide === "Kids" ? <div className="guide-table"><b>Age</b><b>Height (cm)</b><b>Chest (cm)</b>{[["2–3Y","92–98","52–54"],["4–5Y","104–110","56–58"],["6–7Y","116–122","60–64"],["8–9Y","128–134","66–70"],["10–11Y","140–146","72–76"],["12–13Y","152–158","78–82"]].map((row) => row.map((cell, i) => <span key={`${row[0]}-${i}`}>{cell}</span>))}</div> : <div className="guide-table"><b>Size</b><b>Chest (in)</b><b>Waist (in)</b>{(sizeGuide === "Women" ? [["XS","30–32","24–26"],["S","32–34","26–28"],["M","34–36","28–30"],["L","36–39","30–33"],["XL","39–42","33–36"],["XXL","42–45","36–39"]] : [["S","35–37","29–31"],["M","38–40","32–34"],["L","41–43","35–37"],["XL","44–46","38–40"],["XXL","47–49","41–43"],["3XL","50–52","44–46"]]).map((row) => row.map((cell, i) => <span key={`${row[0]}-${i}`}>{cell}</span>))}</div>}<p className="guide-tip">Measure over light clothing. Keep the tape comfortably close, not tight. For kids, use height and chest together. If between sizes, check the garment’s fit notes.</p></section></div>}

      {selectedProduct && <ProductDetailsPanel product={selectedProduct} onClose={() => setSelectedProduct(null)} onAdd={addToBag} onSizeGuide={(group) => { setSizeGuide(group); setSelectedProduct(null); }} />}
      {(bagOpen || checkoutOpen || accountOpen || menuOpen) && <div className="drawer-backdrop" onClick={() => { setBagOpen(false); setCheckoutOpen(false); setAccountOpen(false); setMenuOpen(false); }} />}
      {menuOpen && <aside className="bag-drawer menu-drawer" role="dialog" aria-modal="true" aria-labelledby="menu-panel-title"><div className="drawer-header"><div><p className="eyebrow">SONI CLOTHES / MENU</p><h2 id="menu-panel-title">Shop your way.</h2></div><button className="close-drawer" onClick={() => setMenuOpen(false)} aria-label="Close menu">×</button></div><p className="menu-intro">Choose a department or collection to start browsing.</p><nav className="menu-links" aria-label="Store menu"><a href="#top" onClick={() => setMenuOpen(false)}>Home <span>↗</span></a><a href="#shop" onClick={resetShopFilters}>Shop all styles <span>↗</span></a><a href="#shop" onClick={() => showCollection("Men")}>Men <span>↗</span></a><a href="#shop" onClick={() => showCollection("Women")}>Women <span>↗</span></a><a href="#shop" onClick={() => showCollection("Kids")}>Kids <span>↗</span></a><a href="#shop" onClick={() => showCollection("All", "STREET")}>Street edit <span>↗</span></a><a href="#shop" onClick={() => showCollection("All", "PREMIUM")}>Premium edit <span>↗</span></a><a href="#about" onClick={() => setMenuOpen(false)}>About Soni Clothes <span>↗</span></a><a href="#faqs" onClick={() => setMenuOpen(false)}>FAQs & help <span>↗</span></a></nav><p className="menu-note">Browse the sample collection, save styles and build a guest shopping bag.</p></aside>}
      {bagOpen && <aside className="bag-drawer" aria-label="Shopping bag"><div className="drawer-header"><div><p className="eyebrow">YOUR PICKS</p><h2>Your bag <span>({cartCount})</span></h2></div><button className="close-drawer" onClick={() => setBagOpen(false)} aria-label="Close bag">×</button></div>
        {!cart.length ? <div className="bag-empty"><span>✳</span><p>Your bag is waiting for something good.</p><button className="button-dark" onClick={() => { setBagOpen(false); resetShopFilters(); document.querySelector("#shop")?.scrollIntoView({ behavior: "smooth" }); }}>EXPLORE THE STORE ↗</button></div> : <><div className="bag-items">{cart.map((item) => <article className="bag-item" key={`${item.product.id}-${item.size}-${item.color}`}><div className="bag-thumb">{/* eslint-disable-next-line @next/next/no-img-element */}<img src={item.product.image} alt="" /></div><div className="bag-item-info"><h3>{item.product.name}</h3><p>{variantSummary(item.size, item.color)} · SAMPLE {money(sellingPrice(item.product))}</p><div className="quantity-control"><button onClick={() => changeQuantity(item.product.id, item.size, item.color, -1)} aria-label="Remove one">−</button><span>{item.quantity}</span><button onClick={() => changeQuantity(item.product.id, item.size, item.color, 1)} aria-label="Add one">+</button></div></div><strong>SAMPLE {money(sellingPrice(item.product) * item.quantity)}</strong></article>)}</div><div className="bag-summary"><p><span>Sample subtotal</span><strong>{money(subtotal)}</strong></p><small>Sample prices only. Stock, payment and delivery are not connected yet.</small><button className="button-dark" onClick={() => { setBagOpen(false); setCheckoutOpen(true); setOrderPreview(false); }}>CONTINUE TO CHECKOUT <span>↗</span></button></div></>}
      </aside>}
      {accountOpen && <aside className="bag-drawer account-drawer" role="dialog" aria-modal="true" aria-labelledby="account-panel-title">
        <div className="drawer-header"><div><p className="eyebrow">SONI CLOTHES ACCOUNT</p><h2 id="account-panel-title">{accountView === "login" ? "Login" : accountView === "register" ? "Create account" : "Reset password"}</h2></div><button className="close-drawer" onClick={() => setAccountOpen(false)} aria-label="Close account panel">×</button></div>
        <div className="account-auth">
          {accountView === "login" && <form className="account-auth-form" onSubmit={handleAccountSubmit}>
            <label>Email<input name="email" type="email" placeholder="Email" autoComplete="email" required /></label>
            <label>Password<input name="password" type="password" placeholder="Password" autoComplete="current-password" required /></label>
            <button className="button-dark account-auth-submit" type="submit">Login</button>
            <button className="account-text-link" type="button" onClick={() => { setAccountView("recover"); setAccountMessage(""); }}>Forgot your password?</button>
            <button className="button-dark account-create-button" type="button" onClick={() => { setAccountView("register"); setAccountMessage(""); }}>CREATE ACCOUNT</button>
          </form>}
          {accountView === "register" && <form className="account-auth-form" onSubmit={handleAccountSubmit}>
            <label>Name<input name="name" type="text" autoComplete="name" placeholder="Your name" required /></label>
            <label>Email<input name="email" type="email" autoComplete="email" placeholder="Email" required /></label>
            <label>Password<input name="password" type="password" autoComplete="new-password" placeholder="At least 8 characters" minLength={8} required /></label>
            <label>Confirm password<input name="passwordConfirm" type="password" autoComplete="new-password" placeholder="Confirm password" minLength={8} required /></label>
            <button className="button-dark account-auth-submit" type="submit">CREATE ACCOUNT</button>
            <button className="account-text-link" type="button" onClick={() => { setAccountView("login"); setAccountMessage(""); }}>← Back to Login</button>
          </form>}
          {accountView === "recover" && <form className="account-auth-form" onSubmit={handleAccountSubmit}>
            <p className="account-flow-copy">Enter your account email and we’ll send a reset link once customer accounts are connected.</p>
            <label>Email<input name="email" type="email" autoComplete="email" placeholder="Email" required /></label>
            <button className="button-dark account-auth-submit" type="submit">SEND RESET LINK</button>
            <button className="account-text-link" type="button" onClick={() => { setAccountView("login"); setAccountMessage(""); }}>← Back to Login</button>
          </form>}
          {accountMessage && <p className="account-auth-message" role="status">{accountMessage}</p>}
          <p className="account-auth-disclaimer">Secure account sign-in is being set up. This form does not save or send your password.</p>
          <div className="account-shortcuts"><button onClick={openWishlist}><span>Saved pieces</span><b>{wishlist.length.toString().padStart(2, "0")} <i>↗</i></b></button><button onClick={openBag}><span>Shopping bag</span><b>{cartCount.toString().padStart(2, "0")} <i>↗</i></b></button></div>
          <p className="account-ready"><span /> GUEST SHOPPING IS READY</p>
        </div>
      </aside>}
      {checkoutOpen && <aside className="bag-drawer checkout-drawer" aria-label="Soni Clothes checkout"><div className="drawer-header"><div><p className="eyebrow">SONI CLOTHES CHECKOUT</p><h2>{orderPreview ? "Delivery preview." : "Almost yours."}</h2></div><button className="close-drawer" onClick={() => setCheckoutOpen(false)} aria-label="Close checkout">×</button></div>{orderPreview ? <div className="checkout-success"><span>✓</span><h3>Here’s how delivery updates will look.</h3><p>Sample timeline only. A real order, payment and tracking need connected Shopify and supplier accounts.</p><div className="delivery-timeline"><div className="current"><i>1</i><span><strong>Order placed</strong><small>After Shopify confirms payment</small></span></div><div><i>2</i><span><strong>Preparing your parcel</strong><small>Supplier confirms and packs the item</small></span></div><div><i>3</i><span><strong>On its way</strong><small>Tracking appears after dispatch</small></span></div><div><i>4</i><span><strong>Delivered</strong><small>Updated by the delivery partner</small></span></div></div><button className="button-dark" onClick={() => { setCheckoutOpen(false); setCart([]); }}>BACK TO THE STORE</button></div> : <div className="checkout-content"><p className="preview-notice">Your Soni Clothes checkout is not live yet. Connect the store’s payment and product catalog before accepting orders.</p><div className="checkout-lines">{cart.map((item) => <p key={`${item.product.id}-${item.size}-${item.color}`}><span>{item.quantity} × {item.product.name} · {variantSummary(item.size, item.color)}</span><strong>SAMPLE {money(sellingPrice(item.product) * item.quantity)}</strong></p>)}</div><p className="checkout-total"><span>Sample total</span><strong>{money(subtotal)}</strong></p>{checkoutError && <p className="checkout-error" role="alert">{checkoutError}</p>}<button className="button-dark" disabled={!cart.length || checkoutBusy} onClick={startShopifyCheckout}>{checkoutBusy ? "CONNECTING…" : "CONTINUE TO SECURE CHECKOUT"} <span>↗</span></button><p className="checkout-footnote">Payment, final product variants and stock must be connected first.</p><button className="delivery-preview-link" onClick={() => { setCheckoutError(""); setOrderPreview(true); }}>PREVIEW DELIVERY STATUS</button><button className="back-to-bag" onClick={() => { setCheckoutOpen(false); setBagOpen(true); }}>← BACK TO BAG</button></div>}</aside>}
      {notice && <div className="toast" role="status">✓ &nbsp; {notice}</div>}
    </main>
  );
}
