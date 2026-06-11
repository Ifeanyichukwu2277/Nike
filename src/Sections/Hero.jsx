import Button from "../Components/Button"
import {arrowRight} from "../Assets/icons"
import {shoes, statistics } from "../Constant"
import { bigShoe1 } from "../Assets/images"
import  ShoeCard  from "../Components/ShoeCard"
import {useState} from "react"

const Hero = () => {

const [bigShoeImg, setBigShoeImg] = useState(bigShoe1)
  return (
    <section
  id="home"
  className="max-container w-full flex-1 flex xl:flex-row flex-col
  justify-center min-h-screen gap-10  "
>
  <div className="relative xl:w-[45%] flex flex-col justify-center
    items-start w-full padding-x pt-28"
    
  >
    <p className="font-montserrat text-xl text-coral-red">
      Our Summer Collections
    </p>
    <h1 className="mt-10 font-palanquin text-8xl max-sm:text-[72px] max-sm:leading-[82px] font-bold ">
      <span className="xl:bg-white  xl:whitespace-nowrap relative z-10 pr-10">
         The New Arrivals
        </span>
      <br/>
      <span className="text-coral-red inline-block mt-3">Nike</span> Shoes
    
    </h1>
    <p className="font-montserrat text-slate-gray text-lg leading-8 mt-6 mb-14 sm:max-w-sm">
    Discover Nike stylish Arrivals, Quality comfort
    and innovation for your active life.</p>
    <Button label="Shop Now" iconUrl={arrowRight}/>

    <div className="flex justify-start items-start  mt-20 w-full gap-10">
      {statistics.map ((stat,) => (
        <div key ={stat.label} className="flex flex-col">
        <p className="text-4xl font-palanquin font-bold">{stat.value}</p>
        <p className="text-slate-gray font-montserrat leading-7">{stat.label}</p>
        </div>
      ))}

    </div>
  </div>
  <div className="relative flex-1 flex justify-center items-center xl:min-h-screen
     max-xl:py-40 bg-primary bg-cover bg-hero bg-center">
    <img 
     src ={bigShoeImg}
      alt="shoe collection"
      width={610}
      height={500}
      className="object-contain relative z-10"
      />
      <div className="flex sm:gap-6 gap-4 absolute -bottom-[5%] sm:left-[10%] max-sm:px-6">
      {shoes.map((shoe) => ( <div key={shoes}><ShoeCard 
       imgURL={shoe}
       changeBigShoeImage={(shoe) => setBigShoeImg(shoe)}
       bigShoeImg={bigShoeImg}
       /> </div>))}
      </div>
  </div>
</section>
  )
}

export default Hero