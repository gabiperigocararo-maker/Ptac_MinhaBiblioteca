
import { useState } from "react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";

export default function ReservationForm({ aoReservar }) {
  const [email, setEmail] = useState("");
  const [erro, setErro] = useState("");
  const [mensagem, setMensagem] = useState("");

  function enviarReserva(event) {
    event.preventDefault();

    const emailDigitado = email.trim();
    const posicaoArroba = emailDigitado.indexOf("@");
    const posicaoPonto = emailDigitado.lastIndexOf(".");

    if (
      emailDigitado === "" ||
      posicaoArroba === -1 ||
      posicaoPonto <= posicaoArroba + 1 ||
      posicaoPonto === emailDigitado.length - 1
    ) {
      setErro("Digite seu e-mail para continuar.");
      setMensagem("");
      return;
    }

    setErro("");
    setMensagem(`Reserva solicitada para ${emailDigitado}.`);

    aoReservar(emailDigitado);
    setEmail("");
  }

  return (
    <section className="mb-6 rounded-lg border bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-800">
      <h2 className="mb-3 text-xl font-bold">
        Reservar um livro
      </h2>

      <form onSubmit={enviarReserva} className="space-y-3">
        <Input
          type="email"
          placeholder="Digite seu e-mail"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            setErro("");
            setMensagem("");
          }}
        />

        {erro && (
          <p className="text-sm text-red-600" role="alert">
            {erro}
          </p>
        )}

        {mensagem && (
          <p className="text-sm text-green-600" role="status">
            {mensagem}
          </p>
        )}

        <Button type="submit">
          Confirmar reserva
        </Button>
      </form>
    </section>
  );
}
