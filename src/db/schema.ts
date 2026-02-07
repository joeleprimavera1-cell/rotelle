import { pgTable, text, timestamp, boolean, index, integer, pgNumeric } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';

export const users = pgTable(
  'users',
  {
    id: text('id').primaryKey(),
    email: text('email').notNull().unique(),
    password_hash: text('password_hash').notNull(),
    name: text('name').notNull(),
    nickname: text('nickname'),
    bio: text('bio'),
    avatar_url: text('avatar_url'),
    region: text('region'),
    province: text('province'),
    city: text('city'),
    email_verified: boolean('email_verified').notNull().default(false),
    phone: text('phone'),
    phone_verified: boolean('phone_verified').notNull().default(false),
    created_at: timestamp('created_at').notNull().defaultNow(),
  },
  (table) => ({
    emailIdx: index('users_email_idx').on(table.email),
  })
);

export const usersRelations = relations(users, ({ many }) => ({
  listings: many(listings),
  sentMessages: many(messages, { relation: 'sentMessages' }),
  receivedMessages: many(messages, { relation: 'receivedMessages' }),
  sentFeedbacks: many(feedbacks, { relation: 'sentFeedbacks' }),
  receivedFeedbacks: many(feedbacks, { relation: 'receivedFeedbacks' }),
  favorites: many(favorites),
  savedSearches: many(savedSearches),
}));

export const categories = pgTable(
  'categories',
  {
    id: text('id').primaryKey(),
    name: text('name').notNull(),
    slug: text('slug').notNull().unique(),
    description: text('description'),
    icon: text('icon'),
    parent_id: text('parent_id'),
    sort_order: integer('sort_order').notNull().default(0),
    created_at: timestamp('created_at').notNull().defaultNow(),
  },
  (table) => ({
    slugIdx: index('categories_slug_idx').on(table.slug),
    parentIdIdx: index('categories_parent_id_idx').on(table.parent_id),
  })
);

export const categoriesRelations = relations(categories, ({ one, many }) => ({
  parent: one(categories, {
    fields: [categories.parent_id],
    references: [categories.id],
  }),
  children: many(categories),
  listings: many(listings),
}));

// Listing condition enum values
export const listingCondition = ['nuovo', 'come_nuovo', 'buono', 'accettabile'] as const;
export type ListingCondition = (typeof listingCondition)[number];

// Listing status enum values
export const listingStatus = ['active', 'sold', 'archived', 'pending_moderation'] as const;
export type ListingStatus = (typeof listingStatus)[number];

