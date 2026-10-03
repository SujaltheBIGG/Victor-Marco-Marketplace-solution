import Image from "next/image"
import { HttpTypes } from "@medusajs/types"

import LocalizedClientLink from "@/components/molecules/LocalizedLink/LocalizedLink"
import { getProductPrice } from "@/lib/helpers/get-product-price"

export const ProductTile = ({ product }: { product: HttpTypes.StoreProduct }) => {
  const { cheapestPrice } = getProductPrice({ product })
  const title = product.title || "Product"
  const isDiscounted =
    cheapestPrice && cheapestPrice.calculated_price !== cheapestPrice.original_price

  return (
    <article
      className="group/tile relative flex h-full flex-col overflow-hidden border border-border bg-surface transition-colors duration-150 hover:border-cta"
      data-testid="product-tile"
      data-product-handle={product.handle}
    >
      <div className="relative aspect-square overflow-hidden bg-surface-subtle">
        <Image
          src={product.thumbnail ? decodeURIComponent(product.thumbnail) : "/images/placeholder.svg"}
          alt={title}
          fill
          sizes="(min-width: 1024px) 248px, (min-width: 640px) 30vw, 44vw"
          className="object-cover"
        />
      </div>
      <div className="flex flex-1 flex-col gap-1.5 p-3">
        <h3 className="text-small font-medium text-fg">
          <LocalizedClientLink
            href={`/products/${product.handle}`}
            className="line-clamp-2 after:absolute after:inset-0 after:content-[''] hover:text-heading"
            data-testid="product-tile-link"
          >
            {title}
          </LocalizedClientLink>
        </h3>
        {cheapestPrice && (
          <div className="mt-auto flex items-baseline gap-2 pt-1">
            <span className="font-display text-h3 font-medium tabular-nums text-heading">
              {cheapestPrice.calculated_price}
            </span>
            {isDiscounted && (
              <span className="text-small tabular-nums text-muted line-through">
                {cheapestPrice.original_price}
              </span>
            )}
          </div>
        )}
      </div>
    </article>
  )
}
