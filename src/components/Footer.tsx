import { me } from "@/data/work";

export default function Footer() {
  return (
    <footer className="wrap footer">
      <a href={`mailto:${me.email}`} className="mail">{me.email}</a>
      <p className="links">
        <a href={me.github}>GitHub</a>
        <a href={me.linkedin}>LinkedIn</a>
      </p>
    </footer>
  );
}
