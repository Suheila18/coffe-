import img from "../assets/coffe.png"
function Home (){
    return <>
    <div className="bg-amber-950 h-[506px]">
    <div className="flex justify-between px-10 pt-3">
        <div className="">
        <h1 className=" font-semibold text-2xl text-white ">☕Coffee</h1>
        </div>
        <ul className="flex gap-10">
            <li className=" hover:bg-yellow-600 hover:px-4 hover:rounded-2xl text-white">Home</li>
            <li className=" hover:bg-yellow-600 hover:px-4 hover:rounded-2xl  text-white">About</li>
            <li className=" hover:bg-yellow-600 hover:px-4 hover:rounded-2xl  text-white">Menu</li>
            <li className=" hover:bg-yellow-600 hover:px-4 hover:rounded-2xl  text-white">Testimonials</li>
            <li className=" hover:bg-yellow-600 hover:px-4 hover:rounded-2xl  text-white">Gallery</li>
            <li className=" hover:bg-yellow-600 hover:px-4 hover:rounded-2xl  text-white">Contact</li>
        </ul>
    </div>
    {/*  */}
    <div className=" flex gap-64 ">
    <div className="mt-24">
    <div className=" ">
        <h1 className="font-semibold ml-7  text-3xl text-amber-400">Best Coffee</h1>
        <p className=" ml-7 font-semibold mt-2 text-xl text-white">Make your day great with our <br /> special coffe!</p>
        <p className=" ml-7 mt-2 text-white">Welecome to our coffe paradise.where every bean tells <br /> a story and every cup sparks joy.</p>
    </div>
    <div className="ml-20 mt-4 flex gap-5">
        <button className="bg-amber-600 text-amber-950 px-3 py-1 rounded-2xl hover:border-2 hover:border-white hover:bg-orange-950  hover:text-white">Order Now</button>
        <button className=" border-2 border-white hover:bg-amber-600 hover:border-none hover:text-amber-950 text-white px-3 rounded-2xl">Contact Us</button>
    </div>
    </div>

     <div>
        <img className="mt-14 w-80 h-80" src={img} alt="" />
    </div>
    </div>
    </div>
   
    </>
}
export default Home