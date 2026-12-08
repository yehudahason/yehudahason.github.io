import { social } from "../App";
import { Github, Linkedin, Mail } from "lucide-react";
import WhatsApp from "./WhatsApp";

const SocialHero = () => {
  return (
    <div className="hero-social">
      <span>FIND ME ON</span>
      <ul className="hero-social-links">
        <li>
          <a
            href={social.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <Github size={21.78} />
          </a>
        </li>
        <li>
          <a
            href={social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
            <Linkedin size={21.78} />
          </a>
        </li>
        <li>
          <a href={`mailto:${social.email}`} aria-label="Email">
            <Mail size={21.78} />
          </a>
        </li>
        <li>
          <WhatsApp padding={0} fixed={false} />
        </li>
      </ul>
    </div>
  );
};

export default SocialHero;
