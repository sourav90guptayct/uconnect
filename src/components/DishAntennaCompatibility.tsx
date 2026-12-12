import { dishAntennaApplications, dishAntennaCompatibleOems } from "@/data/dishAntennas";

export default function DishAntennaCompatibility() {
  return (
    <div className="grid gap-6 border-y border-border py-6 lg:grid-cols-2 lg:gap-10">
      <div>
        <h2 className="display-headline text-2xl text-foreground">Compatible OEM radios</h2>
        <dl className="mt-4 space-y-3">
          {dishAntennaCompatibleOems.map(({ manufacturer, models }) => (
            <div key={manufacturer} className="border-l-2 border-accent pl-4">
              <dt className="font-semibold text-foreground">{manufacturer}</dt>
              {models.length > 0 && <dd className="mt-1 leading-relaxed text-muted-foreground">{models.join(" · ")}</dd>}
            </div>
          ))}
        </dl>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">Confirm the exact radio variant, operating frequency, RF connectors and cable requirements with our team before ordering. Compatibility does not imply OEM endorsement.</p>
      </div>
      <div>
        <h2 className="display-headline text-2xl text-foreground">Connectivity in the field</h2>
        <dl className="mt-4 space-y-3">
          {dishAntennaApplications.map(({ title, description }) => (
            <div key={title}>
              <dt className="font-semibold text-foreground">{title}</dt>
              <dd className="mt-1 leading-relaxed text-muted-foreground">{description}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}