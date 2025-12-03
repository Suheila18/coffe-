function Contact () {
    return<>
    <div className="mt-10">
        <div>
            <h1 className="text-2xl text-center font-semibold ">CONTACT US</h1>
            <div className="w-14 h-1 bg-orange-400 mx-auto mt-2 rounded"></div>
        </div>
          <div className="flex justify-between mt-6 px-24">
        <div className="">
            <p> <i class="fa-solid fa-envelope"></i> info@suhaybamohamed47gmail.com</p>
            <p className="mt-3"> <i class="fa-solid fa-phone"></i> (252) 619473718</p>
            <p className="mt-3"><i class="fa-regular fa-clock"></i> Monday-thursday 1:00PM-7:00PM</p>
         <p className="mt-3"><i class="fa-regular fa-clock"></i> Friday: Closed</p>
            <p className="mt-3"> <i class="fa-solid fa-globe"></i> WWW.codingnepalweb.com</p>
        </div>
        <div>
            <div className="border-2 px-6 py2 hover:border-amber-200 rounded-md mt-0 text-xl">
            <input type="text" placeholder="Your Name" />
            </div>
            <div className="border-2 px-6 mt-3 py2 hover:border-amber-200 rounded-md text-xl">
            <input type="text" placeholder="Your Email" />
            </div>
            <div className="border-2 px-6 h-24 py2 mt-3 hover:border-amber-200 rounded-md text-xl">
            <input type="text" placeholder="Your Massege" />
            </div>
            <div className="w-80">
                 <button className="mt-3 text-black border-2 border-gray-600 px-4 rounded-2xl ml-16 text-xl font-semibold hover:bg-amber-950 hover:text-white hover:border-none">Sumbit</button>
            </div>
        </div>
         </div>
    </div>
    </>
}
export default Contact