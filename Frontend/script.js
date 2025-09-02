document.addEventListener('DOMContentLoaded', function () {
  var learnMoreBtn = document.getElementById('learn-more-btn');
  var learnMoreSection = document.getElementById('learn-more-section');
  if (learnMoreBtn && learnMoreSection) {
    learnMoreBtn.addEventListener('click', function () {
      // toggle visibility using inline style (keeps change minimal)
      if (learnMoreSection.style.display === 'none' || learnMoreSection.style.display === '') {
        learnMoreSection.style.display = 'block';
        learnMoreSection.scrollIntoView({ behavior: 'smooth' });
      } else {
        learnMoreSection.style.display = 'none';
      }
    });
  }

  // show "About Us" when scrolled near bottom
  window.addEventListener('scroll', function () {
    var aboutUsSection = document.getElementById('about-us');
    if (!aboutUsSection) return;
    var windowHeight = window.innerHeight;
    var scrollPosition = window.scrollY + windowHeight;
    var documentHeight = document.documentElement.scrollHeight;

    if (scrollPosition >= documentHeight - 100) {
      aboutUsSection.style.display = 'block';
    }
  });
});