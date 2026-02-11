"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

interface ReviewFormProps {
  productId: string;
  sellerId: string;
  sellerName: string;
  onSubmit: (rating: number, comment: string) => void;
  onCancel: () => void;
}

export default function ReviewForm({ productId, sellerId, sellerName, onSubmit, onCancel }: ReviewFormProps) {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState("");

  const handleSubmit = () => {
    if (rating === 0) return;
    onSubmit(rating, comment);
  };

  return (
    <div className="bg-card border border-border rounded-2xl p-6 shadow-lg">
      <h3 className="text-xl font-black mb-6">Lascia una recensione per {sellerName}</h3>

      <div className="space-y-6">
        <div className="space-y-3">
          <label className="text-sm font-bold uppercase text-muted-foreground tracking-widest">
            Valutazione
          </label>
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                onClick={() => setRating(star)}
                onMouseEnter={() => setHoverRating(star)}
                onMouseLeave={() => setHoverRating(0)}
                className="transition-transform hover:scale-110"
              >
                <span
                  className={cn(
                    "material-symbols-outlined text-4xl",
                    (hoverRating || rating) >= star ? "text-amber-400 filled-icon" : "text-muted-foreground"
                  )}
                >
                  star
                </span>
              </button>
            ))}
          </div>
          <p className="text-sm text-muted-foreground">
            {rating === 0 ? "Seleziona una valutazione" : rating === 1 ? "Scarso" : rating === 2 ? "Sufficiente" : rating === 3 ? "Buono" : rating === 4 ? "Molto buono" : "Eccellente"}
          </p>
        </div>

        <div className="space-y-3">
          <label className="text-sm font-bold uppercase text-muted-foreground tracking-widest">
            Commento (opzionale)
          </label>
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value.slice(0, 500))}
            rows={4}
            placeholder="Racconta la tua esperienza con questo venditore..."
            className="w-full bg-muted border-none rounded-xl py-4 px-6 focus:ring-2 focus:ring-primary/20 resize-none"
          />
          <div className="text-xs text-muted-foreground text-right">
            {comment.length}/500 caratteri
          </div>
        </div>

        <div className="flex gap-4">
          <button
            onClick={onCancel}
            className="flex-1 py-3 rounded-xl font-bold bg-muted hover:bg-muted/80 transition-colors"
          >
            Annulla
          </button>
          <button
            onClick={handleSubmit}
            disabled={rating === 0}
            className="flex-1 py-3 rounded-xl font-bold bg-primary text-white hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Invia Recensione
          </button>
        </div>

        <p className="text-xs text-muted-foreground text-center">
          La recensione sarà visibile publicamente sul profilo del venditore
        </p>
      </div>
    </div>
  );
}

interface ReviewCardProps {
  review: {
    id: string;
    fromUserId: string;
    rating: number;
    comment: string;
    createdAt: string;
  };
  productId: string;
}

export function ReviewCard({ review, productId }: ReviewCardProps) {
  const { MOCK_USERS, MOCK_PRODUCTS } = require("@/lib/constants");
  const reviewer = MOCK_USERS[review.fromUserId];
  const product = MOCK_PRODUCTS.find((p: any) => p.id === productId);

  return (
    <div className="bg-card border border-border rounded-2xl p-6 shadow-sm">
      <div className="flex gap-4 mb-4">
        <img
          src={reviewer?.avatar}
          alt={reviewer?.name}
          className="size-14 rounded-2xl object-cover shrink-0"
        />
        <div className="flex-1">
          <div className="flex items-center justify-between mb-1">
            <h4 className="font-bold text-lg">{reviewer?.name}</h4>
            <span className="text-xs text-muted-foreground font-bold uppercase">
              {new Date(review.createdAt).toLocaleDateString("it-IT", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </span>
          </div>
          <div className="flex gap-0.5 text-amber-400">
            {[1, 2, 3, 4, 5].map((star) => (
              <span
                key={star}
                className={cn(
                  "material-symbols-outlined text-base",
                  star <= review.rating ? "filled-icon" : "text-muted-foreground"
                )}
              >
                star
              </span>
            ))}
          </div>
        </div>
      </div>
      <p className="text-muted-foreground font-medium leading-relaxed">{review.comment}</p>
      {product && (
        <div className="flex items-center gap-3 mt-4 pt-4 border-t border-border">
          <img src={product.imageUrl} alt={product.title} className="size-12 rounded-xl object-cover" />
          <div className="text-sm">
            <p className="font-bold">{product.title}</p>
            <p className="text-muted-foreground">€{product.price.toFixed(2)}</p>
          </div>
        </div>
      )}
    </div>
  );
}

interface ReviewStatsProps {
  rating: number;
  reviewCount: number;
}

export function ReviewStats({ rating, reviewCount }: ReviewStatsProps) {
  const { MOCK_REVIEWS, MOCK_USERS } = require("@/lib/constants");
  const userReviews = MOCK_REVIEWS.filter((r: any) => r.toUserId === MOCK_USERS["u1"].id);
  
  const positiveReviews = userReviews.filter((r: any) => r.rating >= 4);
  const positivePercentage = userReviews.length > 0 
    ? Math.round((positiveReviews.length / userReviews.length) * 100) 
    : 0;

  const ratingDistribution = [5, 4, 3, 2, 1].map((stars) => {
    const count = userReviews.filter((r: any) => r.rating === stars).length;
    const percentage = userReviews.length > 0 ? (count / userReviews.length) * 100 : 0;
    return { stars, count, percentage };
  });

  return (
    <div className="bg-card border border-border rounded-2xl p-6 shadow-sm">
      <h3 className="text-xl font-black mb-6">Statistiche Recensioni</h3>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
        <div className="text-center">
          <p className="text-4xl font-black text-primary">{rating}</p>
          <p className="text-sm text-muted-foreground uppercase font-bold mt-1">Media</p>
        </div>
        <div className="text-center">
          <p className="text-4xl font-black text-green-500">{positivePercentage}%</p>
          <p className="text-sm text-muted-foreground uppercase font-bold mt-1">Positivi</p>
        </div>
        <div className="text-center">
          <p className="text-4xl font-black">{reviewCount}</p>
          <p className="text-sm text-muted-foreground uppercase font-bold mt-1">Totali</p>
        </div>
        <div className="text-center">
          <p className="text-4xl font-black">
            {userReviews.filter((r: any) => r.rating === 5).length}
          </p>
          <p className="text-sm text-muted-foreground uppercase font-bold mt-1">5 Stelle</p>
        </div>
      </div>

      <div className="space-y-3">
        {ratingDistribution.map((dist) => (
          <div key={dist.stars} className="flex items-center gap-3">
            <span className="text-sm font-bold w-12">{dist.stars} stelle</span>
            <div className="flex-1 h-3 bg-muted rounded-full overflow-hidden">
              <div
                className="h-full bg-amber-400 rounded-full transition-all"
                style={{ width: `${dist.percentage}%` }}
              />
            </div>
            <span className="text-sm text-muted-foreground w-8 text-right">{dist.count}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
