import { Metadata } from "next";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const resolvedParams = await params;

  try {
    const baseUrl = process.env.NEXTAUTH_URL || 'http://localhost:3000';
    const response = await fetch(`${baseUrl}/api/users/${resolvedParams.id}`, {
      cache: 'no-store',
    });

    if (!response.ok) {
      return {
        title: "Utente non trovato - Rotella.com",
        description: "L'utente che stai cercando non esiste o è stato rimosso.",
      };
    }

    const user = await response.json();

    return {
      title: `${user.name} (@${user.username}) | Rotella.com`,
      description: `Profilo di ${user.name} su Rotella.com. ${user.productsCount || 0} annunci attivi, ${user.reviewCount || 0} recensioni con rating ${user.ratingAvg || 0}/5. Vendi e compra attrezzatura da pattinaggio.`,
      openGraph: {
        title: `${user.name} (@${user.username}) - Venditore su Rotella.com`,
        description: `${user.name} ha ${user.productsCount || 0} annunci attivi e rating ${user.ratingAvg || 0}/5. Vedi il profilo e gli annunci.`,
        url: `${baseUrl}/profile/${user.id}`,
        siteName: "Rotella.com",
        locale: "it_IT",
        type: "profile",
        images: [
          {
            url: user.avatar || "https://via.placeholder.com/400",
            width: 400,
            height: 400,
            alt: user.name,
          },
        ],
      },
      twitter: {
        card: "summary",
        title: `${user.name} (@${user.username})`,
        description: `${user.name} - Rating ${user.ratingAvg || 0}/5 con ${user.reviewCount || 0} recensioni.`,
        images: [user.avatar || "https://via.placeholder.com/400"],
      },
      alternates: {
        canonical: `${baseUrl}/profile/${user.id}`,
      },
    };
  } catch (error) {
    console.error("Error generating user metadata:", error);
    return {
      title: "Utente non trovato - Rotella.com",
      description: "L'utente che stai cercando non esiste o è stato rimosso.",
    };
  }
}

export default function ProfileLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
