import styles from "./ProjectsStyles.module.css";

import React from "react";
import viberr from '../../assets/viberr.png';

function Projects() {
  return (
    <section id="projects" className={styles.container}>
      <h1 className="sectionTitle">Projects</h1>
      <div className={styles.projectsContainer}>
        <a href="https://github.com/weboSourav/Scroll-effect"></a>
<img className ="hover" src={viberr} alt="viberr logo" />
<h3>Scroll effect </h3>
<p>A Macbook opening via Scroll</p>
      </div>
    </section>
  );
}

export default Projects;
