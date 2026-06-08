const reveals = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if(entry.isIntersecting){
            entry.target.classList.add('active');
        }

    });

}, {
    threshold: 0.15
});

reveals.forEach(section => {
    observer.observe(section);
});

const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {

    if(window.scrollY > 400){
        backToTop.classList.add('show');
    }else{
        backToTop.classList.remove('show');
    }

});