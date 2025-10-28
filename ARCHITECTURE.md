# Rent with Love - Architecture & Development Plan

## Backend Approach: Server Actions (Primary)

Following Next.js best practices, we'll use **Server Actions** for all backend operations instead of API routes.

---

## Architecture Overview

```
rent-with-love/
├── app/
│   ├── (public)/                    # Public pages
│   │   ├── page.tsx                 # Homepage (Server Component)
│   │   ├── products/
│   │   │   ├── page.tsx             # Product listing (Server Component)
│   │   │   └── [id]/
│   │   │       └── page.tsx         # Product detail (Server Component)
│   │   └── cart/
│   │       └── page.tsx             # Cart (Client Component)
│   │
│   ├── admin/                       # Admin pages
│   │   ├── layout.tsx               # Admin layout
│   │   ├── page.tsx                 # Dashboard
│   │   ├── products/
│   │   │   ├── page.tsx             # Product list
│   │   │   └── new/
│   │   │       └── page.tsx         # Create product
│   │   └── availability/
│   │       └── page.tsx             # Availability calendar
│   │
│   ├── actions/                     # ⭐ Server Actions (Backend Logic)
│   │   ├── products.ts              # Product actions
│   │   ├── availability.ts          # Availability actions
│   │   ├── orders.ts                # Order actions
│   │   └── auth.ts                  # Auth actions
│   │
│   └── layout.tsx                   # Root layout
│
├── components/
│   ├── ui/                          # shadcn/ui components
│   ├── features/                    # Feature components
│   │   ├── product-card.tsx
│   │   ├── product-filter.tsx
│   │   ├── availability-checker.tsx
│   │   └── ...
│   ├── forms/                       # Form components (Client)
│   │   ├── product-form.tsx
│   │   └── availability-form.tsx
│   └── layout/                      # Layout components
│       ├── navigation.tsx
│       └── footer.tsx
│
├── lib/
│   ├── db/                          # Database layer (Future)
│   │   ├── index.ts                 # DB client
│   │   ├── schema.ts                # Drizzle schema
│   │   └── queries.ts               # Reusable queries
│   ├── mock-data.ts                 # Mock data (Current)
│   ├── utils.ts                     # Utilities
│   └── validators.ts                # Zod schemas
│
├── types/
│   ├── product.ts                   # Product types
│   ├── order.ts                     # Order types
│   └── user.ts                      # User types
│
└── hooks/
    ├── use-filter.ts                # Filter state hook
    └── use-cart.ts                  # Cart state hook
```

---

## Server Actions Architecture

### Phase 1: Frontend (Mock Data) - CURRENT

**Structure**: Server Actions returning mock data

```typescript
// app/actions/products.ts
'use server'

import { mockProducts } from '@/lib/mock-data'

export async function getProducts(filters?: FilterOptions) {
  // Return filtered mock data
  return mockProducts.filter(/* apply filters */)
}

export async function getProductById(id: string) {
  // Return mock product
  return mockProducts.find(p => p.id === id)
}

export async function checkAvailability(
  productId: string,
  startDate: Date,
  endDate: Date
) {
  // Check mock availability
  return { available: true }
}
```

**Usage in Server Component**:
```typescript
// app/products/page.tsx
import { getProducts } from '@/app/actions/products'

export default async function ProductsPage({ searchParams }) {
  const products = await getProducts(searchParams)

  return (
    <div>
      {products.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}
```

**Usage in Client Component** (for mutations):
```typescript
// components/forms/product-form.tsx
'use client'

import { createProduct } from '@/app/actions/products'
import { useFormState } from 'react-dom'

export default function ProductForm() {
  const [state, formAction] = useFormState(createProduct, initialState)

  return (
    <form action={formAction}>
      <input name="name" />
      <button type="submit">Create</button>
    </form>
  )
}
```

---

### Phase 2: Backend (Real Database) - FUTURE

**Structure**: Server Actions with database queries

```typescript
// app/actions/products.ts
'use server'

import { db } from '@/lib/db'
import { products, rentalPeriods } from '@/lib/db/schema'
import { eq, and, gte, lte } from 'drizzle-orm'
import { revalidatePath } from 'next/cache'

export async function getProducts(filters?: FilterOptions) {
  const result = await db
    .select()
    .from(products)
    .where(/* apply filters */)
    .orderBy(/* sorting */)

  return result
}

export async function createProduct(formData: FormData) {
  // Validate with Zod
  const validated = createProductSchema.parse({
    name: formData.get('name'),
    // ... other fields
  })

  // Insert into database
  const [product] = await db
    .insert(products)
    .values(validated)
    .returning()

  // Revalidate cache
  revalidatePath('/admin/products')

  return { success: true, product }
}

export async function checkAvailability(
  productId: string,
  startDate: Date,
  endDate: Date
) {
  // Query rental periods from database
  const conflicts = await db
    .select()
    .from(rentalPeriods)
    .where(
      and(
        eq(rentalPeriods.productId, productId),
        gte(rentalPeriods.endDate, startDate),
        lte(rentalPeriods.startDate, endDate)
      )
    )

  return { available: conflicts.length === 0 }
}
```

---

## Data Flow

### Reading Data (Server Component)
```
User visits page
  ↓
Server Component renders
  ↓
Server Action fetches data (on server)
  ↓
HTML sent to client with data
```

### Mutating Data (Client Component)
```
User submits form
  ↓
Client Component calls Server Action
  ↓
Server Action processes (validation, DB insert)
  ↓
Cache revalidated
  ↓
UI updated with new data
```

---

## File Structure by Phase

### Phase 1: Frontend with Mock Data

