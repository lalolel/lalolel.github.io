import { useMemo, useState } from 'react';
import { AnimatePresence, LayoutGroup, MotionConfig, motion } from 'motion/react';

export interface ProjectCard {
  id: string;
  title: string;
  summary: string;
  status: 'planned' | 'in-development' | 'live' | 'archived';
  tags: string[];
  /** null for planned projects, which have no case study yet */
  href: string | null;
}

const statusLabel: Record<ProjectCard['status'], string> = {
  planned: 'Planned',
  'in-development': 'In development',
  live: 'Live',
  archived: 'Archived',
};

const spring = { type: 'spring', stiffness: 380, damping: 34, mass: 0.9 } as const;
const ALL = 'All';

export default function ProjectGrid({ projects }: { projects: ProjectCard[] }) {
  const [active, setActive] = useState(ALL);

  const tags = useMemo(
    () => [ALL, ...Array.from(new Set(projects.flatMap((p) => p.tags))).sort()],
    [projects],
  );
  const visible = active === ALL ? projects : projects.filter((p) => p.tags.includes(active));

  return (
    <MotionConfig reducedMotion="user" transition={spring}>
      <div className="flex flex-col gap-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h3 className="text-2xl font-semibold tracking-tight">More projects</h3>
          <FilterTabs tags={tags} active={active} onChange={setActive} />
        </div>

        <motion.ul layout className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((project) => (
              <motion.li
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.96, filter: 'blur(4px)' }}
                animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                exit={{ opacity: 0, scale: 0.96, filter: 'blur(4px)' }}
              >
                <Card project={project} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>
    </MotionConfig>
  );
}

/** Apple-style segmented control with a sliding highlight. */
function FilterTabs({
  tags,
  active,
  onChange,
}: {
  tags: string[];
  active: string;
  onChange: (tag: string) => void;
}) {
  return (
    <LayoutGroup id="project-filter">
      <div
        role="toolbar"
        aria-label="Filter projects by topic"
        className="flex flex-wrap gap-1 rounded-full bg-sunken p-1 ring-1 ring-line"
      >
        {tags.map((tag) => {
          const selected = tag === active;
          return (
            <button
              key={tag}
              type="button"
              aria-pressed={selected}
              onClick={() => onChange(tag)}
              className={`relative rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors duration-300 ${
                selected ? 'text-ink' : 'text-muted hover:text-ink'
              }`}
            >
              {selected && (
                <motion.span
                  layoutId="filter-pill"
                  className="absolute inset-0 rounded-full bg-surface shadow-sm ring-1 ring-line"
                />
              )}
              <span className="relative">{tag}</span>
            </button>
          );
        })}
      </div>
    </LayoutGroup>
  );
}

function Card({ project }: { project: ProjectCard }) {
  const planned = project.href === null;

  const body = (
    <>
      <div className="flex items-center justify-between gap-3">
        <span className={`text-xs font-semibold ${planned ? 'text-muted' : 'text-accent-ink'}`}>
          {statusLabel[project.status]}
        </span>
        {!planned && (
          <span
            aria-hidden="true"
            className="text-muted transition-transform duration-300 ease-apple group-hover:translate-x-1 group-hover:text-accent-ink"
          >
            →
          </span>
        )}
      </div>
      <h4 className="mt-5 text-xl font-semibold tracking-tight">{project.title}</h4>
      <p className="mt-2 flex-1 leading-relaxed text-muted">{project.summary}</p>
      <div className="mt-6 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span key={tag} className="chip">
            {tag}
          </span>
        ))}
      </div>
    </>
  );

  if (planned) {
    return (
      <div className="flex h-full flex-col rounded-3xl border border-dashed border-muted/35 p-7">
        {body}
      </div>
    );
  }

  return (
    <a
      href={project.href ?? undefined}
      className="card group flex h-full flex-col p-7 transition-transform duration-500 ease-apple hover:-translate-y-1"
    >
      {body}
    </a>
  );
}
