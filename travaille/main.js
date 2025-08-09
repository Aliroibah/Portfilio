/*======toglle===*/
let menuIcon = document.querySelector('#menue-icon');
let navbar = document.querySelector('.navbar');
menuIcon.onclick = () => {
    menuIcon.classList.toggle('fa-xmark');
    navbar.classList.toggle('active');
}
/*======scrole section===*/
let section = document.querySelectorAll('section');
let navlinks = document.querySelectorAll('header nav a');
window.onscroll = () =>{
    section.forEach(sec => {
        let top = window.scrollY;
        let offset = sec.offsetTop = 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');
        if(top >= offset && top < offset + height){
            navlinks.forEach.apply(links => {
                links.classList.remove('active');
                document.querySelector('header nav a[href*=' + id +']').classList.add('active');
            });
        };
    });
    /*sticky navbar*/
    let header = document.querySelector('header');
    header.classList.toggle('sticky', window.scrollY > 100);

    /*========= remove toggle icon and nav bar======*/
    menuIcon.classList.remove('fa-xmark');
    navbar.classList.remove('active');
};

/*========= scrol reveal ======*/
ScrollReveal({
    distance:'80px',
    durration:2000,
    delay: 200,

});
ScrollReveal().reveal('.home-contient, heading', { origin: 'top'});
ScrollReveal().reveal('.home-img, .services-container, .portfolio-box, .contact form', { origin: 'buttom'});
ScrollReveal().reveal('.home-contact h1, about-img', { origin: 'left' });
ScrollReveal().reveal('.home-contact p, about-content', { origin: 'right' });
/*========= typing ======*/
const typed = new Typed('.multiple-text',{
    strings: ['Frontend Developer' ,'Web Designer'],
    typeSpeed: 70,
    backSpeed: 70,
    backDelay: 1000,
    loop: true,
});
function sendEmail(){
    Email.send({
        Host : "smtp.gmail.com",
        Username : "aliroibah93@gmail.com",
        Password : "aliroibah",
        To : 'aliroibah93@gmail.com',
        From : document.getElementById("email").value,
        Subject : "This is the subject",
        Body : "And this is the body"
    }).then(
      message => alert(message)
    );
}


