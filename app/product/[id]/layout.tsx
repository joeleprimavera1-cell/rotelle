import { Metadata } from "next";
import { CATEGORIES } from "@/lib/constants";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const resolvedParams = await params;

  try {
    const baseUrl = process.env.NEXTAUTH_URL || 'http://localhost:3000';
    const response = await fetch(`${baseUrl}/api/products/${resolvedParams.id}`, {
      cache: 'no-store',
    });

    if (!response.ok) {
      return {
        title: "Annuncio non trovato - Rotella.com",
        description: "L'annuncio che stai cercando non esiste o è stato rimosso.",
      };
    }

    const product = await response.json();
    const category = CATEGORIES.find((c) => c.id === product.category);
    const images = product.images?.length > 0
      ? product.images.map((img: any) => img.url)
      : [product.imageUrl];
    const primaryImage = images[0];

    return {
      title: `${product.title} - €${product.price} | Rotella.com`,
      description: `${product.title} - ${product.condition}. ${product.description?.slice(0, 150) || ""}... Vendi su Rotella.com, il marketplace del pattinaggio.`,
      keywords: [product.title, product.brand || "", category?.name || product.category, "pattini usati", "pattinaggio"],
      openGraph: {
        title: `${product.title} - €${product.price}`,
        description: `${product.title} - ${product.condition}. ${product.description?.slice(0, 150) || ""}`,
        url: `${baseUrl}/product/${product.id}`,
        siteName: "Rotella.com",
        locale: "it_IT",
        type: "website",
        images: [
          {
            url: primaryImage,
            width: 1200,
            height: 630,
            alt: product.title,
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title: `${product.title} - €${product.price}`,
        description: `${product.title} - ${product.condition}. ${product.description?.slice(0, 100) || ""}`,
        images: [primaryImage],
      },
      alternates: {
        canonical: `${baseUrl}/product/${product.id}`,
      },
    };
  } catch (error) {
    console.error("Error generating product metadata:", error);
    return {
      title: "Annuncio non trovato - Rotella.com",
      description: "L'annuncio che stai cercando non esiste o è stato rimosso.",
    };
  }
}

export default function ProductLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
