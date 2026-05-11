const swiper = new Swiper('.swiper', {
  // Optional parameters
  direction: 'horizontal',
  loop: true,

  
  
});

document.addEventListener('scroll',e=>{
const header= document.querySelector("header");
if(window.scrollY>100){
    header.classList.add("scroll");
}else{
    header.classList.remove("scroll");
}
});

document.addEventListener('scroll', e => {
    const links = document.querySelectorAll("header nav ul li a");
    links.forEach(link => {
        if(window.scrollY > 100){
            link.classList.add("scroll");
        } else {
            link.classList.remove("scroll");
        }
    });
});