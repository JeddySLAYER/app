import { PrismaClient, UserRole, BookingStatus, TransactionStatus } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seeding...');

  // Create admin user
  const adminPassword = await bcrypt.hash('admin123', 12);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@marketplace.com' },
    update: {},
    create: {
      email: 'admin@marketplace.com',
      password: adminPassword,
      name: 'Admin User',
      role: UserRole.ADMIN,
      phone: '+1234567890',
      locale: 'en',
    },
  });
  console.log('✅ Admin user created:', admin.email);

  // Create provider users
  const providerPassword = await bcrypt.hash('provider123', 12);
  const provider1 = await prisma.user.upsert({
    where: { email: 'john@provider.com' },
    update: {},
    create: {
      email: 'john@provider.com',
      password: providerPassword,
      name: 'John Smith',
      role: UserRole.PROVIDER,
      phone: '+1234567891',
      locale: 'en',
      profile: {
        create: {
          bio: 'Professional plumber with 10+ years of experience. Specialized in emergency repairs and installations.',
          avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
          location: {
            lat: 48.8566,
            lng: 2.3522,
            city: 'Paris',
            address: '123 Main St, Paris'
          },
          verified: true,
          skills: ['Plumbing', 'Emergency Repair', 'Installation', 'Maintenance'],
        },
      },
    },
  });
  console.log('✅ Provider 1 created:', provider1.email);

  const provider2 = await prisma.user.upsert({
    where: { email: 'marie@provider.com' },
    update: {},
    create: {
      email: 'marie@provider.com',
      password: providerPassword,
      name: 'Marie Dubois',
      role: UserRole.PROVIDER,
      phone: '+1234567892',
      locale: 'fr',
      profile: {
        create: {
          bio: 'Électricienne certifiée, spécialisée dans les installations résidentielles et commerciales.',
          avatarUrl: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
          location: {
            lat: 48.8606,
            lng: 2.3376,
            city: 'Paris',
            address: '456 Electric Ave, Paris'
          },
          verified: true,
          skills: ['Electrical', 'Installation', 'Repair', 'Safety Inspection'],
        },
      },
    },
  });
  console.log('✅ Provider 2 created:', provider2.email);

  // Create client users
  const clientPassword = await bcrypt.hash('client123', 12);
  const client1 = await prisma.user.upsert({
    where: { email: 'client@example.com' },
    update: {},
    create: {
      email: 'client@example.com',
      password: clientPassword,
      name: 'Alice Johnson',
      role: UserRole.CLIENT,
      phone: '+1234567893',
      locale: 'en',
    },
  });
  console.log('✅ Client 1 created:', client1.email);

  const client2 = await prisma.user.upsert({
    where: { email: 'pierre@example.com' },
    update: {},
    create: {
      email: 'pierre@example.com',
      password: clientPassword,
      name: 'Pierre Martin',
      role: UserRole.CLIENT,
      phone: '+1234567894',
      locale: 'fr',
    },
  });
  console.log('✅ Client 2 created:', client2.email);

  // Create services
  const service1 = await prisma.service.upsert({
    where: { id: 'service-plumbing-1' },
    update: {},
    create: {
      id: 'service-plumbing-1',
      providerId: provider1.id,
      title: 'Emergency Plumbing Repair',
      description: '24/7 emergency plumbing services including leak repairs, pipe replacements, and drain cleaning. Available for residential and commercial properties.',
      category: 'Plumbing',
      priceMin: 80,
      priceMax: 200,
      duration: 120,
      photos: [
        'https://images.unsplash.com/photo-1581578731548-c6a0c3f2fcc0?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop'
      ],
    },
  });
  console.log('✅ Service 1 created:', service1.title);

  const service2 = await prisma.service.upsert({
    where: { id: 'service-plumbing-2' },
    update: {},
    create: {
      id: 'service-plumbing-2',
      providerId: provider1.id,
      title: 'Bathroom Installation',
      description: 'Complete bathroom renovation and installation services. From design to completion, we handle everything.',
      category: 'Plumbing',
      priceMin: 500,
      priceMax: 1500,
      duration: 480,
      photos: [
        'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=400&h=300&fit=crop'
      ],
    },
  });
  console.log('✅ Service 2 created:', service2.title);

  const service3 = await prisma.service.upsert({
    where: { id: 'service-electrical-1' },
    update: {},
    create: {
      id: 'service-electrical-1',
      providerId: provider2.id,
      title: 'Electrical Installation',
      description: 'Professional electrical installation services for homes and businesses. Certified and insured.',
      category: 'Electrical',
      priceMin: 100,
      priceMax: 300,
      duration: 180,
      photos: [
        'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=400&h=300&fit=crop',
        'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop'
      ],
    },
  });
  console.log('✅ Service 3 created:', service3.title);

  // Create bookings
  const booking1 = await prisma.booking.upsert({
    where: { id: 'booking-1' },
    update: {},
    create: {
      id: 'booking-1',
      serviceId: service1.id,
      clientId: client1.id,
      providerId: provider1.id,
      status: BookingStatus.ACCEPTED,
      scheduledAt: new Date(Date.now() + 24 * 60 * 60 * 1000), // Tomorrow
      priceAgreed: 120,
      clientMessage: 'I have a leaky faucet in my kitchen that needs immediate attention.',
    },
  });
  console.log('✅ Booking 1 created');

  const booking2 = await prisma.booking.upsert({
    where: { id: 'booking-2' },
    update: {},
    create: {
      id: 'booking-2',
      serviceId: service3.id,
      clientId: client2.id,
      providerId: provider2.id,
      status: BookingStatus.REQUESTED,
      scheduledAt: new Date(Date.now() + 48 * 60 * 60 * 1000), // Day after tomorrow
      priceAgreed: 150,
      clientMessage: 'I need to install new electrical outlets in my living room.',
    },
  });
  console.log('✅ Booking 2 created');

  // Create messages
  await prisma.message.createMany({
    data: [
      {
        bookingId: booking1.id,
        senderId: client1.id,
        receiverId: provider1.id,
        body: 'Hello, I have a leaky faucet that needs repair. When can you come?',
        type: 'TEXT',
      },
      {
        bookingId: booking1.id,
        senderId: provider1.id,
        receiverId: client1.id,
        body: 'Hi! I can come tomorrow morning around 9 AM. Does that work for you?',
        type: 'TEXT',
      },
      {
        bookingId: booking1.id,
        senderId: client1.id,
        senderId: provider1.id,
        body: 'Perfect! See you tomorrow at 9 AM.',
        type: 'TEXT',
      },
    ],
  });
  console.log('✅ Messages created');

  // Create reviews
  const review1 = await prisma.review.create({
    data: {
      bookingId: booking1.id,
      reviewerId: client1.id,
      providerId: provider1.id,
      rating: 5,
      comment: 'Excellent service! John was professional, punctual, and fixed the issue quickly. Highly recommended!',
    },
  });
  console.log('✅ Review 1 created');

  // Create transactions
  const transaction1 = await prisma.transaction.create({
    data: {
      bookingId: booking1.id,
      amount: 120,
      status: TransactionStatus.COMPLETED,
      providerFee: 108,
      platformFee: 12,
      externalRef: 'TXN_' + Date.now(),
    },
  });
  console.log('✅ Transaction 1 created');

  // Create notifications
  await prisma.notification.createMany({
    data: [
      {
        userId: provider1.id,
        type: 'BOOKING_REQUESTED',
        title: 'New Booking Request',
        message: 'You have received a new booking request for Emergency Plumbing Repair.',
        data: { bookingId: booking1.id, serviceTitle: service1.title },
      },
      {
        userId: client1.id,
        type: 'BOOKING_ACCEPTED',
        title: 'Booking Accepted',
        message: 'Your booking request has been accepted by John Smith.',
        data: { bookingId: booking1.id, providerName: provider1.name },
      },
      {
        userId: client1.id,
        type: 'PAYMENT_COMPLETED',
        title: 'Payment Completed',
        message: 'Your payment of €120 has been processed successfully.',
        data: { transactionId: transaction1.id, amount: 120 },
      },
    ],
  });
  console.log('✅ Notifications created');

  console.log('🎉 Database seeding completed successfully!');
  console.log('\n📋 Test Accounts:');
  console.log('Admin: admin@marketplace.com / admin123');
  console.log('Provider: john@provider.com / provider123');
  console.log('Provider: marie@provider.com / provider123');
  console.log('Client: client@example.com / client123');
  console.log('Client: pierre@example.com / client123');
}

main()
  .catch((e) => {
    console.error('❌ Error during seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });