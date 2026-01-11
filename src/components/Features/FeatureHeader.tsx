import { TextAnimate } from "../ui/TextAnimate";

function FeatureHeader() {
  return (
    <div>
      <h1 className="relative  mx-auto text-center text-4xl line font-semibold md:text-5xl lg:text-7xl text-balance font-raleway">
        <TextAnimate animation="slideUp" by="word" once>
          The All-in-One Ecommerce Stack that covers Everything
        </TextAnimate>
      </h1>
    </div>
  );
}

export default FeatureHeader;
