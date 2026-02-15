export default function AboutMe() {
  return (
    <section id="AboutMe" className="about--section" data-aos="fade-up">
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
        <div className="about--card">
          <div className="hero--section--content">
            <h2
              className="skills-section--heading"
              data-aos="zoom-in"
              data-aos-delay="300"
            >
              ABOUT ME
            </h2>

            <div
              className="hero--section-description"
              data-aos="fade-up"
              data-aos-delay="400"
            >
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
           <li>I build responsive, production-ready web applications using React, TypeScript, JavaScript, and PHP, with a focus on clean user interfaces and dependable backend architecture.</li>
          </p>

            <p
            className="hero--section-description"
            data-aos="fade-up"
            data-aos-delay="400"
          >
           <li>I enjoy writing maintainable code, improving performance, and solving complex problems with practical solutions that users genuinely enjoy.</li>
          </p>

           <p
            className="hero--section-description"
            data-aos="fade-up"
            data-aos-delay="400"
          >  
           <li>My path into development began in IT support and evolved through a BSc in IT and an intensive coding bootcamp, where I developed a strong foundation in modern software engineering. Since then, I’ve been continuously refining my skills through real-world projects that connect thoughtful frontend design with reliable backend systems.</li>
          </p>
            <p
            className="hero--section-description"
            data-aos="fade-up"
            data-aos-delay="400"
          >
          <li>I'm always open to collaboration and new challenges.</li>
          </p>

            
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
