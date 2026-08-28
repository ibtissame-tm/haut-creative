import { useTranslation } from "react-i18next";
import { Phone, Mail, MapPin, Clock, ArrowRight } from "lucide-react";

const WHATSAPP     = "+212603294070";
const PHONE         = "+212603294070";
const PHONE_DISPLAY = "+212603294070";
const EMAIL         = "mailto:hautepuub@gmail.com";
const ADDRESS       = "Tanger, Maroc";

// 🔗 Remplace ces liens par les vrais profils
const FACEBOOK_URL  = "https://www.facebook.com/101158672387631/";
const INSTAGRAM_URL = "https://www.instagram.com/hautepub";
const THREADS_URL   = "https://www.threads.net/@hautepub";

function WaIcon({ className = "w-4 h-4" }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
    </svg>
  );
}

function FacebookIcon({ className = "w-4 h-4" }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M22 12.06C22 6.507 17.523 2 12 2S2 6.507 2 12.06c0 5.02 3.657 9.184 8.438 9.94v-7.03H7.898v-2.91h2.54V9.845c0-2.507 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562v1.878h2.773l-.443 2.91h-2.33V22c4.78-.756 8.437-4.92 8.437-9.94Z"/>
    </svg>
  );
}

function InstagramIcon({ className = "w-4 h-4" }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12 2c-2.716 0-3.056.012-4.123.06-1.064.049-1.791.218-2.427.465a4.902 4.902 0 00-1.771 1.153A4.902 4.902 0 002.525 5.45c-.247.636-.416 1.363-.465 2.427C2.012 8.944 2 9.284 2 12s.012 3.056.06 4.123c.049 1.064.218 1.791.465 2.427a4.902 4.902 0 001.153 1.771 4.902 4.902 0 001.771 1.153c.636.247 1.363.416 2.427.465C8.944 21.988 9.284 22 12 22s3.056-.012 4.123-.06c1.064-.049 1.791-.218 2.427-.465a4.902 4.902 0 001.771-1.153 4.902 4.902 0 001.153-1.771c.247-.636.416-1.363.465-2.427.048-1.067.06-1.407.06-4.123s-.012-3.056-.06-4.123c-.049-1.064-.218-1.791-.465-2.427a4.902 4.902 0 00-1.153-1.771A4.902 4.902 0 0018.55 2.525c-.636-.247-1.363-.416-2.427-.465C15.056 2.012 14.716 2 12 2Zm0 1.802c2.67 0 2.987.01 4.041.059.976.044 1.505.207 1.858.344.467.182.8.399 1.15.748.35.35.566.683.748 1.15.137.353.3.882.344 1.858.048 1.054.059 1.371.059 4.041s-.01 2.987-.059 4.041c-.044.976-.207 1.505-.344 1.858a3.09 3.09 0 01-.748 1.15c-.35.35-.683.566-1.15.748-.353.137-.882.3-1.858.344-1.054.048-1.371.059-4.041.059s-2.987-.01-4.041-.059c-.976-.044-1.505-.207-1.858-.344a3.09 3.09 0 01-1.15-.748 3.09 3.09 0 01-.748-1.15c-.137-.353-.3-.882-.344-1.858-.048-1.054-.059-1.371-.059-4.041s.01-2.987.059-4.041c.044-.976.207-1.505.344-1.858.182-.467.399-.8.748-1.15.35-.35.683-.566 1.15-.748.353-.137.882-.3 1.858-.344 1.054-.048 1.371-.059 4.041-.059Zm0 3.063a5.135 5.135 0 100 10.27 5.135 5.135 0 000-10.27Zm0 8.468a3.333 3.333 0 110-6.666 3.333 3.333 0 010 6.666Zm5.338-8.671a1.2 1.2 0 11-2.4 0 1.2 1.2 0 012.4 0Z"/>
    </svg>
  );
}

function ThreadsIcon({ className = "w-4 h-4" }) {
  return (
    <svg viewBox="0 0 192 192" fill="currentColor" className={className}>
      <path d="M141.537 88.988a67.6 67.6 0 00-2.518-1.143c-1.482-27.307-16.403-42.94-41.457-43.1-.109 0-.216 0-.325 0-15.014 0-27.499 6.414-35.192 18.09l14.286 9.798c5.741-8.71 14.75-10.567 20.929-10.567.073 0 .147 0 .22.001 7.657.05 13.437 2.274 17.183 6.615 2.719 3.148 4.537 7.5 5.436 12.987-6.79-1.152-14.13-1.507-21.978-1.058-22.118 1.269-36.343 14.02-35.379 31.73.489 8.982 4.966 16.723 12.606 21.8 6.455 4.291 14.774 6.391 23.425 5.916 11.427-.627 20.393-4.98 26.653-12.943 4.759-6.052 7.766-13.897 9.076-23.891 5.44 3.286 9.472 7.61 11.71 12.837 3.799 8.883 4.03 23.487-7.833 35.339-10.386 10.377-22.877 14.868-41.75 15.004-20.925-.152-36.755-6.87-47.05-19.98-9.65-12.288-14.633-30.04-14.804-52.775.171-22.735 5.154-40.487 14.804-52.775 10.295-13.11 26.125-19.828 47.05-19.98 21.081.153 37.192 6.906 47.887 20.07 5.245 6.45 9.196 14.55 11.803 24.045l17.284-4.61c-3.157-11.622-8.116-21.62-14.86-29.906C169.756 12.34 149.235 3.194 122.98 3H122.9c-26.202.194-46.508 9.377-60.352 27.29C50.191 46.2 43.94 68.4 43.72 96.007v.038c.22 27.607 6.47 49.807 18.577 65.716C75.74 179.674 96.046 188.856 122.9 189h.08c22.912-.16 39.06-6.169 52.395-19.478 17.415-17.36 16.9-39.106 11.156-52.463-4.108-9.61-11.938-17.428-22.994-22.87Zm-42.874 41.02c-9.55.539-19.482-3.799-19.964-13.084-.358-6.878 4.951-14.554 20.541-15.447 1.799-.103 3.566-.153 5.303-.153 5.72 0 11.076.552 15.943 1.61-1.815 22.678-12.476 26.6-21.823 27.074Z"/>
    </svg>
  );
}

