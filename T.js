// አዝራሩን በID እንይዛለን
const ctaButton = document.getElementById('callToAction');

// አዝራሩ ሲጫን የሚሰራውን ተግባር እንጽፋለን
ctaButton.addEventListener('click', function() {
    alert('ስራዎቼ በቅርቡ ይጫናሉ! ስለጎበኙን እናመሰግናለን።');
    
    // ገጹን ወደ አገልግሎት ክፍሉ ያንሸራትታል (smooth scroll)
    document.getElementById('services').scrollIntoView({ behavior: 'smooth' });
});

// የናቪጌሽን አገናኞች ለስላሳ ሽግግር እንዲኖራቸው ማድረግ
document.querySelectorAll('.navbar a').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault(); // መደበኛውን የገጽ ዝላይ ይከለክላል
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});
