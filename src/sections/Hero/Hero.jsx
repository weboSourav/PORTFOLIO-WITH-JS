import React from "react";
import styles from "./HeroStyles.module.css";
import heroimg from "../../assets/hero-img.png";
import sun from "../../assets/sun.svg";
import moon from "../../assets/moon.svg";
import twitterLight from "../../assets/twitter-light.svg";
import twitterDark from "../../assets/twitter-dark.svg";
import githubLight from "../../assets/github-light.svg";
import githubDark from "../../assets/github-dark.svg";
import linkedinLight from "../../assets/linkedin-light.svg";
import linkedinDark from "../../assets/linkedin-dark.svg";
import CV from "../../assets/cv.pdf";
import { useTheme } from "../../common/Themecontext";

const Hero = () => {
  const {theme,toggleTheme} = useTheme();
const themeIcon = theme === 'light' ? sun : moon;
const twitterIcon = theme === 'light'? twitterLight : twitterDark;
const githubIcon = theme === 'light'? githubLight : githubDark;
const linkedinIcon = theme === 'light'? linkedinLight : linkedinDark;
  return (
    <section id="hero" className={styles.container}>
      <div className={styles.colorModeContainer}>
        <img
          className={styles.hero}
          src={heroimg}
          alt="Profile picture of david morgon"
        />

        <img
          className={styles.colorMode}
          src={themeIcon}
          alt="sun icon for nightmode"
          onClick={toggleTheme}
        />
      </div>

      <div className={styles.info}>
        <h1>
          Sourav <br />
          Sharma{" "}
        </h1>
        <h2>Frontend Developer</h2>
        <span className="flex">
          <a href="http://twitter.com" target="_blank">
            <img src={twitterIcon} alt="" srcset="" />
          </a>

          <a href="http://github.com" target="_blank">
            <img src={githubIcon} alt="" srcset="" />
          </a>

          <a href="http://linkedin.com" target="_blank">
            <img src={linkedinIcon} alt="" srcset="" />
          </a>
        </span>
        <p className={styles.description}>
          with a passion for <br /> developing modern React <br /> web apps for
          commercial <br /> businesses.
        </p>
        <a href={CV} download>
          <button className="hover">Resume</button>
        </a>
      </div>
    </section>
 
);
};

export default Hero;
