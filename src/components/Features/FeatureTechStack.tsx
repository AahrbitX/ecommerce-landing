import { TextAnimate } from "../ui/TextAnimate";

function FeatureTechStack() {
  return (
    <section id="tech-stack" className="scroll-mt-6 my-20 px-6">
      <h2 className="relative  mx-auto text-center text-4xl line font-semibold md:text-5xl lg:text-7xl text-balance font-raleway">
        <TextAnimate animation="slideUp" by="word" once>
          The Robust Tech Stack that Battle tested
        </TextAnimate>
      </h2>
    </section>
  );
}

export default FeatureTechStack;
