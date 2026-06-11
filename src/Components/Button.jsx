

export const Button = ({label, iconUrl, textColor, backgroundColor, borderColor, fullWidth}) => {
  return (
    <button className={`flex justify-center items-center 
    gap-2 px-7 py-4 text-lg leading-none border font-montserrat
    ${
      backgroundColor 
      ? `${backgroundColor} ${textColor} ${borderColor}`
    : "bg-coral-red text-white border-coral-red "} rounded-full ${fullWidth && "w-full"}`}>
        {label}

    {iconUrl &&  <img 
        src={iconUrl}
        alt="Arrow right icon"
        className="ml-2 rounded-full w-5 h-5"
        /> }

    </button>
  )
}

export default Button