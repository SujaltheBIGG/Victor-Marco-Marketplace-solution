import type { SeedCatalogItem } from "./seed-catalog"

type CategoryCopy = {
  story: string
  highlights: string[]
  materials: string[]
  fit: string
  care: string[]
  quote: string
}

const COPY: Record<SeedCatalogItem["category"], CategoryCopy> = {
  Sandals: {
    story:
      "Built for long summer days, this sandal pairs a contoured footbed with adjustable straps so it moulds to your foot over the first few wears. The outsole is flexible enough for city walking yet grippy on wet boardwalks and poolside tiles.",
    highlights: [
      "Anatomically shaped footbed with deep heel cup and raised toe bar",
      "Adjustable buckles for a secure, personalised fit",
      "Lightweight EVA outsole with slip-resistant tread",
      "Breathable suede lining that wicks moisture",
    ],
    materials: [
      "Upper: premium leather or vegan microfibre, depending on colourway",
      "Footbed: cork and natural latex blend",
      "Outsole: EVA",
    ],
    fit: "True to size. If you are between sizes, choose the smaller one: the footbed relaxes slightly with wear.",
    care: [
      "Wipe the upper with a soft, damp cloth.",
      "Let the sandal dry naturally, away from direct heat.",
      "Reseal the cork edge every few months to keep it supple.",
    ],
    quote: "The kind of sandal you forget you are wearing until someone asks where you got it.",
  },
  Sneakers: {
    story:
      "A modern take on a heritage silhouette, reworked with a cushioned midsole and a padded collar for all-day comfort. It is equally at home on the commute, at the office or on a weekend city break.",
    highlights: [
      "Cushioned midsole that absorbs impact without feeling mushy",
      "Padded collar and tongue for a locked-in feel",
      "Durable rubber cupsole with herringbone traction",
      "Removable insole that works with custom orthotics",
    ],
    materials: [
      "Upper: canvas, suede or leather overlays",
      "Lining: recycled polyester mesh",
      "Outsole: vulcanised natural rubber",
    ],
    fit: "True to size with a medium width. For wide feet, go half a size up.",
    care: [
      "Brush off dry dirt before cleaning.",
      "Spot clean with mild soap and lukewarm water.",
      "Stuff with paper and air dry; never put them in the dryer.",
    ],
    quote: "Clean lines, honest materials and a sole that goes the distance.",
  },
  Boots: {
    story:
      "Designed for changing seasons, this boot combines a water-resistant upper with a warm lining and a lug sole that grips on wet leaves and cobblestones. It breaks in quickly and only gets better with age.",
    highlights: [
      "Water-resistant upper with sealed seams",
      "Warm, breathable lining for cold mornings",
      "Deep-lug rubber outsole for traction on uneven ground",
      "Pull tab and side zip for easy on and off",
    ],
    materials: [
      "Upper: waxed leather or suede",
      "Lining: wool blend",
      "Outsole: high-abrasion rubber",
    ],
    fit: "Runs slightly large. Choose half a size down if you plan to wear thin socks.",
    care: [
      "Remove mud with a stiff brush once dry.",
      "Condition the leather every season.",
      "Use a waterproofing spray before the first wear.",
    ],
    quote: "Made for the walk home in the rain, and every walk after that.",
  },
  Sport: {
    story:
      "Engineered for movement, this shoe balances responsive cushioning with a stable base so you can switch between training, running and recovery without changing pairs. The knit upper stretches where you need it and supports where you do not.",
    highlights: [
      "Responsive foam midsole with energy return",
      "Engineered knit upper for targeted breathability",
      "Heel counter that keeps your stride stable",
      "Reflective details for low-light visibility",
    ],
    materials: [
      "Upper: engineered knit with TPU overlays",
      "Midsole: responsive EVA foam",
      "Outsole: carbon rubber in high-wear zones",
    ],
    fit: "True to size with a snug midfoot. Try a half size up for long-distance runs.",
    care: [
      "Loosen the laces fully before taking them off.",
      "Hand wash the upper; remove the insole to dry it separately.",
      "Rotate with a second pair to let the foam recover.",
    ],
    quote: "Light enough for race day, tough enough for every day in between.",
  },
  Accessories: {
    story:
      "The finishing touch for your favourite pair. Thoughtfully designed and made to last, this accessory keeps your footwear looking and feeling its best, season after season.",
    highlights: [
      "Designed to fit most shoe sizes and styles",
      "Durable construction for everyday use",
      "Compact enough to take anywhere",
      "Packaged in recyclable materials",
    ],
    materials: [
      "Main material: recycled and responsibly sourced fibres",
      "Details: metal or natural fittings",
    ],
    fit: "One size fits most. See the size guide for exact dimensions.",
    care: [
      "Clean with a dry or slightly damp cloth.",
      "Store in a cool, dry place.",
    ],
    quote: "Small details that make a big difference.",
  },
  "Home and Living": {
    story:
      "Useful pieces for making everyday spaces feel considered, comfortable, and personal.",
    highlights: [
      "Designed for everyday use",
      "A versatile shape that works across different spaces",
      "Thoughtful details with a clean finish",
      "Selected from independent marketplace sellers",
    ],
    materials: ["Materials and finishes vary by item; see the seller's product details."],
    fit: "Check the product dimensions and care details before ordering.",
    care: ["Follow the care guidance provided by the seller."],
    quote: "Good design earns its place in the everyday.",
  },
  Electronics: {
    story:
      "Practical technology selected for useful features, straightforward setup, and everyday routines.",
    highlights: [
      "Designed to fit into daily routines",
      "Clear, practical controls",
      "A considered balance of form and function",
      "Sold by an independent marketplace seller",
    ],
    materials: ["Components and included accessories vary by item; check the seller's details."],
    fit: "Review compatibility, included accessories, and specifications before ordering.",
    care: ["Follow the setup, charging, and care instructions supplied with the product."],
    quote: "Useful technology should feel easy to live with.",
  },
  Fashion: {
    story:
      "Easy-to-wear pieces from independent sellers, selected for everyday comfort and repeat use.",
    highlights: [
      "Versatile styling for daily wear",
      "Comfortable shapes and considered details",
      "Designed to pair with pieces you already own",
      "Available from independent marketplace sellers",
    ],
    materials: ["Fabric and material details are listed by the seller."],
    fit: "Check the seller's measurements and size guidance before ordering.",
    care: ["Follow the care label and seller guidance for the specific item."],
    quote: "A good everyday piece makes getting dressed simpler.",
  },
  "Beauty and Wellness": {
    story:
      "Everyday care and wellness finds from independent sellers, chosen to make routines feel a little more considered.",
    highlights: [
      "Easy to add to an everyday routine",
      "Clear product details from the seller",
      "A considered selection of independent labels",
      "Check ingredients and usage guidance before purchase",
    ],
    materials: ["Ingredients and packaging details are provided by the seller."],
    fit: "Review the product description and ingredient list to make sure it suits your needs.",
    care: ["Use as directed and follow the storage guidance on the product."],
    quote: "Small rituals can make everyday care feel more personal.",
  },
  "Sports and Outdoors": {
    story:
      "Practical gear for movement, fresh air, and the routines that help you feel your best.",
    highlights: [
      "Designed for regular use",
      "Practical details for training or time outdoors",
      "Easy to bring along on everyday plans",
      "Sold by independent marketplace sellers",
    ],
    materials: ["Materials and specifications vary by item; see the seller's product details."],
    fit: "Review the dimensions and activity guidance before ordering.",
    care: ["Follow the cleaning and care instructions provided by the seller."],
    quote: "The right gear makes it easier to get out there.",
  },
}

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")

const list = (tag: "ul" | "ol", items: string[]) =>
  `<${tag}>${items.map((item) => `<li><p>${escapeHtml(item)}</p></li>`).join("")}</${tag}>`

export const buildProductDescription = (item: SeedCatalogItem): string => {
  const copy = COPY[item.category]
  const title = escapeHtml(item.title)
  const image = item.images[0]

  return [
    `<p>${escapeHtml(item.description)} ${escapeHtml(copy.story)}</p>`,
    image ? `<p><img src="${escapeHtml(image)}" alt="${title}"></p>` : "",
    `<h2>Why you will love it</h2>`,
    list("ul", copy.highlights),
    `<blockquote><p>${escapeHtml(copy.quote)}</p></blockquote>`,
    `<h2>Materials</h2>`,
    list("ul", copy.materials),
    `<p>Colourway: <strong>${escapeHtml(item.colorway)}</strong>. Designed by <em>${escapeHtml(item.brand)}</em>.</p>`,
    `<h3>Product details</h3>`,
    `<p>${escapeHtml(copy.fit)}</p>`,
    `<h3>Care instructions</h3>`,
    list("ol", copy.care),
  ].join("")
}
