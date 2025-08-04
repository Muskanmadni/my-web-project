import { groq} from "next-sanity";

import { client } from "../../sanityClient";

export async function ProductData() {
  return client.fetch(
    groq`
      *[_type == "product"]{
        _id,
        name,
        "slug": slug.current,
        price,
        quantity,
        tags,
        description,
        features,
        category->{ name, "slug": slug.current },
        "imageURL": image.asset->url
      }
    `
  );
}

export async function CategoryData() {
  return client.fetch(
    groq`
      *[_type == "category"]{
        name,
        "slug": slug.current
      }
    `
  );
}
