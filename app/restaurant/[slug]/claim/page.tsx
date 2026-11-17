import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getRestaurantBySlug } from '@/lib/restaurants';
import { OwnershipCta } from '@/components/OwnershipCta';

// Who is signed in decides what this page shows, so it is built for each
// visitor. It sits on its own address so the restaurant page above it can be
// kept and served without building it again (2026-11-17, after server CPU
// paused the site). Robots stay out: it is a form, not a page to land on.
export const dynamic = 'force-dynamic';

export const metadata: Metadata = { title: 'Claim this restaurant', robots: { index: false, follow: false } };

export default async function ClaimPage({ params }: { params: { slug: string } }) {
  const restaurant = await getRestaurantBySlug(params.slug);
  if (!restaurant || !restaurant.isListed) notFound();

  return (
    <div className="mx-auto max-w-xl px-4 py-10 sm:py-14">
      <p className="text-sm">
        <Link href={`/restaurant/${restaurant.slug}`} className="font-medium text-accent-ink hover:underline">
          Back to {restaurant.name}
        </Link>
      </p>
      <h1 className="mt-3 font-display text-2xl font-semibold text-ink">Claim {restaurant.name}</h1>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        Run this place? Claim it to post a reel and keep its details right. We check with you before
        the page is yours.
      </p>
      <div className="mt-6">
        <OwnershipCta restaurantId={restaurant.id} slug={restaurant.slug} />
      </div>
    </div>
  );
}
