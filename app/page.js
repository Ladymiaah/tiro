import Image from "next/image";

export default function Home() {
  return (
    <div className="px-4 sm:px-10 py-6 sm:py-12">
      {/* Hero Wrapper */}
      <div className="grid md:grid-cols-2 gap-10 items-stretch">
        
        {/* Left Section (Navbar + Small Image + Text) */}
        <div className="flex flex-col justify-start">
          
          {/* Navbar inside left section */}
          <header className="flex justify-between items-center mb-6 sm:mb-10">
            <Image src="/logo.png" alt="My Brand Logo" width={80} height={50} />
            <nav className="space-x-6 text-sm text-gray-600 hidden sm:block">
              <a href="#features" className="hover:text-gray-900">Products</a>
              <a href="#pricing" className="hover:text-gray-900">Solutions</a>
              <a href="#resources" className="hover:text-gray-900">Resources</a>
              <a href="#contact" className="hover:text-gray-900">Pricing</a>
            </nav>
            <button className="bg-gray-100 px-3 py-1 rounded-full">Sign In</button>
          </header>

          {/* Image directly below navbar */}
          <div className="mb-6 sm:mb-10">
            <Image 
  src="/img1.png" 
  alt="Rating Image" 
  width={150} 
  height={80} 
  className="rounded-lg" 
  style={{ height: "auto" }}
/>

          </div>

          {/* Hero Text */}
          <h1 className="text-3xl sm:text-6xl font-bold">
            Verified emails. 
            <br className="hidden sm:block" /> Accurate Phone 
            <br className="hidden sm:block" /> Numbers
          </h1>

          <p className="mt-6 sm:mt-20 text-gray-700 font-sans">
            The first prospering tool that pulls live data in real time as 
            <br className="hidden sm:block" />
            you search — giving you accurate, reliable contact info you 
            <br className="hidden sm:block" /> 
            can count on.
          </p>

          {/* Buttons */}
          <div className="mt-8 space-x-4">
            <button className="bg-black text-white text-sm py-3 px-5 rounded-full">
              Try Tiro for free
            </button>
            <button className="bg-gray-100 text-sm py-3 px-5 rounded-full">
              Book a demo
            </button>
          </div>
        </div>

        {/* Right Section (Hero Image) */}
        <div className="flex justify-center items-start">
          <Image src="/HeroImg.png" alt="Hero Image" width={500} height={500} className="rounded-lg" />
        </div>
      </div>
    </div>
  );
}
