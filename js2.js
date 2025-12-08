const navMenu=document.getElementById("nav-menu");
const navLink=document.querySelectorAll(".nav-link");
const sections=document.querySelectorAll("section");
const humberger=document.getElementById("humberger");
const scrollUpbtn=document.getElementById("scrollUp");
const scrollHeader=document.getElementById("navbar");

humberger.addEventListener("click",()=>{
    navMenu.classList.toggle("left-[0]");
    humberger.classList.toggle('fa-xmark')
})
navLink.forEach((link)=>{
link.addEventListener("click",()=>{
    navMenu.classList.toggle("left-[0]");
    humberger.classList.toggle('fa-xmark')
})
})

//**************swiper*************//
const swiper = new Swiper('.swiper', {
  // Optional parameters
  speed:400,
  spaceBetween:30,
  autoPlay:{
    delay:3000,
    disableOnInteracion:false
  },


  // If we need pagination
  pagination: {
    el: '.swiper-pagination',
      clickable:true  
  },
  grabCursor:true,
  breakpoints:{
   640:{
      slidesPerView:1
   },
   768:{
      slidesPerView:2
   },
   1024:{
      slidesPerView:3
   }
  }
 
});

/************show scroll up*************/

window.addEventListener("scroll",()=>{
if(window.scrollY>=250){
    scrollUpbtn.classList.remove("-bottom-1/2"); 
    scrollUpbtn.classList.add("bottom-4")
}else{
     scrollUpbtn.classList.remove("bottom-4");
    scrollUpbtn.classList.add("-bottom-1/2")
}
})

/************change background header*************/

window.addEventListener("scroll",()=>{
if(window.scrollY>=50){ 
    scrollHeader.classList.add("border-b","border-yellow-500")
}else{
     scrollHeader.classList.remove("border-b","border-yellow-500");
}
})
/************scroll sections active link*************/
window.addEventListener("scroll",()=>{
    let current="home";

sections.forEach(section=>{
    const sectiontop=section.offsetTop;
    if(window.scrollY>=sectiontop-60){
        current=section.getAttribute("id")
    }
})
navLink.forEach(item=>{
    item.classList.remove("active")
    if(item.href.includes(current)){
        item.classList.add("active")
    }
})
})
/************scroll reveal animation*************/
const sr = ScrollReveal({
    origin:"top",
    distance:"60px",
    duration:2500,
    delay:300,
    reset:true
})
sr.reveal(`.home__data , .about__top , .popular__top , .review__top , .review__swiper
    , .footer__icon , .footer__content , .copy__right`);
sr.reveal(`.home__image`,{delay:500,scale:0.5});
sr.reveal(`.service__card , .popular__card`,{interval:100});
sr.reveal(`.about__leaf`,{delay:1000,origin:"right"});
sr.reveal(`.about__item_1-content , .about__item_2-img`,{origin:"right"});
sr.reveal(`.about__item_2-content , .about__item_1-img`,{origin:"left"});
sr.reveal(`.review__leaf , .footer__floral`,{delay:1000,origin:"left"});

