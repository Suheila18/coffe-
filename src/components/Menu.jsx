import img from "../assets/kkk.png"
import imag from "../assets/hjhj.png"
import image from "../assets/ss.png"
function Menu () {
    return<>
    <div className="mt-1 bg-gray-950 text-white">
        <div className=" ">
           <h1 className="text-center text-2xl font-semibold pt-2 ">OUR MENU</h1>
            <div className="w-14 h-1 bg-orange-400 mx-auto mt-2 rounded"></div>

        </div>
        <div className="flex justify-between px-10">
        <div>
            <img className="w-64 h-80" src={img} alt="" />
            <p className="font-bold ml-16 -mt-5">Hot Peverages</p>
            <p className="font-thin ml-4">Wide Range of stimating hot <br /> coffe to make your fresh and light</p>
        </div>
        {/*  */}
        <div>
            <img src={imag} alt="" />
            <p className="font-bold ml-16 mt-7">Hot Peverages</p>
            <p className="font-thin ml-4">Wide Range of stimating hot <br /> coffe to make your fresh and light</p>
        </div>
        {/*  */}
        <div>
            <img src={image} alt="" />
            <p className="font-bold ml-16 mt-7">Hot Peverages</p>
            <p className="font-thin ml-4">Wide Range of stimating hot <br /> coffe to make your fresh and light</p>
        </div>
        </div>
    </div>
    {/*  */}
    </>
}
export default Menu