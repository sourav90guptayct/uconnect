import { dishAntennaApplications, dishAntennaCompatibleOems } from "@/data/dishAntennas";

export default function DishAntennaCompatibility() {
  return (
    <div className="grid gap-10 border-y border-border py-10 lg:grid-cols-2 lg:gap-16">
      <div>
        <h2 className="display-headline text-3xl text-foreground">Compatible OEM radios</h2>
        <dl className="mt-6 space-y-5">
          {dishAntennaCompatibleOems.map(({ manufacturer, models }) => (
            <div key={manufacturer} className="border-l-2 border-accent pl-4">
              <dt className="font-semibold text-foreground">{manufacturer}</dt>
              <dd className="mt-2 leading-relaxed text-muted-foreground">{models.join(" · ")}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-6 text-sm leading-relaxed text-muted-foreground">Confirm the exact radio variant, operating frequency, RF connectors and cable requirements with our team before ordering. Compatibility does not imply OEM endorsement.</p>
      </div>
      <div>
        <h2 className="display-headline text-3xl text-foreground">Connectivity in the field</h2>
        <dl className="mt-6 space-y-5">
          {dishAntennaApplications.map(({ title, description }) => (
            <div key={title}>
              <dt className="font-semibold text-foreground">{title}</dt>
              <dd className="mt-2 leading-relaxed text-muted-foreground">{description}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}