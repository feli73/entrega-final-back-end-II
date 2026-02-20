import { enviar } from "../../services/mailing.js";

export function withLogging(enviarFn){

    return async function (options) {

      console.log(`[LOG] Enviando correo a: ${options.to}, asunto: ${options.subject} `);
      const result = await enviarFn(options);
      console.log(`[LOG] Resultado del envío: ${result.response}`)
      return result
    }


}

