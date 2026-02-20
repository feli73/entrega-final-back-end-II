import { enviar } from "../../services/mailing.js";


class MailController{
    constructor() {}

 sendMail =  async (req, res) => {
  try {
    const { to, subject, text } = req.body;
    await enviar({ to, subject, text });
    res.status(200).send("Correo enviado correctamente ✅");
  } catch (error) {
    console.error(error);
    res.status(500).send("Error al enviar el correo ❌");
  }
}

}


const mailController = new MailController();

export default mailController;