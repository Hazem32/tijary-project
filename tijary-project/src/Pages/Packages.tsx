import Header from "../Components/Header";
import Bg from "../assets/Images/Carousel-3.jpg"
import Packs from "../Components/Packs";




function Packages () {
    return(
        <>
        <Header title="صالونات الحلاقة و التجميل" TitleColor="#ffffff" BgImg={Bg}/>
        <Packs/>
        </>
    )
}

export default Packages;