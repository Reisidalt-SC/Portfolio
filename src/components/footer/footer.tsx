// Bloco de Contato integrado à seção Sobre com formulário shadcn

import { useState, type FormEvent } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { I18N, type Lang } from "@/data/i18n"

interface FooterProps {
  lang: Lang
  onCopyEmail: () => void
  onNotify: (msg: string) => void
}

export default function Footer({
  lang,
  onCopyEmail,
  onNotify,
}: FooterProps) {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [message, setMessage] = useState("")
  const t = I18N[lang]

  // Envia a mensagem do formulário e limpa os campos
  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    setName("")
    setEmail("")
    setMessage("")
    onNotify(
      lang === "pt"
        ? "Mensagem enviada! Obrigado pelo contato."
        : "Message sent! Thanks for reaching out."
    )
  }

  return (
    <div id="contato" className="max-w-5xl mx-auto px-6 sm:px-8 pt-12 sm:pt-14 pb-16 sm:pb-20">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-5 space-y-5">
          <span className="font-code text-xs text-[var(--brand-accent)] uppercase tracking-[0.18em]">
            {t.contact_eyebrow}
          </span>
          <h2 className="font-display font-extrabold text-4xl sm:text-5xl text-foreground">
            {t.contact_title}
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed">{t.contact_desc}</p>
          <div className="flex flex-wrap items-center gap-4 pt-2 font-code text-xs">
            <button
              type="button"
              onClick={onCopyEmail}
              className="text-foreground underline decoration-[var(--brand-accent)] decoration-2 underline-offset-4 hover:text-[var(--brand-accent)] transition cursor-pointer"
            >
              reisidaltsantanacouto@gmail.com
            </button>
            <a
              href="https://github.com/Reisidalt-SC"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-[var(--brand-accent)] transition"
            >
              GitHub ↗
            </a>
            <a
              href="https://www.linkedin.com/in/reisidalt-santana-couto/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-[var(--brand-accent)] transition"
            >
              LinkedIn ↗
            </a>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="lg:col-span-7 space-y-5">
          <Input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={lang === "pt" ? "NOME" : "NAME"}
          />
          <Input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="E-MAIL"
          />
          <Textarea
            rows={3}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={lang === "pt" ? "MENSAGEM" : "MESSAGE"}
          />
          <div className="flex justify-end pt-3">
            <Button
              type="submit"
              variant="default"
              size="lg"
              className="h-11 px-8 rounded-md font-code text-xs font-bold uppercase tracking-[0.12em] cursor-pointer"
            >
              {t.contact_send}
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
