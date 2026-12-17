import OrderHero from "../components/order/OrderHero";
import OrderForm from "../components/order/OrderForm";
import OrderSteps from "../components/order/OrderSteps";

export default function Order() {
  return (
    <>
      <OrderHero />
      <div className="conteneur grid gap-16 py-20 lg:grid-cols-[3fr_2fr]">
        <OrderForm />
        <OrderSteps />
      </div>
    </>
  );
}
