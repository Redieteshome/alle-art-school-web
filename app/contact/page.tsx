import ContactHero from "../../components/contact/contactHero"
import ContactForm from "../../components/contact/contactForm"
import OfficeInfo from "../../components/contact/officeInfo"

export default function contactPage() {
  return (
    <main className="bg-white">
      <ContactHero />

      <section className="mx-auto max-w-6xl px-6 py-14 md:px-12">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
          <OfficeInfo />
          <ContactForm />
        </div>
      </section>
    </main>
  )
}
