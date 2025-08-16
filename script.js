// // Smooth Scrolling for Navigation Links
// document.querySelectorAll('a[href^="#"]').forEach(anchor => {
//     anchor.addEventListener('click', function (e) {
//         e.preventDefault();
//         document.querySelector(this.getAttribute('href')).scrollIntoView({
//             behavior: 'smooth'
//         });
//     });
// });

// // Highlight Active Section in the Navigation Bar
// window.addEventListener('scroll', () => {
//     const sections = document.querySelectorAll('section');
//     const navLi = document.querySelectorAll('nav ul li a');
    
//     let current = "";
    
//     sections.forEach(section => {
//         const sectionTop = section.offsetTop;
//         if (pageYOffset >= sectionTop - 50) {
//             current = section.getAttribute('id');
//         }
//     });

//     navLi.forEach(li => {
//         li.classList.remove('active');
//         if (li.getAttribute('href') === `#${current}`) {
//             li.classList.add('active');
//         }
//     });
// });
