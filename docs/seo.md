# SEO notes

Researched December 2026 from public web searches. There is no search volume data here: that needs
Google Search Console or Keyword Planner access. Treat the priorities below as judgement.

## What we found

- Sri Lankan soya meat listings are described as "soya meat", with "TVP" and "textured soya protein" as
  secondary terms. Flavour and pack weight are part of almost every listing title.
- The results we saw were mostly marketplace listings (Kapruka, eBay) and larger brands (Lankasoy, Delmege,
  Raigam, Keells). Few pages explained the product and also spoke to shops, which is the gap `/soya-meat` fills.
- A search for wholesale distributors returned manufacturers and export directories, and named no distributor.
- Recipe searches agree on the method: soak in hot water, squeeze, then simmer in the gravy.

## Which page targets what

| Page | Main topic | Also covers |
| --- | --- | --- |
| `/` | Lakshan Food Products, Lak Soya | soya meat, noodles and spices maker |
| `/soya-meat` | soya meat Sri Lanka | flavours, pack sizes, how to cook soya meat curry, සෝයා මීට් |
| `/products` | product range | noodles, curry powder, spiced tea, string hopper flour |
| `/contact` | wholesale enquiries | supply for shops, supermarkets, distributors |

## Choices worth knowing

- **No Product structured data.** Google needs a price, review or rating for it, and the site has none.
  Add it if prices are ever published. Never add invented reviews.
- **No FAQ structured data.** Google no longer shows FAQ rich results. The questions are there for readers.
- **No page per flavour.** Nine nearly identical pages would be thin. Split one out once it has its own
  photos, ingredients and recipe.

## Before and after launch

1. Set `NEXT_PUBLIC_SITE_URL` to the real domain, e.g. `https://www.example.com`, then build. Without it the
   sitemap and canonical links use the Vercel production address, or `localhost` outside Vercel.
2. Verify the site in Google Search Console and submit `/sitemap.xml`.
3. Create a Google Business Profile with the same name, address and phone numbers as the footer.
4. Ask shops that stock Lak Soya, and the EDB exporters directory, to list the company with a link.
5. Replace the drawn packs with real photos (`image` in `lib/products.ts`) and add ingredients, allergens and
   any certifications. Buyers look for these, and we did not want to guess them.

## Sources

- [Google: product snippet data](https://developers.google.com/search/docs/appearance/structured-data/product-snippet)
- [Google: organization data](https://developers.google.com/search/docs/appearance/structured-data/organization)
- [Google: site names](https://developers.google.com/search/docs/appearance/site-names)
- [Search Engine Land: end of FAQ rich results](https://searchengineland.com/google-to-no-longer-support-faq-rich-results-476957)
- [Sunday Times: Lankasoy](https://www.sundaytimes.lk/150830/business-times/lankasoy-celebrates-25-years-of-quality-products-in-sri-lanka-162063.html)
- [Kapruka: a typical soya meat listing](https://www.kapruka.com/buyonline/ruhunu-curry-soya-meat-50g/kid/ef_pc_groc0v2313p00033)
- [Sri Lanka EDB: exporters directory](https://www.srilankabusiness.com/exporters-directory/company-profiles/convenience-foods-lanka-plc/)
- [Island Smile: soya meat curry](https://www.islandsmile.org/?p=10557)
- [Hungry Lankan: soy meat curry](https://www.hungrylankan.com/recipes/sri-lankan-soy-meat-tvp-curry/)
