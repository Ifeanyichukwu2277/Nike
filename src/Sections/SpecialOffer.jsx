import { arrowRight } from "../Assets/icons"
import { offer } from "../Assets/images"
import Button from "../Components/Button"

const SpecialOffer = () => {
  return (
    <section className="flex justify-between items-center
    max-xl:flex-col-reverse gap-10 max-container">
      <div className="flex-1">
        <img
          src={offer}
          alt="offer"
          width={773}
          height={687}
          className="object-contain w-full"
        />
      </div>

      <div className="flex flex-1 flex-col">
        <h2 className="font-palanquin capitalize text-4xl font-bold lg:max-w-lg">
    
          <span className="text-coral-red inline-block mt-3">Special</span> Offer
        </h2>
        <p className="mt-4 lg:max-w-lg info-text">
          Take advantage of our limited-time deals and discover the perfect blend of fashion 
          and functionality. Whether you're training, running, or simply making a
           statement.
        </p>
        <p className="mt-6 lg:max-w-lg info-text">
            our special offers bring you top-quality products
            at exceptional value. Don't miss out on the opportunity to elevate your 
            style and performance with our exclusive discounts and promotions.
        </p>
        <div className="mt-11 flex flex-wrap gap-4">
          <Button label="Shop Now" iconUrl={arrowRight}/>
          <Button label="learn More" 
          backgroundColor="bg-white"
          borderColor="border-slate-gray"
          textColor="tex-slate-gray"
          />
        </div>
      </div>
    </section>
  )
}

export default SpecialOffer

