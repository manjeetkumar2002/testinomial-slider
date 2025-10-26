const testimonials = [
  {
    name: "Alice Johnson",
    job: "Web Developer",
    testimonial:
      "Working with this platform has been a game changer for me. The tools are easy to use, and the performance is excellent. It has improved my productivity and made managing projects effortless. I’ve recommended it to several colleagues already.",
    image: "https://images.unsplash.com/photo-1595152772835-219674b2a8a6?auto=format&fit=crop&w=400&q=80"
  },
  {
    name: "Mark Thompson",
    job: "UI/UX Designer",
    testimonial:
      "As a designer, I value clean interfaces and smooth user experiences, and this service delivers both. The design system is thoughtfully built, making my work easier and faster. I’ve used it on multiple projects, and it never disappoints.",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80"
  },
  {
    name: "Sophie Lee",
    job: "Project Manager",
    testimonial:
      "This platform has completely changed how our team collaborates. The task tracking, updates, and integrations are seamless. It keeps everyone on the same page, saving us hours every week. I can’t imagine managing projects without it now.",
    image: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=400&q=80"
  },
  {
    name: "David Kim",
    job: "Software Engineer",
    testimonial:
      "I’ve used many tools over the years, but this one stands out for its reliability and support. The documentation is clear, and new updates keep making things better. It’s become an essential part of my daily development workflow.",
    image: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&w=400&q=80"
  }
];


const testimonialContainer = document.getElementById("testinomial-container")
const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("prev");
let i = 0;
let j = testimonials.length


const generateTestinomail = ()=>{
    testimonialContainer.innerHTML = `
        <p class="testimonial">${testimonials[i].testimonial}<p>
        <img src=${testimonials[i].image}/>
        <h3 class="name">${testimonials[i].name}</h3>
        <p class="job">${testimonials[i].job}<p>
    `
}

nextBtn.addEventListener("click",()=>{
    i = (j+i+1)%j
    generateTestinomail()
})

prevBtn.addEventListener("click",()=>{
    i = (j+i-1)%j
    generateTestinomail()
})

window.onload = generateTestinomail()