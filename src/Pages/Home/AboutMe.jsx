export default function AboutMe() {
  return (
    <section
      id="AboutMe"
      className="about--section"
      data-aos="fade-up"
    >
      <div
        className="about--section--img"
        data-aos="fade-right"
        data-aos-delay="100"
      >
        <img src="./img/sunny.jpg" alt="About Me" />
      </div>

      <div
        className="hero--section--content--box about--section--box"
        data-aos="fade-left"
        data-aos-delay="200"
      >
        <div className="hero--section--content">
          <h2
            className="skills-section--heading"
            data-aos="zoom-in"
            data-aos-delay="300"
          >
            ABOUT ME
          </h2>

           <p
            className="hero--section-description"
            data-aos="fade-up"
            data-aos-delay="400"
          >
           <li>I'm Nadir Ahmed, a software developer based in London, UK, originally from Germany.</li>
          </p>

            <p
            className="hero--section-description"
            data-aos="fade-up"
            data-aos-delay="400"
          >
           <li>I build responsive, production-ready web applications using React, TypeScript, JavaScript, and PHP, focusing on clean user interfaces and dependable backend architecture.</li>
          </p>

            <p
            className="hero--section-description"
            data-aos="fade-up"
            data-aos-delay="400"
          >
           <li>I enjoy writing maintainable code, improving performance, and creating software that people actually enjoy using.</li>
          </p>

           <p
            className="hero--section-description"
            data-aos="fade-up"
            data-aos-delay="400"
          >  
           <li>My path into development started in IT support and evolved through a BSc in IT and an intensive coding bootcamp, where I discovered a passion for turning complex problems into practical solutions.</li>
          </p>

            <p
            className="hero--section-description"
            data-aos="fade-up"
            data-aos-delay="400"
          >  
           <li>Since then, I've been continuously sharpening my skills and building real-world projects that bridge frontend nice and neat with backend reliability.</li>
          </p>

            <p
            className="hero--section-description"
            data-aos="fade-up"
            data-aos-delay="400"
          >
          <li>I'm always open to collaboration and new challenges - let's build something amazing together.😊</li>
          </p>


        </div>
      </div>
    </section>
  );
}
