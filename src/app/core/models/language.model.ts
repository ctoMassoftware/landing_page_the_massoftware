export type Language = 'es' | 'en';

export interface HeaderTexts {
  inicio: string;
  proceso: string;
  servicios: string;
  cotizacion: string;
  iniciar: string;
  btnLang: string;
}

export interface HeroTexts {
  badge: string;
  linea1: string;
  linea2: string;
  resalte: string;
  linea3: string;
  subtitulo: string;
  boton: string;
}

export interface PortfolioTexts {
  badge: string;
  titulo: string;
}

export interface ProcessTexts {
  badge: string;
  titulo1: string;
  tituloResalte: string;
  subtitulo: string;
  paso1Titulo: string;
  paso1Desc: string;
  paso2Titulo: string;
  paso2Desc: string;
  paso3Titulo: string;
  paso3Desc: string;
  paso4Titulo: string;
  paso4Desc: string;
}

export interface ServiceItemTexts {
  titulo: string;
  desc: string;
  feat1: string;
  feat2: string;
}

export interface ServicesTexts {
  titulo1: string;
  subtitulo: string;
  srv1Titulo: string;
  srv1Desc: string;
  srv1Feat1: string;
  srv1Feat2: string;
  srv2Titulo: string;
  srv2Desc: string;
  srv2Feat1: string;
  srv2Feat2: string;
  srv3Titulo: string;
  srv3Desc: string;
  srv3Feat1: string;
  srv3Feat2: string;
}

export interface ContactTexts {
  badge: string;
  titulo1: string;
  tituloResalte: string;
  sub1: string;
  sub2: string;
  metodo: string;
  lblNombre: string;
  plcNombre: string;
  errNombre: string;
  lblEmail: string;
  plcEmail: string;
  errEmail: string;
  lblServicio: string;
  optDefault: string;
  opt1: string;
  opt2: string;
  opt3: string;
  lblMensaje: string;
  plcMensaje: string;
  errMensaje: string;
  btnCotizar: string;
  btnEnviarEmail: string;
  alerta: string;
}

export interface FooterTexts {
  eslogan: string;
  titContacto: string;
  titEnlaces: string;
  enlace1: string;
  enlace2: string;
  enlace3: string;
  enlace4: string;
  copyright: string;
}

export interface AppTexts {
  header: HeaderTexts;
  hero: HeroTexts;
  portfolio: PortfolioTexts;
  process: ProcessTexts;
  services: ServicesTexts;
  contact: ContactTexts;
  footer: FooterTexts;
}
