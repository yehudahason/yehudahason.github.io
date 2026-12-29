import { social } from "../App";
import { Github, Linkedin, Mail } from "lucide-react";
import WhatsApp from "./WhatsApp";
import { translations, type Language } from "../translations";

const SocialHero = ({ language }: { language: Language }) => {
  const copy = translations[language];
  return (
    <div className="hero-social">
      <span>{copy.findMe}</span>
      <ul className="hero-social-links">
        <li>
          <a
            href={social.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Github size={21.78} aria-hidden="true" />
            <span className="sr-only" lang="en">
              GitHub
            </span>
            <span className="sr-only"> {copy.opensNewTab}</span>
          </a>
        </li>
        <li>
          <a
            href={social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Linkedin size={21.78} aria-hidden="true" />
            <span className="sr-only" lang="en">
              LinkedIn
            </span>
            <span className="sr-only"> {copy.opensNewTab}</span>
          </a>
        </li>
        <li>
          <a href={`mailto:${social.email}`} aria-label={copy.email}>
            <Mail size={21.78} aria-hidden="true" />
          </a>
        </li>
        <li>
          <WhatsApp padding={0} fixed={false} language={language} />
        </li>
      </ul>
    </div>
  );
};

export default SocialHero;
