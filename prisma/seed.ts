import { PrismaClient } from '@prisma/client'
import { MOCK_USERS, MOCK_PRODUCTS, MOCK_REVIEWS, MOCK_CONVERSATIONS, MOCK_MESSAGES } from '../lib/constants'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Starting seed with mock data...')

  console.log('👥 Creating users...')
  for (const [key, user] of Object.entries(MOCK_USERS)) {
    const passwordHash = user.password ? await bcrypt.hash(user.password, 10) : null

    await prisma.user.upsert({
      where: { email: user.email },
      update: {},
      create: {
        id: user.id,
        email: user.email,
        emailVerified: user.emailVerified ? new Date() : null,
        passwordHash,
        name: user.name,
        username: user.username.replace('@', ''),
        avatar: user.avatar,
        bio: user.bio,
        location: user.location,
        phoneVerified: user.phoneVerified || false,
        isTopSeller: user.isTopSeller || false,
        ratingAvg: user.rating,
        reviewCount: user.reviewCount,
        productsCount: user.activeListings,
        soldCount: user.soldListings,
        authProvider: user.authProvider || 'email',
      },
    })
  }

  console.log('🛍️  Creating products...')
  for (const product of MOCK_PRODUCTS) {
    const conditionMap: Record<string, any> = {
      'Nuovo': 'Nuovo',
      'Come nuovo': 'ComeNuovo',
      'Ottimo stato': 'OttimoStato',
      'Usato': 'Usato',
    }

    const levelMap: Record<string, any> = {
      'Principiante': 'Principiante',
      'Intermedio': 'Intermedio',
      'Avanzato': 'Avanzato',
      'Professionista': 'Professionista',
    }

    const promotionTypeMap: Record<string, any> = {
      'evidenza': 'evidenza',
      'galleria': 'galleria',
      'urgente': 'urgente',
    }

    const createdProduct = await prisma.product.create({
      data: {
        id: product.id,
        title: product.title,
        description: product.description || '',
        price: product.price,
        condition: conditionMap[product.condition] || product.condition,
        category: product.category,
        subcategory: product.subcategory || null,
        brand: product.brand || null,
        size: product.size || null,
        level: product.level ? levelMap[product.level] : null,
        yearPurchased: product.yearPurchased || null,
        kmDriven: product.kmDriven || null,
        youtubeUrl: product.youtubeUrl || null,
        location: product.location,
        status: product.status === 'attivo' ? 'attivo' : 'attivo',
        views: product.views,
        shippingAvailable: product.shippingAvailable,
        negotiable: product.negotiable,
        isGift: product.isGift,
        isPromoted: product.isPromoted || false,
        promotionType: product.promotionType ? promotionTypeMap[product.promotionType] : null,
        userId: product.sellerId,
        images: {
          create: product.images.map((url, i) => ({
            url,
            order: i,
          })),
        },
      },
    })
  }

  console.log('💬 Creating conversations and messages...')
  for (const conv of MOCK_CONVERSATIONS) {
    await prisma.conversation.upsert({
      where: { id: conv.id },
      update: {},
      create: {
        id: conv.id,
        productId: conv.productId,
        lastMessage: conv.lastMessage,
        unreadCount: conv.unreadCount,
        participants: {
          create: conv.participants.map((userId) => ({
            userId,
          })),
        },
      },
    })
  }

  for (const [convId, messages] of Object.entries(MOCK_MESSAGES)) {
    for (const msg of messages) {
      await prisma.message.create({
        data: {
          id: msg.id,
          text: msg.text,
          senderId: msg.senderId,
          receiverId: msg.receiverId,
          conversationId: convId,
          read: msg.read,
        },
      })
    }
  }

  console.log('⭐ Creating reviews...')
  for (const review of MOCK_REVIEWS) {
    await prisma.review.create({
      data: {
        id: review.id,
        rating: review.rating,
        comment: review.comment,
        fromUserId: review.fromUserId,
        toUserId: review.toUserId,
        productId: review.productId,
      },
    })
  }

  console.log('❤️  Creating favorites...')
  for (const [key, user] of Object.entries(MOCK_USERS)) {
    for (const productId of user.favorites) {
      try {
        await prisma.favorite.create({
          data: {
            userId: user.id,
            productId,
          },
        })
      } catch (e) {
      }
    }
  }

  console.log('✅ Seed completed successfully!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
