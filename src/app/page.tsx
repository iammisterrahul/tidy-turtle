import { Fragment } from "react/jsx-runtime";
import Banner from "./_utils/banner";
import Services from "./_utils/services";

export default function Home() {
  return (
    <Fragment>
    <section className="min-h-screen h-screen pt-20 bg-background">
        <Banner />
    </section>
    <Services />
    </Fragment>
  );
}
