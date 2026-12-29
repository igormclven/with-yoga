import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { getActivityBySlug, getActivitySlugs } from "@/lib/activities";

import { ActivityDetailView } from "./activity-detail-view";

interface ActivityPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getActivitySlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ActivityPageProps): Promise<Metadata> {
  const { slug } = await params;
  const activity = getActivityBySlug(slug);

  if (!activity) {
    return { title: "Actividad no encontrada" };
  }

  return {
    title: activity.title,
    description: activity.summary,
    alternates: {
      canonical: `/actividades/${activity.slug}`,
    },
    openGraph: {
      title: activity.title,
      description: activity.summary,
      type: "article",
    },
  };
}

export default async function ActivityPage({ params }: ActivityPageProps) {
  const { slug } = await params;
  const activity = getActivityBySlug(slug);

  if (!activity) {
    notFound();
  }

  return <ActivityDetailView activity={activity} />;
}
