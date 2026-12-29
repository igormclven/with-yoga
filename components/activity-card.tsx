"use client";

import Link from "next/link";
import { ArrowRight, Calendar } from "@gympass/yoga-icons";

import { categoryLabels, levelLabels, type Activity } from "@/lib/activities";
import { Icon } from "@/lib/yoga-components";

export function ActivityCard({ activity }: { activity: Activity }) {
  return (
    <article className={`activity-card accent-${activity.color}`}>
      <div className="activity-card-top" aria-hidden="true" />
      <div className="activity-card-body">
        <div className="row-wrap">
          <span className="pill">{categoryLabels[activity.category]}</span>
          <span className="pill pill-soft">{levelLabels[activity.level]}</span>
        </div>

        <h3 className="activity-title">
          <Link href={`/actividades/${activity.slug}`}>{activity.title}</Link>
        </h3>
        <p className="activity-summary">{activity.summary}</p>

        <div className="activity-meta">
          <span>
            <Icon as={Calendar} size="xsmall" fill="currentColor" />
            {activity.durationMin} min
          </span>
          <span>{activity.slots[0].instructor}</span>
        </div>

        <div className="activity-footer">
          <span className="small-text muted">{activity.slots[0].label}</span>
          <Link
            href={`/actividades/${activity.slug}`}
            className="card-link row"
          >
            Ver horarios
            <Icon as={ArrowRight} size="xxsmall" fill="currentColor" />
          </Link>
        </div>
      </div>
    </article>
  );
}