export const listings = pgTable(
  'listings',
  {
    id: text('id').primaryKey(),
    user_id: text('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
    title: text('title').notNull(),
    description: text('description').notNull(),
    category_id: text('category_id').notNull().references(() => categories.id, { onDelete: 'restrict' }),
    subcategory_id: text('subcategory_id').references(() => categories.id, { onDelete: 'restrict' }),
    condition: text('condition').notNull().$type<ListingCondition>(),
    price: pgNumeric('price', { precision: 10, scale: 2 }),
    price_negotiable: boolean('price_negotiable').notNull().default(false),
    is_free: boolean('is_free').notNull().default(false),
    region: text('region'),
    province: text('province'),
    city: text('city'),
    slug: text('slug').notNull().unique(),
    status: text('status').notNull().$type<ListingStatus>().default('pending_moderation'),
    views_count: integer('views_count').notNull().default(0),
    sold_at: timestamp('sold_at'),
    promoted_until: timestamp('promoted_until'),
    gallery_active: boolean('gallery_active').notNull().default(false),
    urgent_active: boolean('urgent_active').notNull().default(false),
    created_at: timestamp('created_at').notNull().defaultNow(),
    updated_at: timestamp('updated_at').notNull().defaultNow(),
  },
  (table) => ({
    statusIdx: index('listings_status_idx').on(table.status),
    createdAtIdx: index('listings_created_at_idx').on(table.created_at),
    categoryIdIdx: index('listings_category_id_idx').on(table.category_id),
    promotedUntilIdx: index('listings_promoted_until_idx').on(table.promoted_until),
    slugIdx: index('listings_slug_idx').on(table.slug),
  })
);

export const listingsRelations = relations(listings, ({ one, many }) => ({
  user: one(users, {
    fields: [listings.user_id],
    references: [users.id],
  }),
  category: one(categories, {
    fields: [listings.category_id],
    references: [categories.id],
  }),
  subcategory: one(categories, {
    fields: [listings.subcategory_id],
    references: [categories.id],
  }),
  listingSpecifics: one(listingSpecifics, {
    fields: [listings.id],
    references: [listingSpecifics.listing_id],
  }),
  listingImages: many(listingImages),
  messages: many(messages),
  feedbacks: many(feedbacks),
  favorites: many(favorites),
}));

export const listingSpecifics = pgTable(
  'listing_specifics',
  {
    id: text('id').primaryKey(),
    listing_id: text('listing_id').notNull().references(() => listings.id, { onDelete: 'cascade' }),
    size: text('size'),
    brand: text('brand'),
    level: text('level'),
    purchase_year: integer('purchase_year'),
    km_driven: integer('km_driven'),
    youtube_url: text('youtube_url'),
  },
  (table) => ({
    listingIdIdx: index('listing_specifics_listing_id_idx').on(table.listing_id),
  })
);

export const listingSpecificsRelations = relations(listingSpecifics, ({ one }) => ({
  listing: one(listings, {
    fields: [listingSpecifics.listing_id],
    references: [listings.id],
  }),
}));

export const listingImages = pgTable(
  'listing_images',
  {
    id: text('id').primaryKey(),
    listing_id: text('listing_id').notNull().references(() => listings.id, { onDelete: 'cascade' }),
    image_url: text('image_url').notNull(),
    sort_order: integer('sort_order').notNull().default(0),
  },
  (table) => ({
    listingIdIdx: index('listing_images_listing_id_idx').on(table.listing_id),
  })
);

export const listingImagesRelations = relations(listingImages, ({ one }) => ({
  listing: one(listings, {
    fields: [listingImages.listing_id],
    references: [listings.id],
  }),
}));

export const messages = pgTable(
  'messages',
  {
    id: text('id').primaryKey(),
    sender_id: text('sender_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
    receiver_id: text('receiver_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
    listing_id: text('listing_id').references(() => listings.id, { onDelete: 'cascade' }),
    content: text('content').notNull(),
    read_at: timestamp('read_at'),
    created_at: timestamp('created_at').notNull().defaultNow(),
  },
  (table) => ({
    receiverIdIdx: index('messages_receiver_id_idx').on(table.receiver_id),
    readAtIdx: index('messages_read_at_idx').on(table.read_at),
    createdAtIdx: index('messages_created_at_idx').on(table.created_at),
  })
);

export const messagesRelations = relations(messages, ({ one }) => ({
  sender: one(users, {
    fields: [messages.sender_id],
    references: [users.id],
    relation: 'sentMessages',
  }),
  receiver: one(users, {
    fields: [messages.receiver_id],
    references: [users.id],
    relation: 'receivedMessages',
  }),
  listing: one(listings, {
    fields: [messages.listing_id],
    references: [listings.id],
  }),
}));

export const feedbacks = pgTable(
  'feedbacks',
  {
    id: text('id').primaryKey(),
    from_user_id: text('from_user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
    to_user_id: text('to_user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
    listing_id: text('listing_id').references(() => listings.id, { onDelete: 'cascade' }),
    rating: integer('rating').notNull(),
    comment: text('comment'),
    created_at: timestamp('created_at').notNull().defaultNow(),
  },
  (table) => ({
    toUserIdIdx: index('feedbacks_to_user_id_idx').on(table.to_user_id),
    ratingIdx: index('feedbacks_rating_idx').on(table.rating),
    fromUserListingUnique: index('feedbacks_from_user_listing_unique').on(table.from_user_id, table.listing_id),
  })
);

export const feedbacksRelations = relations(feedbacks, ({ one }) => ({
  fromUser: one(users, {
    fields: [feedbacks.from_user_id],
    references: [users.id],
    relation: 'sentFeedbacks',
  }),
  toUser: one(users, {
    fields: [feedbacks.to_user_id],
    references: [users.id],
    relation: 'receivedFeedbacks',
  }),
  listing: one(listings, {
    fields: [feedbacks.listing_id],
    references: [listings.id],
  }),
}));

export const favorites = pgTable(
  'favorites',
  {
    id: text('id').primaryKey(),
    user_id: text('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
    listing_id: text('listing_id').notNull().references(() => listings.id, { onDelete: 'cascade' }),
    created_at: timestamp('created_at').notNull().defaultNow(),
  },
  (table) => ({
    userIdListingIdUnique: index('favorites_user_listing_unique').on(table.user_id, table.listing_id),
    userIdIdx: index('favorites_user_id_idx').on(table.user_id),
    listingIdIdx: index('favorites_listing_id_idx').on(table.listing_id),
  })
);

export const favoritesRelations = relations(favorites, ({ one }) => ({
  user: one(users, {
    fields: [favorites.user_id],
    references: [users.id],
  }),
  listing: one(listings, {
    fields: [favorites.listing_id],
    references: [listings.id],
  }),
}));

export const savedSearches = pgTable(
  'saved_searches',
  {
    id: text('id').primaryKey(),
    user_id: text('user_id').notNull().references(() => users.id, { onDelete: 'cascade' }),
    name: text('name').notNull(),
    filters_json: text('filters_json').notNull(),
    notification_frequency: text('notification_frequency').notNull().default('disabled'),
    created_at: timestamp('created_at').notNull().defaultNow(),
  },
  (table) => ({
    userIdIdx: index('saved_searches_user_id_idx').on(table.user_id),
  })
);

export const savedSearchesRelations = relations(savedSearches, ({ one }) => ({
  user: one(users, {
    fields: [savedSearches.user_id],
    references: [users.id],
  }),
}));
