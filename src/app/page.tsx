import { Rundgang } from "@/components/Rundgang";
import { profil } from "@/data/profil";
import { projekte } from "@/data/projekte";

export default function Startseite() {
  return <Rundgang profil={profil} projekte={projekte} />;
}
