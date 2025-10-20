import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Search, SunMedium, Moon, Newspaper, Flame, Trophy, Globe2, MapPin, ChevronRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

// =====================
//  PERIÓDICO DIGITAL – PLANTILLA REACT
//  Estilo: moderno, modular, responsive.
//  Tecnologías: Tailwind + shadcn/ui + framer-motion + lucide-react
//  Créditos visibles: "Hecho por Samuel Monge y Emmanuel Molina"
// =====================

// ⚙️ Datos de muestra: reemplaza/edita libremente
const CATEGORIES = [
  { key: "todas", label: "Todas", icon: Globe2 },
  { key: "nacionales", label: "Nacionales", icon: Newspaper },
  { key: "deportes", label: "Deportes", icon: Trophy },
  { key: "sucesos", label: "Sucesos", icon: Flame },
  { key: "cultura", label: "Cultura", icon: MapPin },
];

const MOCK_NEWS = [
  {
    id: 1,
    title: "Municipalidad anuncia plan vial para mejorar barrios",
    excerpt:
      "Se priorizarán intervenciones por seguridad y conectividad. El plan incluye mantenimiento rutinario, bacheo y mejoras en intersecciones críticas.",
    image:
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=1400&auto=format&fit=crop",
    category: "nacionales",
    tags: ["infraestructura", "seguridad vial"],
    date: "2025-10-15",
    author: "Redacción",
  },
  {
    id: 2,
    title: "Clásico de fútbol termina con remontada histórica",
    excerpt:
      "Un gol en el minuto 92 definió un partido vibrante. La afición celebró en todo el país.",
    image:
      "https://images.unsplash.com/photo-1517927033932-b3d18e61fb3a?q=80&w=1400&auto=format&fit=crop",
    category: "deportes",
    tags: ["fútbol", "liga"],
    date: "2025-10-18",
    author: "Agencias",
  },
  {
    id: 3,
    title: "Festival cultural trae música y gastronomía local",
    excerpt:
      "La feria reunirá artistas, emprendedores y cocineros de todo el cantón este fin de semana.",
    image:
      "https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?q=80&w=1400&auto=format&fit=crop",
    category: "cultura",
    tags: ["festival", "gastronomía"],
    date: "2025-10-20",
    author: "Cultura",
  },
  {
    id: 4,
    title: "Operativos de emergencia atienden incidente en carretera",
    excerpt:
      "Autoridades coordinan desvíos mientras se normaliza el tránsito. Se recomienda precaución.",
    image:
      "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1400&auto=format&fit=crop",
    category: "sucesos",
    tags: ["tránsito", "emergencias"],
    date: "2025-10-19",
    author: "Redacción Sucesos",
  },
  {
    id: 5,
    title: "Tecnología y educación: nuevas aulas digitales",
    excerpt:
      "Escuelas incorporan plataformas interactivas para reforzar matemáticas y ciencias.",
    image:
      "https://images.unsplash.com/photo-1513258496099-48168024aec0?q=80&w=1400&auto=format&fit=crop",
    category: "nacionales",
    tags: ["educación", "tecnología"],
    date: "2025-10-12",
    author: "Educación",
  },
];

function classNames(...args) {
  return args.filter(Boolean).join(" ");
}

