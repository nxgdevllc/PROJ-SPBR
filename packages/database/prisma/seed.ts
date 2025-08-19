import { PrismaClient, UnitCategory, RateType, RatePeriod, TransactionType, TransactionCategory, PaymentMethod } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Starting seed...')

  // Create the resort
  const resort = await prisma.resort.upsert({
    where: { id: 'spbr-main' },
    update: {},
    create: {
      id: 'spbr-main',
      name: 'San Pedro Beach Resort',
      address: 'Opol, Misamis Oriental, Philippines',
      phone: '+63-XXX-XXX-XXXX',
      email: 'info@sanpedrobeachresort.com',
      fiscalYearStart: 3, // March
      currency: 'PHP',
      timezone: 'Asia/Manila'
    }
  })

  console.log('✅ Created resort:', resort.name)

  // Create unit types
  const unitTypes = await Promise.all([
    // Rooms
    prisma.unitType.upsert({
      where: { id: 'ut-standard-room' },
      update: {},
      create: {
        id: 'ut-standard-room',
        name: 'Standard Room',
        category: UnitCategory.ROOM,
        description: 'Standard air-conditioned room with basic amenities',
        capacity: 2,
        amenities: ['Air Conditioning', 'Private Bathroom', 'Cable TV', 'WiFi'],
        baseRate: 1500.00,
        resortId: resort.id
      }
    }),
    
    prisma.unitType.upsert({
      where: { id: 'ut-deluxe-room' },
      update: {},
      create: {
        id: 'ut-deluxe-room',
        name: 'Deluxe Room',
        category: UnitCategory.ROOM,
        description: 'Spacious room with upgraded amenities and sea view',
        capacity: 3,
        amenities: ['Air Conditioning', 'Private Bathroom', 'Cable TV', 'WiFi', 'Mini Fridge', 'Sea View'],
        baseRate: 2500.00,
        resortId: resort.id
      }
    }),

    // Cottages
    prisma.unitType.upsert({
      where: { id: 'ut-beach-cottage' },
      update: {},
      create: {
        id: 'ut-beach-cottage',
        name: 'Beach Cottage',
        category: UnitCategory.COTTAGE,
        description: 'Cozy cottage near the beach with kitchenette',
        capacity: 4,
        amenities: ['Kitchenette', 'Private Bathroom', 'Fan', 'WiFi', 'Beach Access'],
        baseRate: 2000.00,
        resortId: resort.id
      }
    }),

    // Family Rooms
    prisma.unitType.upsert({
      where: { id: 'ut-family-room' },
      update: {},
      create: {
        id: 'ut-family-room',
        name: 'Family Room',
        category: UnitCategory.FAMILY_ROOM,
        description: 'Large room perfect for families with multiple beds',
        capacity: 6,
        amenities: ['Air Conditioning', 'Private Bathroom', 'Cable TV', 'WiFi', 'Multiple Beds'],
        baseRate: 3500.00,
        resortId: resort.id
      }
    }),

    // Dorms
    prisma.unitType.upsert({
      where: { id: 'ut-backpacker-dorm' },
      update: {},
      create: {
        id: 'ut-backpacker-dorm',
        name: 'Backpacker Dorm',
        category: UnitCategory.DORM,
        description: 'Budget-friendly dormitory with shared facilities',
        capacity: 8,
        amenities: ['Fan', 'Shared Bathroom', 'WiFi', 'Lockers'],
        baseRate: 500.00,
        resortId: resort.id
      }
    }),

    // Function Hall
    prisma.unitType.upsert({
      where: { id: 'ut-function-hall' },
      update: {},
      create: {
        id: 'ut-function-hall',
        name: 'Function Hall',
        category: UnitCategory.HALL,
        description: 'Large hall for events, meetings, and celebrations',
        capacity: 100,
        amenities: ['Air Conditioning', 'Sound System', 'Projector', 'Tables & Chairs', 'Catering Kitchen Access'],
        baseRate: 8000.00,
        resortId: resort.id
      }
    })
  ])

  console.log('✅ Created unit types:', unitTypes.length)

  // Create units
  const units = []
  
  // Standard Rooms (1-15)
  for (let i = 1; i <= 15; i++) {
    const unit = await prisma.unit.upsert({
      where: { resortId_number: { resortId: resort.id, number: `R${i.toString().padStart(3, '0')}` } },
      update: {},
      create: {
        name: `Room ${i}`,
        number: `R${i.toString().padStart(3, '0')}`,
        unitTypeId: 'ut-standard-room',
        resortId: resort.id
      }
    })
    units.push(unit)
  }

  // Deluxe Rooms (16-25)
  for (let i = 16; i <= 25; i++) {
    const unit = await prisma.unit.upsert({
      where: { resortId_number: { resortId: resort.id, number: `R${i.toString().padStart(3, '0')}` } },
      update: {},
      create: {
        name: `Deluxe Room ${i}`,
        number: `R${i.toString().padStart(3, '0')}`,
        unitTypeId: 'ut-deluxe-room',
        resortId: resort.id
      }
    })
    units.push(unit)
  }

  // Beach Cottages (A-J)
  for (const letter of ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J']) {
    const unit = await prisma.unit.upsert({
      where: { resortId_number: { resortId: resort.id, number: `C${letter}` } },
      update: {},
      create: {
        name: `Cottage ${letter}`,
        number: `C${letter}`,
        unitTypeId: 'ut-beach-cottage',
        resortId: resort.id
      }
    })
    units.push(unit)
  }

  // Family Rooms (1-5)
  for (let i = 1; i <= 5; i++) {
    const unit = await prisma.unit.upsert({
      where: { resortId_number: { resortId: resort.id, number: `F${i.toString().padStart(2, '0')}` } },
      update: {},
      create: {
        name: `Family Room ${i}`,
        number: `F${i.toString().padStart(2, '0')}`,
        unitTypeId: 'ut-family-room',
        resortId: resort.id
      }
    })
    units.push(unit)
  }

  // Dorms (1-2)
  for (let i = 1; i <= 2; i++) {
    const unit = await prisma.unit.upsert({
      where: { resortId_number: { resortId: resort.id, number: `D${i.toString().padStart(2, '0')}` } },
      update: {},
      create: {
        name: `Dorm ${i}`,
        number: `D${i.toString().padStart(2, '0')}`,
        unitTypeId: 'ut-backpacker-dorm',
        resortId: resort.id
      }
    })
    units.push(unit)
  }

  // Function Hall
  const functionHall = await prisma.unit.upsert({
    where: { resortId_number: { resortId: resort.id, number: 'H01' } },
    update: {},
    create: {
      name: 'Main Function Hall',
      number: 'H01',
      unitTypeId: 'ut-function-hall',
      resortId: resort.id
    }
  })
  units.push(functionHall)

  console.log('✅ Created units:', units.length)

  // Create rates for each unit type
  const rates = []
  
  for (const unitType of unitTypes) {
    // 24-hour rates
    const fullDayWeekday = await prisma.rate.create({
      data: {
        name: `${unitType.name} - 24hr Weekday`,
        type: RateType.FULL_DAY,
        period: RatePeriod.WEEKDAY,
        amount: unitType.baseRate,
        daysOfWeek: [1, 2, 3, 4, 5], // Monday to Friday
        unitTypeId: unitType.id,
        resortId: resort.id
      }
    })
    rates.push(fullDayWeekday)

    const fullDayWeekend = await prisma.rate.create({
      data: {
        name: `${unitType.name} - 24hr Weekend`,
        type: RateType.FULL_DAY,
        period: RatePeriod.WEEKEND,
        amount: unitType.baseRate * 1.2, // 20% markup for weekends
        daysOfWeek: [0, 6], // Sunday and Saturday
        unitTypeId: unitType.id,
        resortId: resort.id
      }
    })
    rates.push(fullDayWeekend)

    // Day rates (6 AM to 6 PM)
    const dayRate = await prisma.rate.create({
      data: {
        name: `${unitType.name} - Day Rate`,
        type: RateType.DAY_RATE,
        period: RatePeriod.WEEKDAY,
        amount: unitType.baseRate * 0.7, // 70% of full day rate
        hours: 12,
        daysOfWeek: [0, 1, 2, 3, 4, 5, 6], // All days
        unitTypeId: unitType.id,
        resortId: resort.id
      }
    })
    rates.push(dayRate)

    // Night rates (6 PM to 6 AM)
    const nightRate = await prisma.rate.create({
      data: {
        name: `${unitType.name} - Night Rate`,
        type: RateType.NIGHT_RATE,
        period: RatePeriod.WEEKDAY,
        amount: unitType.baseRate * 0.8, // 80% of full day rate
        hours: 12,
        daysOfWeek: [0, 1, 2, 3, 4, 5, 6], // All days
        unitTypeId: unitType.id,
        resortId: resort.id
      }
    })
    rates.push(nightRate)
  }

  console.log('✅ Created rates:', rates.length)

  // Create fiscal year 2025-2026 (starting March 2025)
  const fiscalYear = await prisma.fiscalYear.upsert({
    where: { year: 2025 },
    update: {},
    create: {
      year: 2025,
      startDate: new Date('2025-03-01'),
      endDate: new Date('2026-02-28'),
      isActive: true
    }
  })

  console.log('✅ Created fiscal year:', fiscalYear.year)

  // Create some sample transactions for the current month
  const sampleTransactions = [
    // Income from store
    {
      type: TransactionType.INCOME,
      category: TransactionCategory.STORE_SALES,
      amount: 850.00,
      description: 'Daily store sales - snacks and drinks',
      paymentMethod: PaymentMethod.CASH,
      transactionDate: new Date('2024-12-15'),
      resortId: resort.id
    },
    // Utilities expense
    {
      type: TransactionType.EXPENSE,
      category: TransactionCategory.UTILITIES,
      amount: 12500.00,
      description: 'Monthly electricity bill',
      paymentMethod: PaymentMethod.BANK_TRANSFER,
      referenceNumber: 'ELEC-2024-12-001',
      transactionDate: new Date('2024-12-10'),
      resortId: resort.id
    },
    // Cleaning supplies
    {
      type: TransactionType.EXPENSE,
      category: TransactionCategory.CLEANING_SUPPLIES,
      amount: 3200.00,
      description: 'Cleaning supplies and toiletries restock',
      paymentMethod: PaymentMethod.CASH,
      transactionDate: new Date('2024-12-12'),
      resortId: resort.id
    }
  ]

  for (const txn of sampleTransactions) {
    await prisma.transaction.create({ data: txn })
  }

  console.log('✅ Created sample transactions:', sampleTransactions.length)

  console.log('🎉 Seed completed successfully!')
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
