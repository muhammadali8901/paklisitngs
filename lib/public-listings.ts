// ============================================================
// PakListings — SERVER-SIDE public listings (ANTI-SCRAPE, Round 3)
// ------------------------------------------------------------
// SERVER ONLY — import this module from server components
// (app router pages), never from a 'use client' file. It reads
// Firestore over the lightweight REST API (plain fetch, no Firebase
// Web SDK in the Worker bundle — the SDK's import-time init of
// Auth/Storage/Firestore made every uncached SSR listing page 500
// on Cloudflare while cached/seed pages stayed 200), so public listing
// pages render their data into the initial HTML and the browser
// never issues a Firestore list query — the exposure the owner
// flagged ("any visitor can download the full dataset") shrinks
// to what is actually rendered on the page, and pages get real
// LCP content instead of a post-fetch grid.
//
// Every function is fail-soft: if Firestore is unreachable or
// the read is denied, it returns empty results and the static
// seed listings still render — exactly the graceful fallback
// the old client-side fetch had.
// ============================================================

import { SEED_BUSINESSES } from '@/lib/seed-businesses'
import { CATEGORIES } from '@/lib/data'
import { CITY_INFO } from '@/lib/seo-content'
import { isReleased } from '@/lib/release'
import { applyPendingEdit } from '@/lib/edit-requests'

export type PublicBusinessCard = {
  id: string
  name: string
  slug: string
  category: string
  city: string
  phone: string
  description: string
  /** Featured tier (admin-set). Public cards render a "Featured" badge and sort first. */
  featured: boolean
}

/** Static seed listings as listing cards (build-time data, zero reads). */
export const SEED_CARDS: PublicBusinessCard[] = SEED_BUSINESSES.map((seed) => ({
  id: `seed-${seed.slug}`,
  name: seed.name,
  slug: seed.slug,
  category: seed.category,
  city: seed.city,
  phone: seed.phone || '',
  description: seed.description,
  featured: false,
}))

// ------------------------------------------------------------
// Firestore REST read layer (no Firebase SDK on the server).
// Unauthenticated runQuery: Firestore rules still apply, so only
// status == 'approved' documents are readable — exactly the same
// public visibility the SDK queries had. Project id is public
// config (it ships in the client bundle); the env var wins when set.
// ------------------------------------------------------------
const FIRESTORE_PROJECT_ID =
  process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID &&
  process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID !== 'app-local'
    ? process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID
    : 'pakpin-7c008'
const FIRESTORE_API_KEY = process.env.NEXT_PUBLIC_FIREBASE_API_KEY || ''

/** Decode one Firestore REST Value into plain JS (timestamps -> epoch millis). */
function decodeValue(value: any): any {
  if (!value || typeof value !== 'object') return null
  if ('stringValue' in value) return value.stringValue
  if ('integerValue' in value) return Number(value.integerValue)
  if ('doubleValue' in value) return Number(value.doubleValue)
  if ('booleanValue' in value) return value.booleanValue === true
  if ('timestampValue' in value) {
    const ms = Date.parse(value.timestampValue)
    return Number.isNaN(ms) ? null : ms
  }
  if ('nullValue' in value) return null
  if ('arrayValue' in value) {
    const values = value.arrayValue?.values
    return Array.isArray(values) ? values.map(decodeValue) : []
  }
  if ('mapValue' in value) {
    const fields = value.mapValue?.fields || {}
    const out: Record<string, any> = {}
    for (const [k, v] of Object.entries(fields)) out[k] = decodeValue(v)
    return out
  }
  if ('geoPointValue' in value) return value.geoPointValue
  if ('referenceValue' in value) return value.referenceValue
  return null
}

function decodeFields(fields: Record<string, any> | undefined): Record<string, any> {
  const out: Record<string, any> = {}
  for (const [k, v] of Object.entries(fields || {})) out[k] = decodeValue(v)
  return out
}

