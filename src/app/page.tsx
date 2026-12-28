import { Rundgang } from "@/components/Rundgang";
import { profil } from "@/data/profil";
import { projekte } from "@/data/projekte";
import { anschrift } from "@/lib/impressum";

export default function Startseite() {
  return <Rundgang profil={profil} projekte={projekte} mitImpressum={!!anschrift()} />;
}
