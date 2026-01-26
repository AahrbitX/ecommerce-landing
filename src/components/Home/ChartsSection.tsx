import {
  AnimatedCard,
  CardBody,
  CardDescription,
  CardTitle,
  CardVisual,
} from "@/components/animated/animated-card";
import { Visual1 } from "../animated/animated-card-line";
import { Visual2 } from "../animated/animated-card-pie";
import { Visual3 } from "@/components/animated/animated-card-box";

export default function ChartsSection() {
  return (
    <section className="container mx-auto md:mt-12 md:mb-34 max-w-7xl my-10 px-6">
      <div className="mb-10 md:mb-26">
        <p className="text-tiny font-bold tracking-[0.3em] text-primary uppercase mb-3 text-center sm:text-start">
          USEFUL INSIGHTS
        </p>
        <h2 className="text-4xl md:text-5xl font-semibold text-black tracking-tighter font-raleway text-center sm:text-start">
          The Commerce Data that matters
        </h2>
      </div>
      <div className="flex items-center flex-wrap justify-center gap-8 sm:gap-26">
        <AnimatedCard className="sm:scale-125">
          <CardVisual>
            <Visual3 mainColor="#ff6900" secondaryColor="#f54900" />
          </CardVisual>
          <CardBody>
            <CardTitle>Powerful Analytics</CardTitle>
            <CardDescription>
              Get powerful analytics of customer behaviour.
            </CardDescription>
          </CardBody>
        </AnimatedCard>
        <AnimatedCard className="sm:scale-125">
          <CardVisual>
            <Visual1 mainColor="#ff6900" secondaryColor="#f54900" />
          </CardVisual>
          <CardBody>
            <CardTitle>Data Scale</CardTitle>
            <CardDescription>
              Scale the infra with custom addons with ease.
            </CardDescription>
          </CardBody>
        </AnimatedCard>
        <AnimatedCard className="sm:scale-125">
          <CardVisual>
            <Visual2 mainColor="#ff6900" secondaryColor="#f54900" />
          </CardVisual>
          <CardBody>
            <CardTitle>Required Modules</CardTitle>
            <CardDescription>
              Get all the required modules to long last in the field.
            </CardDescription>
          </CardBody>
        </AnimatedCard>
      </div>
    </section>
  );
}
