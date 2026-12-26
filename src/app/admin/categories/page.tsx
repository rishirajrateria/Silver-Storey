import React from 'react';
import Link from 'next/link';
import { requireSession } from '@/lib/auth';
import { prisma, safeQuery } from '@/lib/db/client';
import AdminNav from '@/components/admin/AdminNav';
import {
  AdminPageHeader,
  Badge,
  Card,
  EmptyState,
  LinkButton,
} from '@/components/admin/ui';
import DeleteButton from '@/components/admin/DeleteButton';
import { getHomeCardsVisible } from '@/lib/db/settings';
import { deleteCategory, setHomeCardsVisible } from '../content-actions';

export const dynamic = 'force-dynamic';

export default async function CategoriesPage() {
  const session = await requireSession();
  const rows = await safeQuery(
    () =>
      prisma.category.findMany({
        orderBy: [{ order: 'asc' }, { createdAt: 'asc' }],
      }),
    [],
    'admin categories',
  );
  const cardsVisible = await getHomeCardsVisible();

  return (
    <>
      <AdminNav email={session.email} />
      <main className="mx-auto max-w-6xl px-6 py-10">
        <AdminPageHeader
          title="Categories"
          description="Room cards shown on the home page, with their starting prices."
          backHref="/admin"
          action={
            <LinkButton href="/admin/categories/new">Add category</LinkButton>
          }
        />

        <Card className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="font-medium text-black">
              Home page section:{' '}
              <span
                className={cardsVisible ? 'text-green-700' : 'text-red-700'}
              >
                {cardsVisible ? 'Shown' : 'Hidden'}
              </span>
            </p>
            <p className="text-sm text-black/50">
              {cardsVisible
                ? 'Visitors see the scrolling room cards on the home page.'
                : 'The room cards are hidden from the home page. Nothing below is deleted.'}
            </p>
          </div>
          <form action={setHomeCardsVisible}>
            <input type="hidden" name="visible" value={String(!cardsVisible)} />
            <button
              type="submit"
              className="rounded-full border border-black px-5 py-2.5 text-sm font-medium text-black transition-colors hover:bg-black hover:text-white"
            >
              {cardsVisible ? 'Hide from home page' : 'Show on home page'}
            </button>
          </form>
        </Card>

        {rows.length === 0 ? (
          <EmptyState
            message="No categories yet."
            action={
              <LinkButton href="/admin/categories/new">
                Add the first one
              </LinkButton>
            }
          />
        ) : (
          <Card className="!p-0">
            <ul className="divide-y divide-black/10">
              {rows.map((c) => (
                <li key={c.id} className="flex items-center gap-4 px-6 py-4">
                  <div className="h-14 w-16 shrink-0 overflow-hidden rounded-lg bg-black/5">
                    {c.imageUrl && (
                      <img
                        src={c.imageUrl}
                        alt=""
                        className="h-full w-full object-cover"
                      />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium text-black">{c.name}</p>
                    <p className="text-sm text-black/50">
                      {c.price} · order {c.order}
                    </p>
                  </div>
                  <Badge on={c.published} />
                  <Link
                    href={`/admin/categories/${c.id}`}
                    className="text-sm font-medium text-black underline-offset-2 hover:underline"
                  >
                    Edit
                  </Link>
                  <DeleteButton
                    action={deleteCategory}
                    id={c.id}
                    label={c.name}
                  />
                </li>
              ))}
            </ul>
          </Card>
        )}
      </main>
    </>
  );
}
