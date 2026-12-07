import { projects } from '@/content/projects';
import SectionHeading from '@/components/ui/SectionHeading';
import MoreBuilds from './MoreBuilds';
import ProjectCase from './ProjectCase';

export default function Work() {
  const [flagship, ...rest] = projects;

  return (
    <section id="work" aria-labelledby="work-title" className="section">
      <div className="container-x">
        <SectionHeading
          id="work-title"
          eyebrow="Selected work"
          title="Commerce I’ve built end to end."
          lede="All three are live. Open one, browse the catalogue and fill a cart. Tender even takes a test payment through Stripe."
        />

        <div className="mt-14 grid grid-cols-1 gap-6">
          <ProjectCase project={flagship} featured />
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {rest.map((project) => (
              <ProjectCase key={project.slug} project={project} />
            ))}
          </div>
        </div>

        <MoreBuilds />
      </div>
    </section>
  );
}