#### Files to Create:
```
types/
  └── product.ts                     # Type definitions

lib/
  ├── mock-data.ts                   # Mock products with public images
  ├── validators.ts                  # Zod schemas
  └── utils.ts                       # Already exists

app/actions/
  ├── products.ts                    # Mock product actions
  ├── availability.ts                # Mock availability actions
  └── admin.ts                       # Mock admin actions

components/features/
  ├── product-card.tsx               # Product display card
  ├── product-filter.tsx             # Filter sidebar
  ├── product-sort.tsx               # Sort dropdown
  └── availability-checker.tsx       # Date picker with availability

components/forms/
  ├── product-form.tsx               # Admin product form
  └── availability-form.tsx          # Admin availability form

app/(public)/
  ├── page.tsx                       # Homepage
  └── products/
      ├── page.tsx                   # Product listing
      └── [id]/
          └── page.tsx               # Product detail

app/admin/
  ├── layout.tsx                     # Admin layout
  ├── page.tsx                       # Dashboard
  ├── products/
  │   ├── page.tsx                   # Product management
  │   └── new/
  │       └── page.tsx               # Create product
  └── availability/
      └── page.tsx                   # Availability calendar
```

### Phase 2: Backend Integration

#### Files to Update:
```
lib/db/
  ├── index.ts                       # NEW: Database client
  ├── schema.ts                      # NEW: Drizzle schema
  └── queries.ts                     # NEW: Reusable queries

app/actions/
  ├── products.ts                    # UPDATE: Real DB queries
  ├── availability.ts                # UPDATE: Real DB queries
  ├── admin.ts                       # UPDATE: Real DB queries
  └── auth.ts                        # NEW: Authentication

.env.local                           # NEW: Add DATABASE_URL
drizzle.config.ts                    # NEW: Drizzle config
```

---

## Server Actions Best Practices

### 1. Always use 'use server'
```typescript
'use server'

export async function myAction() {
  // Server-only code
}
```

### 2. Validate input with Zod
```typescript
'use server'

import { z } from 'zod'

const schema = z.object({
  name: z.string().min(1),
  price: z.number().positive()
})

export async function createProduct(formData: FormData) {
  const validated = schema.parse({
    name: formData.get('name'),
    price: Number(formData.get('price'))
  })

  // Use validated data
}
```

### 3. Revalidate cache after mutations
```typescript
'use server'

import { revalidatePath } from 'next/cache'

export async function updateProduct(id: string, data: any) {
  // Update data

  revalidatePath('/products')
  revalidatePath(`/products/${id}`)
}
```

### 4. Return serializable data only
```typescript
// ✅ Good
return { success: true, id: '123' }

// ❌ Bad - can't serialize Date, functions, etc.
return { createdAt: new Date() }

// ✅ Good - convert to string
return { createdAt: new Date().toISOString() }
```

### 5. Use progressive enhancement
```typescript
'use client'

import { useFormState, useFormStatus } from 'react-dom'

function SubmitButton() {
  const { pending } = useFormStatus()
  return <button disabled={pending}>Submit</button>
}

export default function Form() {
  const [state, formAction] = useFormState(createProduct, null)

  return (
    <form action={formAction}>
      <input name="name" />
      <SubmitButton />
    </form>
  )
}
```

---

## When to Use API Routes (Secondary Choice)

Only use API routes for:
1. **Webhooks** from external services
2. **Third-party integrations** that need REST endpoints
3. **File uploads** to external services
4. **OAuth callbacks**

Example:
```typescript
// app/api/webhooks/stripe/route.ts
export async function POST(request: Request) {
  const sig = request.headers.get('stripe-signature')
  // Handle webhook
}
```

---

## Migration Path (Mock → Real DB)

### Step 1: Frontend with Mock Actions ✅ (Phase 1)
```typescript
// app/actions/products.ts
'use server'
import { mockProducts } from '@/lib/mock-data'
export async function getProducts() {
  return mockProducts
}
```

### Step 2: Replace with Real DB (Phase 2)
```typescript
// app/actions/products.ts
'use server'
import { db } from '@/lib/db'
import { products } from '@/lib/db/schema'
export async function getProducts() {
  return await db.select().from(products)
}
```

**Components don't need to change!** The interface stays the same.

---

## Type Safety

### Shared Types
```typescript
// types/product.ts
export interface Product {
  id: string
  name: string
  price: number
  // ...
}

// Mock data uses same type
// lib/mock-data.ts
import type { Product } from '@/types/product'
export const mockProducts: Product[] = [...]

// Server Actions use same type
// app/actions/products.ts
import type { Product } from '@/types/product'
export async function getProducts(): Promise<Product[]> {
  return mockProducts // or db query later
}
```

---

## Summary

### Phase 1 (Current - 2-3 weeks)
- ✅ Build frontend with mock data
- ✅ Create Server Actions returning mock data
- ✅ All components work with Server Actions
- ✅ Admin panel functional with mock mutations

### Phase 2 (Future - 2-3 weeks)
- 🔄 Set up Drizzle + Neon DB
- 🔄 Update Server Actions to use real DB
- 🔄 Add authentication
- 🔄 Add file upload (Cloudinary)
- 🔄 Frontend components stay the same!

### Key Advantages
1. **No refactoring needed** - Same function signatures
2. **Type safe** - End-to-end TypeScript
3. **Faster** - No additional HTTP roundtrip
4. **Simpler** - Less boilerplate than API routes
5. **Better UX** - Progressive enhancement, optimistic updates
6. **Best practice** - Official Next.js recommendation

---

## Next Steps (Immediate)

1. Install dependencies
2. Create type definitions
3. Create mock data with public images
4. Create Server Actions (mock)
5. Build components
6. Build pages
7. Test everything
8. Ready for Phase 2!
