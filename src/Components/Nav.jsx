import { headerLogo } from "../Assets/images"
import { hamburger } from "../Assets/icons"
import { navLinks } from "../Constant"

  const Nav = () => {

  return (
    <>
    <header className="padding-x py-8 absolute z-10 w-full ">
      <nav className="max-container flex justify-between items-center">
        <a href="/">
          <img src={headerLogo} alt="Logo" width={130} height={29}  />
        </a>

        <ul className="flex-1 flex justify-center items-center list-none gap-16 max-lg:hidden">
          {navLinks.map((item) => (
            <li key={item.label}>
              
               <a href={item.href}
                className="font-montserrat leading-normal text-lg text-slate-gray"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden max-lg:block">
          <img src={hamburger} alt="hamburger" width={25} height={25} />
        </div>
      </nav>
    </header>
    </>
  )
}

export default Nav