function formatDate(iso) {
  try {
    const d = new Date(iso);
    return d.toLocaleDateString("es-CR", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  } catch {
    return iso;
  }
}

function Header({ dark, setDark }) {
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-white/70 backdrop-blur supports-[backdrop-filter]:bg-white/60 dark:bg-neutral-950/60 dark:border-neutral-800">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-3">
            <Newspaper className="h-7 w-7" />
            <span className="text-xl font-bold tracking-tight">El Diario Moderno</span>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              className="hidden md:inline-flex rounded-2xl"
              onClick={() => window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" })}
            >
              Enviar Nota
            </Button>
            <Button variant="ghost" size="icon" className="rounded-2xl" aria-label="Alternar tema" onClick={() => setDark(!dark)}>
              {dark ? <SunMedium className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}

function CategoryPills({ active, onChange }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {CATEGORIES.map(({ key, label, icon: Icon }) => (
        <Button
          key={key}
          variant={active === key ? "default" : "outline"}
          className="rounded-2xl"
          onClick={() => onChange(key)}
        >
          <Icon className="mr-2 h-4 w-4" /> {label}
        </Button>
      ))}
    </div>
  );
}

function Hero({ lead }) {
  if (!lead) return null;
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-6">
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <div className="relative overflow-hidden rounded-3xl shadow-sm ring-1 ring-neutral-200 dark:ring-neutral-800">
              <img src={lead.image} alt={lead.title} className="h-80 w-full object-cover sm:h-[28rem]" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
              <div className="absolute bottom-0 p-6 sm:p-8 text-white">
                <Badge className="mb-3 bg-white/20 backdrop-blur hover:bg-white/30">{lead.category}</Badge>
                <h1 className="text-2xl sm:text-4xl font-extrabold max-w-2xl leading-tight drop-shadow">
                  {lead.title}
                </h1>
                <p className="mt-2 max-w-2xl text-sm sm:text-base opacity-95">{lead.excerpt}</p>
                <p className="mt-3 text-xs opacity-90">
                  {formatDate(lead.date)} · Por {lead.author}
                </p>
              </div>
            </div>
          </div>
          <div className="lg:col-span-2 grid grid-cols-1 gap-4">
            {[...Array(2)].map((_, i) => (
              <Card key={i} className="rounded-3xl">
                <CardContent className="p-4">
                  <div className="flex gap-4">
                    <img
                      src={(i === 0 ? MOCK_NEWS[1] : MOCK_NEWS[2]).image}
                      alt="nota secundaria"
                      className="h-24 w-28 shrink-0 rounded-2xl object-cover"
                    />
                    <div className="min-w-0">
                      <Badge variant="secondary" className="mb-2 capitalize">
                        {(i === 0 ? MOCK_NEWS[1] : MOCK_NEWS[2]).category}
                      </Badge>
                      <h3 className="line-clamp-2 font-semibold leading-snug">
                        {(i === 0 ? MOCK_NEWS[1] : MOCK_NEWS[2]).title}
                      </h3>
                      <p className="mt-1 line-clamp-2 text-sm text-neutral-600 dark:text-neutral-400">
                        {(i === 0 ? MOCK_NEWS[1] : MOCK_NEWS[2]).excerpt}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}

function NewsGrid({ items }) {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((n) => (
          <motion.div key={n.id} initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <Card className="overflow-hidden rounded-3xl">
              <img src={n.image} alt={n.title} className="h-44 w-full object-cover" />
              <CardContent className="p-4">
                <div className="mb-2 flex items-center gap-2">
                  <Badge variant="secondary" className="capitalize">{n.category}</Badge>
                  {n.tags?.slice(0, 2).map((t) => (
                    <Badge key={t} variant="outline" className="hidden sm:inline-flex">
                      #{t}
                    </Badge>
                  ))}
                </div>
                <h3 className="line-clamp-2 text-lg font-semibold leading-tight">{n.title}</h3>
                <p className="mt-2 line-clamp-2 text-sm text-neutral-600 dark:text-neutral-400">{n.excerpt}</p>
                <div className="mt-3 flex items-center justify-between text-xs text-neutral-500 dark:text-neutral-400">
                  <span>Por {n.author}</span>
                  <span>{formatDate(n.date)}</span>
                </div>
                <Button className="mt-4 w-full rounded-2xl" variant="secondary">
                  Leer más <ChevronRight className="ml-2 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t bg-neutral-50 dark:bg-neutral-950 dark:border-neutral-800">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h4 className="font-semibold">Acerca de</h4>
            <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">
              Periódico digital independiente con enfoque local y nacional. Información clara, verificada y al alcance de todos.
            </p>
          </div>
          <div>
            <h4 className="font-semibold">Secciones</h4>
            <ul className="mt-2 space-y-1 text-sm text-neutral-600 dark:text-neutral-400">
              <li>Editorial</li>
              <li>Opinión</li>
              <li>Economía</li>
              <li>Tecnología</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold">Contacto</h4>
            <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">redaccion@eldiariomoderno.com</p>
            <p className="text-sm text-neutral-600 dark:text-neutral-400">Publicidad: ventas@eldiariomoderno.com</p>
          </div>
          <div>
            <h4 className="font-semibold">Créditos</h4>
            <p className="mt-2 text-sm text-neutral-700 dark:text-neutral-300">Hecho por <span className="font-semibold">Samuel Monge</span> y <span className="font-semibold">Emmanuel Molina</span>.</p>
            <p className="mt-2 text-xs text-neutral-500 dark:text-neutral-400">© {new Date().getFullYear()} El Diario Moderno</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function PeriodicoDigital() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("todas");
  const [dark, setDark] = useState(false);

  const filtered = useMemo(() => {
    return MOCK_NEWS.filter((n) => {
      const inCat = category === "todas" ? true : n.category === category;
      const inQuery = query
        ? [n.title, n.excerpt, n.tags?.join(" ") ?? ""].join(" ").toLowerCase().includes(query.toLowerCase())
        : true;
      return inCat && inQuery;
    });
  }, [query, category]);

  const lead = filtered[0] ?? MOCK_NEWS[0];
  const rest = filtered.slice(1);

  return (
    <div className={classNames(dark ? "dark" : "", "min-h-screen bg-white text-neutral-900 dark:bg-neutral-950 dark:text-neutral-50")}>      
      <Header dark={dark} setDark={setDark} />

      {/* Barra de búsqueda y categorías */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="relative w-full md:w-2/3">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 opacity-60" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar noticias..."
              className="pl-10 rounded-2xl"
            />
          </div>
          <CategoryPills active={category} onChange={setCategory} />
        </div>
      </section>

      {/* Hero + titulares secundarios */}
      <Hero lead={lead} />

      {/* Grid de noticias */}
      <NewsGrid items={rest.length ? rest : MOCK_NEWS.slice(1)} />

      {/* Sección de envío de notas */}
      <section className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 pb-10">
        <Card className="rounded-3xl">
          <CardContent className="p-6">
            <h3 className="text-xl font-semibold">¿Tienes una noticia? Envíala a la redacción</h3>
            <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">
              Comparte tu historia con nosotros. Incluye título, un breve resumen y datos de contacto.
            </p>
            <form
              className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2"
              onSubmit={(e) => {
                e.preventDefault();
                alert("✅ ¡Gracias! Tu noticia fue enviada (demo). Reemplaza esto con tu backend o un formulario real.");
              }}
            >
              <Input name="nombre" placeholder="Tu nombre" className="rounded-2xl" />
              <Input name="email" placeholder="Tu correo" className="rounded-2xl" />
              <Input name="titulo" placeholder="Título de la noticia" className="sm:col-span-2 rounded-2xl" />
              <Input name="link" placeholder="Enlace a fotos o video (opcional)" className="sm:col-span-2 rounded-2xl" />
              <Button type="submit" className="sm:col-span-2 rounded-2xl">Enviar</Button>
            </form>
          </CardContent>
        </Card>
      </section>

      <Footer />
    </div>
  );
}