// ─── Carte de contact ───────────────────────────────────────────────────────
function ContactCard({ icon: Icon, label, value, href, accent }) {
  const accents = {
    green: "bg-green-50 text-green-600 group-hover:bg-green-600 group-hover:text-white",
    red:   "bg-red-50 text-red-600 group-hover:bg-red-600 group-hover:text-white",
  };

  return (
    <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer"
      className="group flex items-center gap-4 bg-white rounded-2xl border border-gray-100 p-5 shadow-sm hover:shadow-md hover:border-red-200 transition-all duration-300">
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-colors duration-300 ${accents[accent]}`}>
        <Icon className="w-5 h-5" />
      </div>
      <div className="min-w-0">
        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-0.5">{label}</p>
        <p className="text-sm font-bold text-gray-900 truncate">{value}</p>
      </div>
    </a>
  );
}

// ─── Icône réseau social (ronde, discrète) ─────────────────────────────────
function SocialIcon({ icon: Icon, href, label }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
      className="group w-11 h-11 rounded-full bg-white border border-gray-100 shadow-sm flex items-center justify-center text-gray-500 hover:text-white hover:bg-red-600 hover:border-red-600 hover:shadow-md transition-all duration-300">
      <Icon className="w-4.5 h-4.5" />
    </a>
  );
}

// ─── Page Contact ───────────────────────────────────────────────────────────
export default function ContactPage() {
  const { t } = useTranslation();

  const waUrl = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(
    t("pages.contact.waMessage") || "Bonjour,\nJ'aimerais avoir plus d'informations.\nMerci de me contacter."
  )}`;

  return (
    <div className="bg-gray-50/50 min-h-[70vh]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-32 pb-16 sm:pb-20">

        {/* En-tête */}
        <div className="text-center mb-8 sm:mb-10">
          <div className="flex items-center justify-center gap-2.5 mb-3">
            <span className="w-8 h-0.5 bg-red-500"></span>
            <span className="text-red-600 text-xs font-bold uppercase tracking-[0.3em]">
              {t("pages.contact.badge")}
            </span>
            <span className="w-8 h-0.5 bg-red-500"></span>
          </div>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-gray-900 mb-3">
            {t("pages.contact.title")}
          </h1>
          <p className="text-gray-500 text-sm sm:text-base max-w-md mx-auto leading-relaxed">
            {t("pages.contact.description")}
          </p>
        </div>

        {/* Cartes de contact */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-8 sm:mb-10">
          <ContactCard icon={WaIcon} accent="green"
            label="WhatsApp" value={t("pages.contact.whatsappValue")}
            href={waUrl} />
          <ContactCard icon={Phone} accent="red"
            label={t("pages.contact.phoneLabel")} value={PHONE_DISPLAY}
            href={`tel:${PHONE}`} />
          <ContactCard icon={Mail} accent="red"
            label="Email" value={EMAIL}
            href={`mailto:${EMAIL}`} />
          <ContactCard icon={MapPin} accent="red"
            label={t("pages.contact.addressLabel")} value={ADDRESS}
            href={`https://maps.app.goo.gl/ZJuq32fCQsST2Jt98?g_st=aw`} />
        </div>

        {/* Réseaux sociaux */}
        <div className="flex items-center justify-center gap-3 mb-10 sm:mb-12">
          <SocialIcon icon={FacebookIcon} href={FACEBOOK_URL} label="Facebook" />
          <SocialIcon icon={InstagramIcon} href={INSTAGRAM_URL} label="Instagram" />
          <SocialIcon icon={ThreadsIcon} href={THREADS_URL} label="Threads" />
        </div>

        {/* Horaires */}
        <div className="flex items-center justify-center gap-2.5 text-sm text-gray-500 mb-10 sm:mb-12">
          <Clock className="w-4 h-4 text-red-500 shrink-0" />
          {t("pages.contact.hours")}
        </div>

        {/* CTA principal */}
        <div className="text-center">
          <a href={waUrl} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-bold px-6 py-3.5 rounded-xl transition-all duration-300 hover:shadow-lg hover:scale-105 text-sm">
            <WaIcon /> {t("pages.contact.ctaButton")} <ArrowRight size={15} />
          </a>
        </div>
      </div>
    </div>
  );
}