export interface ContactPayload {
  nombre: string;
  email: string;
  servicio: string;
  mensaje: string;
}

export interface ContactResponse {
  success: boolean;
  message: string;
}
