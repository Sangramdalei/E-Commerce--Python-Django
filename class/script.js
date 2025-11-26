const slides = document.querySelectorAll(".sliding")
//console.log(slides)
var counter = 0;
slides.forEach(
    (sliding,index)=>{
        sliding.style.left =`${index * 100}%`
    }
)
const goPrev =()=>{
    counter--

    slideImage()
}
const goNext = () =>{
    if(counter<slides.length-1){
    counter++
    slideImage()
}
}
const slideImage = () =>{
   slides.forEach(
    (sliding) => {
        sliding.style.transform = `translateX(-${counter * 100}%)`
    }
   )
}