type EqualityFilter = [field: string, value: string | boolean]

/**
 * Equality-filtered collection read via Firestore REST runQuery.
 * Fail-soft: any network/rules/parse failure returns [] so callers
 * keep their seed/static fallback, exactly as the SDK version did.
 */
async function runEqualityQuery(
  collectionId: string,
  filters: EqualityFilter[],
  limitCount?: number
): Promise<ListingDoc[]> {
  try {
    const fieldFilters = filters.map(([field, value]) => ({
      fieldFilter: {
        field: { fieldPath: field },
        op: 'EQUAL',
        value:
          typeof value === 'boolean'
            ? { booleanValue: value }
            : { stringValue: value },
      },
    }))
    const structuredQuery: Record<string, any> = {
      from: [{ collectionId }],
      where:
        fieldFilters.length === 1
          ? fieldFilters[0]
          : { compositeFilter: { op: 'AND', filters: fieldFilters } },
    }
    if (limitCount) structuredQuery.limit = limitCount
    const keyParam = FIRESTORE_API_KEY ? `?key=${FIRESTORE_API_KEY}` : ''
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), 10000)
    let res: Response
    try {
      res = await fetch(
        `https://firestore.googleapis.com/v1/projects/${FIRESTORE_PROJECT_ID}/databases/(default)/documents:runQuery${keyParam}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ structuredQuery }),
          signal: controller.signal,
        }
      )
    } finally {
      clearTimeout(timer)
    }
    if (!res.ok) return []
    const rows = await res.json().catch(() => null)
    if (!Array.isArray(rows)) return []
    const out: ListingDoc[] = []
    for (const row of rows) {
      const doc = row?.document
      if (!doc?.name) continue
      out.push({ id: String(doc.name).split('/').pop() || '', data: decodeFields(doc.fields) })
    }
    return out
  } catch {
    return []
  }
}

/**
 * Whitelist copy of a listing document: only the named public fields
 * survive. Raw Firestore docs carry ownerId, ownerName, tier,
 * paymentStatus and rejection fields — those must never be handed
 * to a client component (they serialize into the page payload).
 */
export function pickPublicFields(
  data: Record<string, any> | null | undefined,
  fields: string[]
): Record<string, any> {
  const out: Record<string, any> = {}
  if (!data) return out
  for (const field of fields) {
    if (data[field] !== undefined) out[field] = data[field]
  }
  return out
}

export type ListingDoc = { id: string; data: any }

/** All approved business documents (serialized). Release-cycle filtering stays with the caller. */
export async function fetchApprovedBusinesses(): Promise<ListingDoc[]> {
  return runEqualityQuery('businesses', [['status', 'approved']])
}

/** All approved company documents (serialized). */
export async function fetchApprovedCompanies(): Promise<ListingDoc[]> {
  return runEqualityQuery('companies', [['status', 'approved']])
}

/** All approved job documents (serialized). Jobs have no release cycle — approved is public. */
export async function fetchApprovedJobs(): Promise<ListingDoc[]> {
  return runEqualityQuery('jobs', [['status', 'approved']])
}

/** One job document by slug (public single-document read), or null. */
export async function fetchJobBySlug(slug: string): Promise<ListingDoc | null> {
  const rows = await runEqualityQuery('jobs', [['slug', slug], ['status', 'approved']], 1)
  return rows[0] ?? null
}

export type PublicJobCard = {
  id: string
  title: string
  slug: string
  companyName: string
  city: string
  jobType: string
  salaryRange: string
  description: string
  /** Featured tier (admin-set). Public cards render a "Featured" badge and sort first. */
  featured: boolean
}
export async function getApprovedJobCards(): Promise<PublicJobCard[]> {
  const rows = await fetchApprovedJobs()
  return sortFeaturedFirst(rows.map((row) => {
    const d = row.data || {}
    return {
      id: row.id,
      title: d.title || '',
      slug: d.slug || '',
      companyName: d.companyName || '',
      city: d.city || '',
      jobType: d.jobType || '',
      salaryRange: d.salaryRange || '',
      description: d.description || '',
      featured: d.featured === true,
    }
  }))
}

/** All approved professional-profile documents (serialized). Professionals have no release cycle — approved is public. */
export async function fetchApprovedProfessionals(): Promise<ListingDoc[]> {
  return runEqualityQuery('professionals', [['status', 'approved']])
}

/** One professional-profile document by slug (public single-document read), or null. */
export async function fetchProfessionalBySlug(slug: string): Promise<ListingDoc | null> {
  try {
    // The public read rule allows a professional document only
    // when status == 'approved', so the slug query must carry
    // the approved filter — a slug-only query is denied as a
    // whole (the 404 class fixed for businesses in Oct 2026).
    const rows = await runEqualityQuery('professionals', [['slug', slug], ['status', 'approved']], 1)
    return rows[0] ?? null
  } catch {
    return null
  }
}

export type PublicProfessionalCard = {
  id: string
  name: string
  slug: string
  profession: string
  specialization: string
  headline: string
  city: string
  experience: string
  description: string
  /** Featured tier (admin-set). Public cards render a "Featured" badge and sort first. */
  featured: boolean
}

export function toProfessionalCard(doc: ListingDoc): PublicProfessionalCard {
  const d = applyPendingEdit(doc.data, 'professional', Date.now()) as Record<string, unknown>
  const str = (v: unknown) => (typeof v === 'string' ? v : '')
  return {
    id: doc.id,
    name: str(d.name),
    slug: str(d.slug),
    profession: str(d.profession),
    specialization: str(d.specialization),
    headline: str(d.headline),
    city: str(d.city),
    experience: str(d.experience),
    description: str(d.description),
    featured: d.featured === true,
  }
}

export async function getApprovedProfessionalCards(): Promise<PublicProfessionalCard[]> {
  const rows = await fetchApprovedProfessionals()
  return sortFeaturedFirst(rows.map((row) => toProfessionalCard(row)))
}

/** One business document by slug (public single-document read), or null. */
export async function fetchBusinessBySlug(slug: string): Promise<ListingDoc | null> {
  try {
    // The public read rule allows a business document only when
    // status == 'approved', so the slug query must carry the approved
    // clause too — a slug-only query is denied as a whole and the
    // approved detail page would 404.
    const rows = await runEqualityQuery('businesses', [['slug', slug], ['status', 'approved']], 1)
    if (!rows[0]) return null
    return { id: rows[0].id, data: applyPendingEdit(rows[0].data, 'business', Date.now()) }
  } catch {
    return null
  }
}

/** One company document by slug (public single-document read), or null. */
export async function fetchCompanyBySlug(slug: string): Promise<ListingDoc | null> {
  try {
    // Same approved-clause rule as fetchBusinessBySlug above: the
    // public read rule allows a company document only when
    // status == 'approved'.
    const rows = await runEqualityQuery('companies', [['slug', slug], ['status', 'approved']], 1)
    if (!rows[0]) return null
    return { id: rows[0].id, data: applyPendingEdit(rows[0].data, 'company', Date.now()) }
  } catch {
    return null
  }
}

export type PublicCompanyCard = {
  id: string
  name: string
  slug: string
  industry: string
  city: string
  phone: string
  description: string
  /** Featured tier (admin-set). Public cards render a "Featured" badge and sort first. */
  featured: boolean
}

/** Map a company document to the public listing-card shape (same mapping the old client page used). */
export function toCompanyCard(doc: ListingDoc): PublicCompanyCard {
  const data = applyPendingEdit(doc.data, 'company', Date.now())
  return {
    id: doc.id,
    name: data.name || 'Unnamed Company',
    slug: data.slug || doc.id,
    industry: data.industry || data.category || 'General',
    city: data.city || '',
    phone: data.phone || '',
    description: data.description || '',
    featured: data.featured === true,
  }
}

/**
 * All approved companies as cards (the /companies grid). Companies have
 * NO weekly release cycle — approved is public immediately, exactly the
 * posture the old client-side page and the search index already used —
 * so no isReleased filter is applied here.
 */
export async function getApprovedCompanyCards(): Promise<PublicCompanyCard[]> {
  const rows = await fetchApprovedCompanies()
  return sortFeaturedFirst(rows.map(toCompanyCard))
}

/** Map a business document to the public listing-card shape. */
export function toBusinessCard(doc: ListingDoc): PublicBusinessCard {
  const data = applyPendingEdit(doc.data, 'business', Date.now())
  return {
    id: doc.id,
    name: data.name || 'Unnamed Business',
    slug: data.slug || doc.id,
    category: data.category || 'General',
    city: data.city || '',
    phone: data.phone || '',
    description: data.description || '',
    featured: data.featured === true,
  }
}

/**
 * Featured listings first (stable — the relative order of everything
 * else is unchanged). The Featured tier buys the featured placement
 * the blog promises: the badge (components/featured-badge.tsx) plus
 * top placement on the public listing grids.
 */
export function sortFeaturedFirst<T extends { featured?: boolean }>(cards: T[]): T[] {
  return [...cards].sort((a, b) => Number(b.featured === true) - Number(a.featured === true))
}

/**
 * The directory merge rule (unchanged from the old client code): seed
 * listings keep their slots; a Firestore listing wins a slug clash by
 * replacing the seed IN PLACE (keeping the seed's element id so the card
 * updates in position); genuinely new listings append after the seeds.
 * Nothing is ever moved or prepended — that was a layout-shift (CLS) bug.
 */
export function mergeSeedAndFirestore(
  seeds: PublicBusinessCard[],
  items: PublicBusinessCard[]
): PublicBusinessCard[] {
  const seedIndexBySlug = new Map(seeds.map((s, i) => [s.slug, i] as const))
  const merged = [...seeds]
  const replacedSlugs = new Set<string>()
  const extras: PublicBusinessCard[] = []
  for (const item of items) {
    const idx = seedIndexBySlug.get(item.slug)
    if (idx !== undefined && !replacedSlugs.has(item.slug)) {
      merged[idx] = { ...item, id: seeds[idx].id }
      replacedSlugs.add(item.slug)
    } else {
      extras.push(item)
    }
  }
  return [...merged, ...extras]
}

/** Approved + released businesses as cards, merged over the full seed set (the /businesses grid). */
export async function getMergedBusinessCards(): Promise<PublicBusinessCard[]> {
  const rows = await fetchApprovedBusinesses()
  const now = Date.now()
  const cards = rows
    // Weekly batch release (lib/release.ts): approved businesses go
    // public at the next 7-day cycle boundary, not immediately.
    .filter((r) => isReleased(r.data.approvedAt, now))
    .map(toBusinessCard)
  return sortFeaturedFirst(mergeSeedAndFirestore(SEED_CARDS, cards))
}

/**
 * Featured businesses for the homepage "Featured Businesses" section.
 * Single source of truth: doc.featured == true (set by a Featured-tier
 * payment approval or the admin Feature toggle) with doc.featuredAt
 * stamped at the same time. Newest featured first, capped at 8.
 * Targeted query (status + featured) instead of reading every approved
 * business and filtering in memory — two equality filters need no
 * composite index; featuredAt sorting stays in memory for the same
 * reason. The release cycle is paused (lib/release.ts), so
 * approved is public; if it is ever un-paused, add the same
 * isReleased filter used by getMergedBusinessCards here.
 * Fail-soft: empty array when Firestore is unreachable or denies.
 */
export async function getFeaturedBusinessCards(limit = 8): Promise<PublicBusinessCard[]> {
  try {
    const rows = await runEqualityQuery('businesses', [
      ['status', 'approved'],
      ['featured', true],
    ])
    const featuredAtOf = (r: ListingDoc): number =>
      typeof r.data?.featuredAt === 'number' ? r.data.featuredAt : 0
    return rows
      .sort((a, b) => featuredAtOf(b) - featuredAtOf(a))
      .slice(0, limit)
      .map(toBusinessCard)
  } catch {
    return []
  }
}

function slugify(value: string): string {
  return (value || '')
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

/**
 * Approved + released businesses for one city x category page, merged
 * over that page's seed listings. City/category matching is identical
 * to the old client code: business documents store DISPLAY names for
 * city + category; category ids are accepted too.
 */
export async function getCityCategoryCards(args: {
  city: string
  citySlug: string
  categoryId: string
  categoryName: string
}): Promise<PublicBusinessCard[]> {
  const { city, citySlug, categoryId, categoryName } = args
  const seeds = SEED_BUSINESSES.filter(
    (s) => s.citySlug === citySlug && s.categorySlug === categoryId
  ).map((s) => ({
    id: `seed-${s.slug}`,
    name: s.name,
    slug: s.slug,
    category: s.category,
    city: s.city,
    phone: s.phone || '',
    description: s.description,
    featured: false,
  }))

  // CPU fix 2026-12-25: targeted city query instead of reading every
  // approved business on each city x category render (bots crawl
  // thousands of combos). Docs store display city names.
  const rows = await runEqualityQuery('businesses', [['status','approved'],['city',city]])
  const now = Date.now()
  const cards: PublicBusinessCard[] = []
  for (const r of rows) {
    const data = applyPendingEdit(r.data, 'business', now)
    if (!isReleased(data.approvedAt, now)) continue
    const docCity = data.city || ''
    const docCategory = data.category || data.mainCategory || ''
    const cityMatches = slugify(docCity) === citySlug || docCity === city
    const categoryMatches =
      docCategory === categoryName ||
      docCategory === categoryId ||
      slugify(docCategory) === slugify(categoryName)
    if (!cityMatches || !categoryMatches) continue
    cards.push({
      id: r.id,
      name: data.name || 'Unnamed Business',
      slug: data.slug || r.id,
      category: docCategory || categoryName,
      city: docCity,
      phone: data.phone || '',
      description: data.description || '',
      featured: data.featured === true,
    })
  }
  return sortFeaturedFirst(mergeSeedAndFirestore(seeds, cards))
}

/**
 * Approved + released businesses for one city, merged over that city's
 * seed listings. City matching is identical to getCityCategoryCards:
 * business documents store DISPLAY names for city, so a document
 * matches when its slugified city equals the city slug or its display
 * name equals the city name. The card mapping is exactly the
 * /businesses mapping (toBusinessCard), so city grids show the same
 * labels as /businesses. Used by the city template for its listing
 * grid and for the data-driven noindex decision (zero merged cards =
 * noindex until a real listing appears).
 */
export async function getCityCards(
  city: string,
  citySlug: string
): Promise<PublicBusinessCard[]> {
  const seeds = SEED_BUSINESSES.filter((s) => s.citySlug === citySlug).map((s) => ({
    id: `seed-${s.slug}`,
    name: s.name,
    slug: s.slug,
    category: s.category,
    city: s.city,
    phone: s.phone || '',
    description: s.description,
    featured: false,
  }))

  const rows = await runEqualityQuery('businesses', [['status','approved'],['city',city]])
  const now = Date.now()
  const cards: PublicBusinessCard[] = []
  for (const r of rows) {
    const data = applyPendingEdit(r.data, 'business', now)
    if (!isReleased(data.approvedAt, now)) continue
    const docCity = data.city || ''
    if (slugify(docCity) !== citySlug && docCity !== city) continue
    cards.push(toBusinessCard(r))
  }
  return sortFeaturedFirst(mergeSeedAndFirestore(seeds, cards))
}

/**
 * Approved + released businesses for one category, merged over that
 * category's seed listings. Category matching is identical to
 * getCityCategoryCards: a document matches by category id, display
 * name, or slugified display name. The card mapping is exactly the
 * /businesses mapping (toBusinessCard). Used by the category template
 * for its listing grid and per-city counts.
 */
export async function getCategoryCards(
  categoryId: string,
  categoryName: string
): Promise<PublicBusinessCard[]> {
  const seeds = SEED_BUSINESSES.filter((s) => s.categorySlug === categoryId).map((s) => ({
    id: `seed-${s.slug}`,
    name: s.name,
    slug: s.slug,
    category: s.category,
    city: s.city,
    phone: s.phone || '',
    description: s.description,
    featured: false,
  }))

  const [byName, byId] = await Promise.all([
    runEqualityQuery('businesses', [['status','approved'],['category',categoryName]]),
    categoryId !== categoryName ? runEqualityQuery('businesses', [['status','approved'],['category',categoryId]]) : Promise.resolve([] as ListingDoc[]),
  ])
  const seenIds = new Set<string>()
  const rows = [...byName, ...byId].filter(r => !seenIds.has(r.id) && seenIds.add(r.id))
  const now = Date.now()
  const cards: PublicBusinessCard[] = []
  for (const r of rows) {
    const data = applyPendingEdit(r.data, 'business', now)
    if (!isReleased(data.approvedAt, now)) continue
    const docCategory = data.category || data.mainCategory || ''
    const categoryMatches =
      docCategory === categoryName ||
      docCategory === categoryId ||
      slugify(docCategory) === slugify(categoryName)
    if (!categoryMatches) continue
    cards.push(toBusinessCard(r))
  }
  return sortFeaturedFirst(mergeSeedAndFirestore(seeds, cards))
}

export type UserBlogPost = {
  id: string
  title: string
  slug: string
  excerpt: string
  content: string
  authorName: string
  listingName: string
  createdAt: number | null
}

/** One approved community blog post by slug (Featured owners' posts), or null. */
export async function fetchUserBlogPostBySlug(slug: string): Promise<UserBlogPost | null> {
  try {
    const rows = await runEqualityQuery('blog_posts', [['slug', slug], ['status', 'approved']], 1)
    if (!rows[0]) return null
    const d = rows[0]
    const data = d.data
    return {
      id: d.id,
      title: data.title || 'Untitled post',
      slug: data.slug || d.id,
      excerpt: data.excerpt || '',
      content: data.content || '',
      authorName: data.authorName || '',
      listingName: data.listingName || '',
      createdAt: typeof data.createdAt === 'number' ? data.createdAt : null,
    }
  } catch {
    return null
  }
}

/** All approved community blog posts, newest first. */
export async function getApprovedUserBlogPosts(): Promise<UserBlogPost[]> {
  try {
    const docs = await runEqualityQuery('blog_posts', [['status', 'approved']])
    const rows: UserBlogPost[] = []
    docs.forEach((d) => {
      const data = d.data
      rows.push({
        id: d.id,
        title: data.title || 'Untitled post',
        slug: data.slug || d.id,
        excerpt: data.excerpt || '',
        content: data.content || '',
        authorName: data.authorName || '',
        listingName: data.listingName || '',
        createdAt: typeof data.createdAt === 'number' ? data.createdAt : null,
      })
    })
    rows.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0))
    return rows
  } catch {
    return []
  }
}

/* ============================================================
   Keyword-gap surfaces (ported 2026-11-06)
   ------------------------------------------------------------
   All helpers below are server-only, fail-soft (empty result on
   any Firestore denial), and invent nothing: ratings come only
   from approved reviews, area matches only from a listing's own
   area/address fields, and sitemap combos only from listings
   that actually exist.
   ============================================================ */

/** Average rating + review count per business, from APPROVED reviews only. */
export type ReviewAverage = { avg: number; count: number }

/**
 * Approved reviews aggregated by businessId. The Firestore rule for
 * /reviews allows read when status == 'approved', so this approved-
 * only query is rules-allowed server-side — no rules change needed.
 * Returns an empty map when Firestore is unreachable or denies the read.
 */
export async function getApprovedReviewAverages(): Promise<Map<string, ReviewAverage>> {
  const out = new Map<string, ReviewAverage>()
  try {
    const docs = await runEqualityQuery('reviews', [['status', 'approved']])
    const sums = new Map<string, { sum: number; count: number }>()
    docs.forEach((d) => {
      const data = d.data as any
      const businessId = typeof data.businessId === 'string' ? data.businessId : ''
      const rating = Number(data.rating)
      if (!businessId || !(rating >= 1 && rating <= 5)) return
      const cur = sums.get(businessId) || { sum: 0, count: 0 }
      cur.sum += rating
      cur.count += 1
      sums.set(businessId, cur)
    })
    sums.forEach((v, k) => out.set(k, { avg: v.sum / v.count, count: v.count }))
    return out
  } catch {
    return out
  }
}

export type RatedBusinessCard = PublicBusinessCard & { avgRating: number; reviewCount: number }

/**
 * Join listing cards with REAL review averages. Seed cards carry no
 * reviews (their ids never match a review businessId), so a seed
 * listing can never appear here — no rating is ever invented.
 * Sorted by average rating, then review count, then name.
 */
export function getTopRatedCards(
  cards: PublicBusinessCard[],
  averages: Map<string, ReviewAverage>,
  limit = 6
): RatedBusinessCard[] {
  const rated: RatedBusinessCard[] = []
  for (const card of cards) {
    const r = averages.get(card.id)
    if (r) rated.push({ ...card, avgRating: r.avg, reviewCount: r.count })
  }
  rated.sort((a, b) => b.avgRating - a.avgRating || b.reviewCount - a.reviewCount || a.name.localeCompare(b.name))
  return rated.slice(0, limit)
}

/** Normalize free text for area matching: lowercase, punctuation → spaces. */
function normalizeAreaText(value: string): string {
  return (value || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

/**
 * AREA MATCHING METHOD — documented here because it decides
 * which listings an area page shows:
 * A listing matches a district when the district name appears as a
 * whole word (or word sequence) inside the listing's own `area`
 * field (collected on the add-business form, e.g. "Gulberg, DHA,
 * Clifton...") OR inside its street `address` (e.g. an address of
 * "Shop 12, Main Boulevard, Gulberg III" matches district "Gulberg",
 * and "DHA Phase 5" matches "DHA"). Matching is token-based, not
 * raw substring, so "DHA" never matches inside an unrelated word.
 * Static seed listings carry neither an area nor an address field,
 * so they can NEVER match an area — an area page stays empty (and
 * therefore noindex) until an owner listing with a real area/address
 * appears there. Nothing is inferred from city alone.
 */
export function matchesArea(docArea: string, docAddress: string, areaName: string): boolean {
  const areaNorm = normalizeAreaText(areaName)
  if (!areaNorm) return false
  const needle = ` ${areaNorm} `
  return [normalizeAreaText(docArea), normalizeAreaText(docAddress)].some(
    (h) => h.length > 0 && ` ${h} `.includes(needle)
  )
}

/** Approved + released businesses in one city matching one district (see matchesArea). */
export async function getCityAreaCards(args: {
  city: string
  citySlug: string
  areaName: string
}): Promise<PublicBusinessCard[]> {
  const { city, citySlug, areaName } = args
  const rows = await runEqualityQuery('businesses', [['status','approved'],['city',city]])
  const now = Date.now()
  const cards: PublicBusinessCard[] = []
  for (const r of rows) {
    const data = applyPendingEdit(r.data, 'business', now)
    if (!isReleased(data.approvedAt, now)) continue
    const docCity = data.city || ''
    if (slugify(docCity) !== citySlug && docCity !== city) continue
    if (!matchesArea(data.area || '', data.address || '', areaName)) continue
    cards.push(toBusinessCard(r))
  }
  cards.sort(
    (a, b) => Number(b.featured === true) - Number(a.featured === true) || a.name.localeCompare(b.name)
  )
  return cards
}

/** Slug for a district name, identical to the area-page route segment. */
export function areaToSlug(areaName: string): string {
  return slugify(areaName)
}

export type SitemapGapData = {
  /** Listing-backed city×category combos (seed + released owner listings). */
  listingBackedCombos: Array<{ citySlug: string; categoryId: string }>
  /** Released approved owner-business slugs (seed slugs excluded — sitemap.ts adds those itself). */
  ownerBusinessSlugs: string[]
  /** Approved owner-company slugs (companies have no release cycle). */
  ownerCompanySlugs: string[]
  /** Area pages that have at least one matching listing. */
  areaPages: Array<{ citySlug: string; areaSlug: string; areaName: string; city: string }>
}

/**
 * Data for the sitemap extensions. Uses only data the
 * server side already reads: static seeds + the approved-status
 * business query (rules-allowed, same as the detail pages) filtered
 * through the SAME weekly release check the public pages use, so an
 * unreleased listing never leaks into the sitemap early. Fail-soft:
 * if the Firestore read fails, only seed-backed combos are returned
 * and no owner slugs or area pages are added.
 */
export async function getSitemapGapData(): Promise<SitemapGapData> {
  const comboSet = new Set<string>()
  for (const s of SEED_BUSINESSES) comboSet.add(`${s.citySlug}/${s.categorySlug}`)

  const ownerBusinessSlugs: string[] = []
  const rows = await fetchApprovedBusinesses()
  const now = Date.now()
  const releasedRows: ListingDoc[] = []
  for (const r of rows) {
    const data = applyPendingEdit(r.data, 'business', now)
    if (!isReleased(data.approvedAt, now)) continue
    releasedRows.push(r)
    if (typeof data.slug === 'string' && data.slug) ownerBusinessSlugs.push(data.slug)
    const docCity = data.city || ''
    const citySlug = slugify(docCity)
    const docCategory = data.category || data.mainCategory || ''
    const cat = CATEGORIES.find(
      (c) => c.id === docCategory || c.name === docCategory || slugify(c.name) === slugify(docCategory)
    )
    if (citySlug && cat) comboSet.add(`${citySlug}/${cat.id}`)
  }

  // Approved owner companies (no release cycle for companies).
  const ownerCompanySlugs: string[] = []
  const companyRows = await fetchApprovedCompanies()
  for (const r of companyRows) {
    const data = applyPendingEdit(r.data, 'company', now)
    if (typeof data.slug === 'string' && data.slug) ownerCompanySlugs.push(data.slug)
  }

  const areaPages: SitemapGapData['areaPages'] = []
  for (const [city, info] of Object.entries(CITY_INFO)) {
    if (!info.districts) continue
    const citySlug = slugify(city)
    for (const district of info.districts) {
      const hasListing = releasedRows.some((r) => {
        const data = applyPendingEdit(r.data, 'business', now)
        const docCity = data.city || ''
        if (slugify(docCity) !== citySlug && docCity !== city) return false
        return matchesArea(data.area || '', data.address || '', district)
      })
      if (hasListing) {
        areaPages.push({ citySlug, areaSlug: slugify(district), areaName: district, city })
      }
    }
  }

  const listingBackedCombos = [...comboSet].map((key) => {
    const [citySlug, categoryId] = key.split('/')
    return { citySlug, categoryId }
  })
  return { listingBackedCombos, ownerBusinessSlugs, ownerCompanySlugs, areaPages }
}
