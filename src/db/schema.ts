import { pgTable, text, timestamp, boolean, index, integer } from 'drizzle-orm/pg-core';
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
  // Relations will be added as we create more tables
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
}));
