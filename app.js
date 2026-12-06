const SUPABASE_URL = "https://aabjefafgirupbejlhqh.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_ktpAumJlSy57Oh2Urby2hw_KKUEXmEV";
const IMGBB_API_KEY = "9a567c4c79a1bde16360a136e53fa484";
const CLAVE_ADMIN = "CordobaRuta100#2026";

if (!window.supabase || typeof window.supabase.createClient !== "function") {
  console.error("No cargó la librería de Supabase.");
}
const db = window.supabase ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY) : null;
window.supabaseClient = db;

const nombresSectores = {
  "1": "Sector 1 • Noroeste Serrano",
  "2": "Sector 2 • Valle de Traslasierra",
  "3": "Sector 3 • Altas Cumbres y Calamuchita",
  "4": "Sector 4 • Sur Serrano"
};

const pueblosIniciales = [
  { nombre: "Cruz del Eje", sector: "1" }, { nombre: "Villa de Soto", sector: "1" }, { nombre: "La Higuera", sector: "1" },
  { nombre: "San Carlos Minas", sector: "1" }, { nombre: "Salsacate", sector: "1" }, { nombre: "Taninga", sector: "1" },
  { nombre: "Tala Cañada", sector: "1" }, { nombre: "Las Palmas", sector: "1" }, { nombre: "Ambul", sector: "1" },
  { nombre: "Villa de Pocho", sector: "1" }, { nombre: "Panaholma", sector: "1" },
  { nombre: "Mina Clavero", sector: "2" }, { nombre: "Villa Cura Brochero", sector: "2" }, { nombre: "Villa de las Rosas", sector: "2" },
  { nombre: "San Javier y Yacanto", sector: "2" }, { nombre: "La Población", sector: "2" }, { nombre: "Luyaba", sector: "2" },
  { nombre: "San Lorenzo", sector: "2" }, { nombre: "Las Tapias", sector: "2" }, { nombre: "Las Cañitas", sector: "2" },
  { nombre: "Los Hornillos", sector: "2" }, { nombre: "San Vicente", sector: "2" }, { nombre: "Villa Sarmiento", sector: "2" },
  { nombre: "San Pedro", sector: "2" }, { nombre: "Villa Dolores", sector: "2" }, { nombre: "La Paz", sector: "2" },
  { nombre: "Nono", sector: "2" }, { nombre: "Arroyo de los Patos", sector: "2" }, { nombre: "Las Calles", sector: "2" },
  { nombre: "Las Rabonas", sector: "2" }, { nombre: "La Cumbrecita", sector: "2" }, { nombre: "San José", sector: "2" },
  { nombre: "Copina", sector: "3" }, { nombre: "San Clemente", sector: "3" }, { nombre: "Potrero de Garay", sector: "3" },
  { nombre: "Los Reartes", sector: "3" }, { nombre: "Villa Ciudad Parque", sector: "3" }, { nombre: "Villa General Belgrano", sector: "3" },
  { nombre: "Parque Calmayo", sector: "3" }, { nombre: "Santa Rosa de Calamuchita", sector: "3" }, { nombre: "Villa Yacanto", sector: "3" },
  { nombre: "San Ignacio", sector: "3" }, { nombre: "Amboy", sector: "3" }, { nombre: "Villa Amancay", sector: "3" },
  { nombre: "Villa Rumipal", sector: "3" }, { nombre: "Villa del Dique", sector: "3" }, { nombre: "Almafuerte", sector: "3" },
  { nombre: "Embalse", sector: "3" }, { nombre: "Villa Quillinzo", sector: "3" }, { nombre: "La Cruz", sector: "3" },
  { nombre: "Las Caleras", sector: "3" }, { nombre: "Villa Salto del Toledo", sector: "3" }, { nombre: "Villa Cañada del Sauce", sector: "3" },
  { nombre: "Río de los Sauces", sector: "3" }, { nombre: "El Cano", sector: "3" },
  { nombre: "Alpa Corral", sector: "4" }, { nombre: "San Bartolomé", sector: "4" }, { nombre: "Villa El Chacay", sector: "4" },
  { nombre: "Las Albahacas", sector: "4" }, { nombre: "Achiras", sector: "4" }, { nombre: "Río Cuarto", sector: "4" }
];

const rubrosIniciales = ["Gastronomía", "Alojamientos", "Hospedaje", "Artesanías", "Productos Regionales", "Actividades Culturales", "Servicio al Pasajero", "Comercio General"];

const lugaresBase = [
  { id: "base-1", tipo: "imperdible", sector: "3", pueblo: "Villa Salto del Toledo", nombre: "Balneario Natural Salto del Toledo", rubro: "Naturaleza y Paisaje", fotos: ["https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=900&q=80"], opinion: "Ollas de agua cristalina entre piedras grandes, sombra de sauces y el sonido puro del río serrano.", beneficio: "🌲 Imperdible natural • Ideal para pasar el día." },
  { id: "base-2", tipo: "comercio", sector: "3", pueblo: "Villa Salto del Toledo", nombre: "Parrilla y Comedor El Paso", rubro: "Gastronomía", fotos: ["https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=900&q=80"], opinion: "Cabrito a las brasas con ensalada de la huerta y atención familiar.", beneficio: "🎁 Postre casero sin cargo mencionando Pasaporte Ruta 100." },
  { id: "base-3", tipo: "imperdible", sector: "1", pueblo: "Taninga", nombre: "Túneles de Taninga y Quebrada", rubro: "Naturaleza y Paisaje", fotos: ["https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=80"], opinion: "Miradores imponentes sobre los llanos riojanos y cóndores planeando cerca.", beneficio: "🌲 Parada fotográfica obligatoria del Sector 1." },
  { id: "base-4", tipo: "comercio", sector: "2", pueblo: "Villa Cura Brochero", nombre: "Bodegón El Viejo Molino", rubro: "Gastronomía", fotos: ["https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80"], opinion: "Empanadas cortadas a cuchillo y pastas caseras en Traslasierra.", beneficio: "🎁 Copa de bienvenida mencionando Pasaporte Ruta 100." },
  { id: "base-5", tipo: "comercio", sector: "4", pueblo: "Alpa Corral", nombre: "Parador Serrana del Sur", rubro: "Servicio al Pasajero", fotos: ["https://images.unsplash.com/photo-1527018601619-a508a2be00cd?auto=format&fit=crop&w=900&q=80"], opinion: "Asistencia al viajero, café al paso y punto oficial de sellado.", beneficio: "🎁 Café de cortesía mencionando Pasaporte Ruta 100." }
];

const selladoBase = [
  { id: "sel-1", sector: "3", pueblo: "Villa Salto del Toledo", comercio: "Almacén y Parador El Salto", direccion: "Camino Principal s/n, frente al puente del balneario." },
  { id: "sel-2", sector: "3", pueblo: "Santa Rosa de Calamuchita", comercio: "Oficina de Turismo / Punto Adherido Centro", direccion: "Calle Córdoba 144, pleno centro." },
  { id: "sel-3", sector: "2", pueblo: "Villa Cura Brochero", comercio: "Regionales Plaza Brochero", direccion: "Av. Belgrano 210, frente a la plaza principal." },
  { id: "sel-4", sector: "1", pueblo: "Salsacate", comercio: "Parador Ruta 100 Pocho", direccion: "Ruta Provincial 15 esquina Av. San Martín." },
  { id: "sel-5", sector: "4", pueblo: "Alpa Corral", comercio: "Parador Serrana del Sur", direccion: "Ingreso principal por puente colgante." }
];

const ventaBase = [
  { id: "vta-1", pueblo: "Santa Rosa de Calamuchita", lugar: "Librería y Regionales El Valle", direccion: "Calle Libertad 320 • Lun a Sáb 9 a 20 hs", estado: "disponible" },
  { id: "vta-2", pueblo: "Mina Clavero", lugar: "Punto Turístico Traslasierra", direccion: "Av. San Martín 1150 • Todos los días", estado: "disponible" },
  { id: "vta-3", pueblo: "Río Cuarto", lugar: "Kiosco y Regionales Portal Sur", direccion: "Sobremonte 540 • Lun a Sáb", estado: "agotado" }
];

const infoLibretaPorSector = {
  "todos": { sello: "— PASAPORTE RUTA 100 —", titulo: "Un camino,<br>muchos destinos", subtitulo: "", parrafos: ["La Ruta 100 te invita a descubrir una Córdoba diferente, a través de sus paisajes serranos, sus pueblos, su historia y su gente.", "A lo largo del recorrido encontrarás caminos de montaña, ríos, rincones naturales, sabores regionales y localidades que conservan su propia identidad.", "Este pasaporte te acompañará en el viaje. En cada localidad podrás reunir sellos que dejarán constancia de los lugares que visitaste."], cita: "Porque lo importante no es solamente llegar, sino todo lo que descubrís en el camino.", pie: "— CÓRDOBA • ARGENTINA —", tituloDer: "Ruta 100", subtituloDer: "Recorrido completo • 536 km" },
  "1": { sello: "— PASAPORTE RUTA 100 • TRAMO 1 —", titulo: "Noroeste<br>Serrano", subtitulo: "Donde los caminos cuentan historias", parrafos: ["El Noroeste Serrano te invita a descubrir una Córdoba de paisajes imponentes, caminos tranquilos y pueblos que conservan la esencia de sus tradiciones.", "Desde Cruz del Eje hasta Panaholma, atravesando sierras, ríos y antiguos caminos."], cita: "Porque hay lugares que no necesitan apuro para dejar recuerdos inolvidables.", pie: "— CRUZ DEL EJE • PANAHOLMA —", tituloDer: "Ruta 100 – Tramo 1", subtituloDer: "Noroeste Serrano • 11 Localidades" },
  "2": { sello: "— PASAPORTE RUTA 100 • TRAMO 2 —", titulo: "Valle de<br>Traslasierra", subtitulo: "Naturaleza, historia y pueblos con identidad", parrafos: ["El Valle de Traslasierra une paisajes de gran belleza, ríos cristalinos, olivares, viñedos y rincones históricos que conservan el espíritu traslaserrano."], cita: "Porque hay valles que no solo se recorren, también se sienten.", pie: "— PANAHOLMA • LA PAZ —", tituloDer: "Ruta 100 – Tramo 2", subtituloDer: "Valle de Traslasierra • 17 Localidades" },
  "3": { sello: "— PASAPORTE RUTA 100 • TRAMO 3 —", titulo: "Altas Cumbres<br>y Calamuchita", subtitulo: "El recorrido del sector", parrafos: ["Del camino de las Altas Cumbres a los lagos y pueblos de Calamuchita, sierras, bosques y embalses que invitan a recorrer paisajes de gran belleza."], cita: "Entre cumbres, bosques y embalses, cada pueblo guarda una experiencia única.", pie: "— COPINA • VILLA CAÑADA DEL SAUCE —", tituloDer: "Altas Cumbres y Calamuchita", subtituloDer: "El recorrido del sector • 21 Localidades" },
  "4": { sello: "— PASAPORTE RUTA 100 • TRAMO 4 —", titulo: "Sur Serrano", subtitulo: "El recorrido del sector", parrafos: ["Sierras del sur, ríos y balnearios serranos rumbo al portal de Río Cuarto, con desvío a Achiras."], cita: "El abrazo serrano del sur cordobés entre ríos cristalinos e historia.", pie: "— LAS CALERAS • ACHIRAS • RÍO CUARTO —", tituloDer: "Sur Serrano", subtituloDer: "El recorrido del sector • 12 Localidades" }
};

let lugaresNube = [];
let resenasNube = [];
let selladoNube = [];
let ventaNube = [];
let configGeneral = {
  pueblosExtra: [],
  rubrosExtra: [],
  ejemplosOcultos: [],
  adhesion: {
    titulo: "Sumá tu comercio a Pasaporte Ruta 100",
    texto: "Formá parte del circuito turístico de los 536 km de Córdoba. Los viajeros encuentran tu establecimiento en el mapa interactivo y en la guía oficial ofreciendo un beneficio exclusivo al mencionar «Pasaporte Ruta 100».",
    p1: "¿Qué beneficio ofrecerías a quienes mencionen Pasaporte Ruta 100?",
    p2: "Dirección, Código Postal y horarios de atención"
  },
  ventaOnline: null
};

let puebloActual = "Villa Salto del Toledo";
let sectorActual = "todos";
let tipoActual = "todos";
let rubroActual = "todos";
window.adminLogueado = false;
let fotosEdicionActuales = [];
let archivosNuevosAcumulados = [];
let itemFicheroActual = null;
let indiceFotoFichero = 0;

function esAdminActivo() {
  return window.adminLogueado === true;
}

function normalizarTexto(txt) {
  return String(txt || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/^v\.\s+/g, "villa ")
    .replace(/\bgral\.\s+/g, "general ")
    .trim();
}

function escaparHTML(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function obtenerPueblosCompletos() {
  const mapa = new Map();
  pueblosIniciales.forEach((p) => mapa.set(normalizarTexto(p.nombre), p));
  (configGeneral.pueblosExtra || []).forEach((p) => mapa.set(normalizarTexto(p.nombre), p));
  lugaresNube.forEach((l) => {
    if (l.pueblo) {
      const k = normalizarTexto(l.pueblo);
      if (!mapa.has(k)) mapa.set(k, { nombre: l.pueblo, sector: l.sector || "3" });
    }
  });
  return Array.from(mapa.values());
}

function obtenerRubrosCompletos() {
  return Array.from(new Set([...rubrosIniciales, ...(configGeneral.rubrosExtra || [])]));
}

function mapearFilaPublicacion(row) {
  let fotos = [];
  if (Array.isArray(row.fotos) && row.fotos.length > 0) {
    fotos = row.fotos.filter(Boolean);
  } else if (typeof row.fotos === "string" && row.fotos.startsWith("[")) {
    try { fotos = JSON.parse(row.fotos).filter(Boolean); } catch (_) {}
  }
  if (fotos.length === 0 && row.imagen_url) fotos = [row.imagen_url];
  if (fotos.length === 0) fotos = ["https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80"];

  return {
    docId: String(row.id),
    rawId: row.id,
    tipo: row.tipo || "comercio",
    rubro: row.rubro || "Comercio General",
    sector: String(row.sector || "3"),
    pueblo: row.localidad || row.pueblo || "Sin localidad",
    nombre: row.titulo || row.nombre || "Sin título",
    opinion: row.descripcion || row.opinion || "",
    beneficio: row.beneficio || "",
    fotos: fotos,
    fotoPrincipal: fotos[0],
    estado: row.estado || "publicado",
    creadoEn: row.created_at ? new Date(row.created_at).getTime() : Date.now()
  };
}

function obtenerLugaresPublicos() {
  const ocultos = configGeneral.ejemplosOcultos || [];
  const nubePublicos = lugaresNube
    .filter((x) => (x.estado || "publicado") === "publicado")
    .map((x) => ({ ...x, uid: "sb-" + x.docId }));

  const baseVisibles = lugaresBase
    .filter((x) => !ocultos.includes(x.id))
    .map((x) => ({ ...x, uid: x.id, fotoPrincipal: x.fotos[0] }));

  return [...nubePublicos, ...baseVisibles];
}

// === CARGA INICIAL Y RECARGA DESDE SUPABASE ===
async function cargarTodoDesdeSupabase() {
  if (!db) return;

  try {
    const [resPub, resRev, resSel, resVta, resCfg] = await Promise.all([
      db.from("publicaciones_ruta100").select("*").order("id", { ascending: false }),
      db.from("resenas_ruta100").select("*").order("id", { ascending: false }),
      db.from("sellado_ruta100").select("*").order("id", { ascending: false }),
      db.from("venta_pasaporte_ruta100").select("*").order("id", { ascending: false }),
      db.from("config_ruta100").select("*").eq("id", "general").maybeSingle()
    ]);

    if (!resPub.error && Array.isArray(resPub.data)) {
      lugaresNube = resPub.data.map(mapearFilaPublicacion);
    } else if (resPub.error) {
      console.warn("Tabla publicaciones_ruta100:", resPub.error.message);
    }

    if (!resRev.error && Array.isArray(resRev.data)) {
      resenasNube = resRev.data.map((r) => ({ ...r, docId: String(r.id) }));
    }

    if (!resSel.error && Array.isArray(resSel.data)) {
      selladoNube = resSel.data.map((s) => ({ ...s, docId: String(s.id) }));
    }

    if (!resVta.error && Array.isArray(resVta.data)) {
      ventaNube = resVta.data.map((v) => ({ ...v, docId: String(v.id) }));
    }

    if (!resCfg.error && resCfg.data && resCfg.data.datos) {
      configGeneral = {
        ...configGeneral,
        ...resCfg.data.datos,
        adhesion: { ...configGeneral.adhesion, ...(resCfg.data.datos.adhesion || {}) }
      };
    }
  } catch (err) {
    console.error("Error cargando datos de Supabase:", err);
  }

  aplicarConfigVisual();
  actualizarSelectoresPueblosYRubros();
  mostrarPueblo(puebloActual);
  mostrarGrillaGeneral();
  actualizarListaGestionAdmin();
  renderizarPuntosSellado();
  renderizarPuntosVenta();
  renderizarResenas();
}

async function guardarConfigGeneral(parcial) {
  configGeneral = { ...configGeneral, ...parcial };
  if (!db) throw new Error("Supabase no inicializado");
  const { error } = await db
    .from("config_ruta100")
    .upsert({ id: "general", datos: configGeneral, updated_at: new Date().toISOString() });
  if (error) throw error;
  aplicarConfigVisual();
  actualizarSelectoresPueblosYRubros();
  mostrarPueblo(puebloActual);
  mostrarGrillaGeneral();
  actualizarListaGestionAdmin();
  renderizarPuntosSellado();
  renderizarPuntosVenta();
}

function aplicarConfigVisual() {
  const adh = configGeneral.adhesion;
  if (adh) {
    const setT = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    const setV = (id, v) => { const el = document.getElementById(id); if (el) el.value = v; };
    setT("adhesion-titulo-publico", adh.titulo);
    setT("adhesion-texto-publico", adh.texto);
    setT("sol-label-p1", adh.p1);
    setT("sol-label-p2", adh.p2);
    setV("cfg-adh-titulo", adh.titulo);
    setV("cfg-adh-texto", adh.texto);
    setV("cfg-adh-p1", adh.p1);
    setV("cfg-adh-p2", adh.p2);
  }

  const vo = configGeneral.ventaOnline;
  if (vo) {
    const elTit = document.getElementById("compra-online-titulo");
    const elDesc = document.getElementById("compra-online-desc");
    const btnML = document.getElementById("btn-comprar-mercadolibre");
    const btnWA = document.getElementById("btn-comprar-whatsapp");
    if (elTit && vo.titulo) elTit.textContent = vo.titulo;
    if (elDesc && vo.desc) elDesc.textContent = vo.desc;
    if (btnML) {
      if (vo.linkML) { btnML.href = vo.linkML; btnML.style.display = "inline-flex"; }
      else { btnML.style.display = "none"; }
    }
    if (btnWA) {
      if (vo.whatsapp) {
        btnWA.href = "https://wa.me/" + vo.whatsapp + "?text=" + encodeURIComponent("¡Hola! Quiero comprar el Pasaporte Físico de Ruta 100");
        btnWA.style.display = "inline-flex";
      } else {
        btnWA.style.display = "none";
      }
    }
    const setV = (id, v) => { const el = document.getElementById(id); if (el) el.value = v || ""; };
    setV("cfg-vo-titulo", vo.titulo);
    setV("cfg-vo-desc", vo.desc);
    setV("cfg-vo-ml", vo.linkML);
    setV("cfg-vo-wa", vo.whatsapp);
  }
}

function actualizarSelectoresPueblosYRubros() {
  const pueblos = obtenerPueblosCompletos();
  const rubros = obtenerRubrosCompletos();

  const opcionesPueblos = pueblos.map((p) => `<option value="${escaparHTML(p.nombre)}"></option>`).join("");
  const dlPub = document.getElementById("datalist-pueblos-publico");
  if (dlPub) dlPub.innerHTML = opcionesPueblos;
  const dlAdm = document.getElementById("lista-localidades-v");
  if (dlAdm) dlAdm.innerHTML = opcionesPueblos;

  const selRubroAdmin = document.getElementById("f-rubro");
  if (selRubroAdmin) {
    const valPrev = selRubroAdmin.value;
    selRubroAdmin.innerHTML =
      rubros.map((r) => `<option value="${escaparHTML(r)}">${escaparHTML(r)}</option>`).join("") +
      `<option value="__personalizado__">➕ Otro rubro (escribir personalizado)...</option>`;
    if (valPrev && valPrev !== "__personalizado__") selRubroAdmin.value = valPrev;
  }

  const barraSub = document.getElementById("barra-subrubros");
  if (barraSub) {
    barraSub.innerHTML =
      `<button type="button" class="btn-subrubro ${rubroActual === "todos" ? "activo" : ""}" data-rubro="todos">Todos los rubros</button>` +
      rubros.map((r) => `<button type="button" class="btn-subrubro ${rubroActual === r ? "activo" : ""}" data-rubro="${escaparHTML(r)}">${escaparHTML(r)}</button>`).join("");
    barraSub.querySelectorAll(".btn-subrubro").forEach((btn) => {
      btn.addEventListener("click", () => {
        rubroActual = btn.dataset.rubro;
        actualizarSelectoresPueblosYRubros();
        mostrarGrillaGeneral();
      });
    });
  }

  const listaRubrosAdmin = document.getElementById("lista-rubros-admin");
  if (listaRubrosAdmin) {
    listaRubrosAdmin.innerHTML = rubros.map((r) => `<span class="pill-contador">${escaparHTML(r)}</span>`).join("");
  }
}

// === SUBIDA DE IMÁGENES (SUPABASE STORAGE + RESPALDO IMGBB) ===
function optimizarImagenBlob(archivo) {
  return new Promise((resolve) => {
    const lector = new FileReader();
    lector.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        const maxDim = 1280;
        let w = img.width;
        let h = img.height;
        if (w > maxDim || h > maxDim) {
          if (w > h) { h = Math.round((h * maxDim) / w); w = maxDim; }
          else { w = Math.round((w * maxDim) / h); h = maxDim; }
        }
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        canvas.getContext("2d").drawImage(img, 0, 0, w, h);
        const dataUrl = canvas.toDataURL("image/jpeg", 0.82);
        canvas.toBlob((blob) => resolve({ blob, base64: dataUrl.split(",")[1] }), "image/jpeg", 0.82);
      };
      img.onerror = () => resolve({ blob: archivo, base64: null });
      img.src = ev.target.result;
    };
    lector.onerror = () => resolve({ blob: archivo, base64: null });
    lector.readAsDataURL(archivo);
  });
}

async function subirVariasFotos(archivos) {
  const urls = [];
  for (let i = 0; i < archivos.length; i++) {
    const archivo = archivos[i];
    const { blob, base64 } = await optimizarImagenBlob(archivo);
    let urlSubida = null;

    if (db) {
      try {
        const fileName = `ruta100_${Date.now()}_${Math.random().toString(36).slice(2, 8)}.jpg`;
        const { error: upErr } = await db.storage
          .from("fotos-ruta100")
          .upload(fileName, blob || archivo, { contentType: "image/jpeg", upsert: false });
        if (!upErr) {
          const { data: pubData } = db.storage.from("fotos-ruta100").getPublicUrl(fileName);
          if (pubData && pubData.publicUrl) urlSubida = pubData.publicUrl;
        } else {
          console.warn("Supabase Storage falló, intentando ImgBB:", upErr.message);
        }
      } catch (e) {
        console.warn("Error Storage, usando ImgBB:", e);
      }
    }

    if (!urlSubida) {
      const formData = new FormData();
      formData.append("image", base64 || archivo);
      const resp = await fetch(`https://api.imgbb.com/1/upload?key=${IMGBB_API_KEY}`, { method: "POST", body: formData });
      const data = await resp.json();
      if (!resp.ok || !data.success || !data.data?.url) {
        throw new Error(`No se pudo subir la foto ${i + 1}. Revisá permisos del bucket fotos-ruta100 en Supabase o tu conexión.`);
      }
      urlSubida = data.data.url;
    }

    urls.push(urlSubida);
  }
  return urls;
}

// === PUNTOS DE SELLADO ===
function renderizarPuntosSellado() {
  const ocultos = configGeneral.ejemplosOcultos || [];
  const baseVis = selladoBase.filter((x) => !ocultos.includes(x.id));
  const todos = [...selladoNube, ...baseVis];

  const cajaPueblo = document.getElementById("bloque-sellado-localidad");
  if (cajaPueblo) {
    const delPueblo = todos.filter((s) => normalizarTexto(s.pueblo) === normalizarTexto(puebloActual));
    if (delPueblo.length > 0) {
      cajaPueblo.innerHTML = delPueblo.map((s) => `
        <div>
          <span class="badge-sellado-oficial">🛂 PUNTO OFICIAL DE SELLADO EN ${escaparHTML(s.pueblo).toUpperCase()}</span>
          <h4 style="font-size:1.05rem; margin:0.2rem 0;">${escaparHTML(s.comercio)}</h4>
          <p style="font-size:0.88rem; color:#1e293b;">📍 <strong>Dirección / Ubicación:</strong> ${escaparHTML(s.direccion)}</p>
        </div>
      `).join("");
    } else {
      cajaPueblo.innerHTML = `
        <div>
          <span class="badge-sellado-oficial">🛂 PUNTO OFICIAL DE SELLADO</span>
          <p style="font-size:0.88rem; color:#334155;">Consultá en nuestros comercios adheridos de <strong>${escaparHTML(puebloActual)}</strong> o en <a href="#seccion-sellado" style="font-weight:700; color:#0c2340;">el listado general de puntos de sellado</a>.</p>
        </div>
      `;
    }
  }

  const contGen = document.getElementById("lista-puntos-sellado-general");
  if (contGen) {
    contGen.innerHTML = todos.length
      ? todos.map((s) => `
        <div class="card-info-punto">
          <span class="badge-sellado-oficial">🛂 PUNTO OFICIAL DE SELLADO • ${nombresSectores[s.sector] || "Ruta 100"}</span>
          <h4 style="font-family:'Lora',serif; font-size:1.15rem; margin:0.2rem 0;">${escaparHTML(s.pueblo)} — ${escaparHTML(s.comercio)}</h4>
          <p style="font-size:0.9rem; color:#334155;">📍 <strong>Cómo ubicarlo:</strong> ${escaparHTML(s.direccion)}</p>
        </div>
      `).join("")
      : "<p style='color:#64748b;'>Aún no hay puntos oficiales de sellado cargados.</p>";
  }

  const contAdmin = document.getElementById("lista-admin-sellado");
  if (contAdmin) {
    const htmlNube = selladoNube.map((s) => `
      <div style="display:flex; justify-content:space-between; align-items:center; gap:0.4rem; background:#fff; padding:0.5rem 0.8rem; border-radius:8px; border:1px solid #d8c7a3; flex-wrap:wrap;">
        <span><strong>${escaparHTML(s.pueblo)}</strong>: ${escaparHTML(s.comercio)} (${escaparHTML(s.direccion)})</span>
        <div style="display:flex; gap:0.35rem;">
          <button type="button" data-id="${s.docId}" class="btn-edit-sellado" style="background:#0c2340; color:#fff; border:none; padding:0.3rem 0.6rem; border-radius:6px; cursor:pointer; font-size:0.78rem;">✏️ Editar</button>
          <button type="button" data-id="${s.docId}" class="btn-del-sellado" style="background:#dc2626; color:#fff; border:none; padding:0.3rem 0.6rem; border-radius:6px; cursor:pointer;">🗑️</button>
        </div>
      </div>
    `).join("");

    const htmlBase = baseVis.map((s) => `
      <div style="display:flex; justify-content:space-between; align-items:center; gap:0.4rem; background:#f8fafc; padding:0.45rem 0.8rem; border-radius:8px; border:1px dashed #cbd5e1;">
        <span>📌 <em>[Ejemplo]</em> <strong>${escaparHTML(s.pueblo)}</strong>: ${escaparHTML(s.comercio)}</span>
        <button type="button" data-baseid="${s.id}" class="btn-ocultar-sellado-base" style="background:#64748b; color:#fff; border:none; padding:0.25rem 0.55rem; border-radius:6px; cursor:pointer; font-size:0.76rem;">🗑️ Quitar ejemplo</button>
      </div>
    `).join("");

    contAdmin.innerHTML = htmlNube + htmlBase;
    contAdmin.querySelectorAll(".btn-edit-sellado").forEach((b) => b.addEventListener("click", () => {
      const item = selladoNube.find((x) => x.docId === b.dataset.id);
      if (!item) return;
      document.getElementById("ps-docid-edit").value = item.docId;
      document.getElementById("ps-sector").value = String(item.sector || "3");
      document.getElementById("ps-pueblo").value = item.pueblo;
      document.getElementById("ps-comercio").value = item.comercio;
      document.getElementById("ps-direccion").value = item.direccion;
      document.getElementById("btn-submit-sellado").textContent = "Guardar Cambios";
      document.getElementById("btn-cancel-sellado").classList.remove("oculto");
    }));
    contAdmin.querySelectorAll(".btn-del-sellado").forEach((b) => b.addEventListener("click", async () => {
      if (!confirm("¿Eliminar este punto de sellado?")) return;
      const { error } = await db.from("sellado_ruta100").delete().eq("id", b.dataset.id);
      if (error) return alert("Error: " + error.message);
      await cargarTodoDesdeSupabase();
    }));
    contAdmin.querySelectorAll(".btn-ocultar-sellado-base").forEach((b) => b.addEventListener("click", async () => {
      try {
        const nuevos = Array.from(new Set([...(configGeneral.ejemplosOcultos || []), b.dataset.baseid]));
        await guardarConfigGeneral({ ejemplosOcultos: nuevos });
      } catch (e) { alert("Error: " + e.message); }
    }));
  }
}

// === PUNTOS DE VENTA ===
async function eliminarPuntoVenta(id, esBase) {
  if (!esAdminActivo()) return;
  if (!confirm("¿Seguro que querés borrar este punto de venta del pasaporte físico?")) return;
  try {
    if (esBase) {
      const nuevos = Array.from(new Set([...(configGeneral.ejemplosOcultos || []), id]));
      await guardarConfigGeneral({ ejemplosOcultos: nuevos });
    } else {
      const { error } = await db.from("venta_pasaporte_ruta100").delete().eq("id", id);
      if (error) throw error;
      await cargarTodoDesdeSupabase();
    }
  } catch (e) {
    alert("Error al borrar: " + e.message);
  }
}

function renderizarPuntosVenta() {
  const ocultos = configGeneral.ejemplosOcultos || [];
  const baseVis = ventaBase.filter((x) => !ocultos.includes(x.id));
  const todos = [...ventaNube, ...baseVis];
  const cont = document.getElementById("lista-puntos-venta-pasaporte");

  if (cont) {
    cont.innerHTML = todos.length
      ? todos.map((v) => {
          const idReal = v.docId || v.id;
          const esBase = !v.docId;
          const btnBorrar = esAdminActivo()
            ? `<button type="button" data-id="${idReal}" data-base="${esBase}" class="btn-del-venta-card" style="background:#dc2626; color:#fff; border:none; padding:0.35rem 0.7rem; border-radius:7px; cursor:pointer; font-size:0.8rem; font-weight:700; margin-top:0.6rem;">🗑️ Borrar punto de venta</button>`
            : "";
          return `
            <div class="card-info-punto">
              <span class="estado-stock ${v.estado === "agotado" ? "stock-agotado" : "stock-disponible"}">
                ${v.estado === "agotado" ? "⚠️ Temporalmente agotados" : "✅ Ejemplares disponibles"}
              </span>
              <h4 style="font-family:'Lora',serif; font-size:1.15rem; margin:0.2rem 0;">${escaparHTML(v.pueblo)} — ${escaparHTML(v.lugar)}</h4>
              <p style="font-size:0.9rem; color:#334155;">📍 ${escaparHTML(v.direccion)}</p>
              ${btnBorrar}
            </div>
          `;
        }).join("")
      : "<p style='color:#64748b;'>Aún no hay puntos de venta cargados.</p>";

    cont.querySelectorAll(".btn-del-venta-card").forEach((b) => {
      b.addEventListener("click", () => eliminarPuntoVenta(b.dataset.id, b.dataset.base === "true"));
    });
  }

  const contAdmin = document.getElementById("lista-admin-venta");
  if (contAdmin) {
    const htmlNube = ventaNube.map((v) => `
      <div style="display:flex; justify-content:space-between; align-items:center; gap:0.4rem; background:#fff; padding:0.5rem 0.8rem; border-radius:8px; border:1px solid #d8c7a3; flex-wrap:wrap;">
        <span><strong>${escaparHTML(v.pueblo)}</strong> (${escaparHTML(v.lugar)}) — <em>${v.estado === "agotado" ? "Agotado" : "Disponible"}</em></span>
        <div style="display:flex; gap:0.35rem;">
          <button type="button" data-id="${v.docId}" class="btn-edit-venta" style="background:#0c2340; color:#fff; border:none; padding:0.3rem 0.55rem; border-radius:6px; cursor:pointer; font-size:0.78rem;">✏️ Editar</button>
          <button type="button" data-id="${v.docId}" data-est="${v.estado}" class="btn-toggle-venta" style="background:#c6923a; color:#0c2340; font-weight:700; border:none; padding:0.3rem 0.55rem; border-radius:6px; cursor:pointer; font-size:0.78rem;">Stock</button>
          <button type="button" data-id="${v.docId}" class="btn-del-venta" style="background:#dc2626; color:#fff; border:none; padding:0.3rem 0.55rem; border-radius:6px; cursor:pointer;">🗑️</button>
        </div>
      </div>
    `).join("");

    const htmlBase = baseVis.map((v) => `
      <div style="display:flex; justify-content:space-between; align-items:center; gap:0.4rem; background:#f8fafc; padding:0.45rem 0.8rem; border-radius:8px; border:1px dashed #cbd5e1;">
        <span>📌 <em>[Ejemplo]</em> <strong>${escaparHTML(v.pueblo)}</strong> — ${escaparHTML(v.lugar)}</span>
        <button type="button" data-baseid="${v.id}" class="btn-ocultar-venta-base" style="background:#dc2626; color:#fff; border:none; padding:0.25rem 0.55rem; border-radius:6px; cursor:pointer; font-size:0.76rem;">🗑️ Borrar</button>
      </div>
    `).join("");

    contAdmin.innerHTML = (htmlNube + htmlBase) || "<small style='color:#64748b;'>No hay puntos de venta cargados.</small>";
    contAdmin.querySelectorAll(".btn-edit-venta").forEach((b) => b.addEventListener("click", () => {
      const item = ventaNube.find((x) => x.docId === b.dataset.id);
      if (!item) return;
      document.getElementById("pv-docid-edit").value = item.docId;
      document.getElementById("pv-pueblo").value = item.pueblo;
      document.getElementById("pv-estado").value = item.estado || "disponible";
      document.getElementById("pv-lugar").value = item.lugar;
      document.getElementById("pv-direccion").value = item.direccion;
      document.getElementById("btn-submit-venta").textContent = "Guardar Cambios";
      document.getElementById("btn-cancel-venta").classList.remove("oculto");
    }));
    contAdmin.querySelectorAll(".btn-toggle-venta").forEach((b) => b.addEventListener("click", async () => {
      const nuevoEstado = b.dataset.est === "agotado" ? "disponible" : "agotado";
      const { error } = await db.from("venta_pasaporte_ruta100").update({ estado: nuevoEstado }).eq("id", b.dataset.id);
      if (error) return alert("Error: " + error.message);
      await cargarTodoDesdeSupabase();
    }));
    contAdmin.querySelectorAll(".btn-del-venta").forEach((b) => b.addEventListener("click", () => eliminarPuntoVenta(b.dataset.id, false)));
    contAdmin.querySelectorAll(".btn-ocultar-venta-base").forEach((b) => b.addEventListener("click", () => eliminarPuntoVenta(b.dataset.baseid, true)));
  }
}

// === FICHERO AMPLIADO ===
function abrirFicheroCompleto(uid) {
  const item = obtenerLugaresPublicos().find((x) => x.uid === uid);
  if (!item) return;
  itemFicheroActual = item;
  indiceFotoFichero = 0;

  document.getElementById("fichero-badge").textContent = nombresSectores[item.sector] || "Ruta 100";
  document.getElementById("fichero-subtitulo").textContent = `${item.pueblo} • ${item.rubro}`;
  document.getElementById("fichero-titulo").textContent = item.nombre;
  document.getElementById("fichero-descripcion").textContent = item.opinion;
  document.getElementById("fichero-beneficio").textContent = item.beneficio;

  const btnEditar = document.getElementById("fichero-btn-editar-rapido");
  if (esAdminActivo() && item.docId) {
    btnEditar.classList.remove("oculto");
    btnEditar.onclick = () => {
      document.getElementById("modal-fichero").classList.add("oculto");
      cargarPublicacionEnEditor(item.docId);
    };
  } else {
    btnEditar.classList.add("oculto");
    btnEditar.onclick = null;
  }

  actualizarGaleriaFichero();
  document.getElementById("modal-fichero").classList.remove("oculto");
}

function actualizarGaleriaFichero() {
  if (!itemFicheroActual) return;
  const fotos = itemFicheroActual.fotos;
  document.getElementById("fichero-img-principal").src = fotos[indiceFotoFichero];
  document.getElementById("btn-foto-prev").style.display = fotos.length > 1 ? "block" : "none";
  document.getElementById("btn-foto-next").style.display = fotos.length > 1 ? "block" : "none";

  const contMini = document.getElementById("fichero-miniaturas");
  if (fotos.length <= 1) {
    contMini.style.display = "none";
  } else {
    contMini.style.display = "flex";
    contMini.innerHTML = fotos.map((url, i) => `<img src="${url}" class="${i === indiceFotoFichero ? "activa" : ""}" data-idx="${i}" />`).join("");
    contMini.querySelectorAll("img").forEach((img) => img.addEventListener("click", () => {
      indiceFotoFichero = Number(img.dataset.idx);
      actualizarGaleriaFichero();
    }));
  }
}

document.getElementById("btn-foto-prev")?.addEventListener("click", () => {
  if (itemFicheroActual) {
    indiceFotoFichero = (indiceFotoFichero - 1 + itemFicheroActual.fotos.length) % itemFicheroActual.fotos.length;
    actualizarGaleriaFichero();
  }
});
document.getElementById("btn-foto-next")?.addEventListener("click", () => {
  if (itemFicheroActual) {
    indiceFotoFichero = (indiceFotoFichero + 1) % itemFicheroActual.fotos.length;
    actualizarGaleriaFichero();
  }
});
document.getElementById("btn-cerrar-fichero")?.addEventListener("click", () => document.getElementById("modal-fichero").classList.add("oculto"));
document.getElementById("modal-fichero")?.addEventListener("click", (e) => {
  if (e.target.id === "modal-fichero") document.getElementById("modal-fichero").classList.add("oculto");
});

// === TARJETAS Y VISTAS DE PUEBLO / GRILLA ===
function renderTarjetaPueblo(item) {
  const cantFotos = item.fotos.length > 1 ? ` • 📸 ${item.fotos.length} fotos` : "";
  return `
    <div class="item-recomendado tarjeta-fichero" data-uid="${item.uid}">
      <img src="${item.fotoPrincipal}" alt="${escaparHTML(item.nombre)}" />
      <div class="item-info" style="flex:1;">
        <span class="item-rubro">${escaparHTML(item.rubro)}${cantFotos}</span>
        <h5>${escaparHTML(item.nombre)}</h5>
        <p class="item-opinion">“${escaparHTML(item.opinion)}”</p>
        <div class="caja-beneficio">${escaparHTML(item.beneficio)}</div>
        <div class="pie-abrir-ficha"><span>📂 Tocá para abrir ficha completa</span><span>↗</span></div>
      </div>
    </div>
  `;
}

function mostrarPueblo(nombrePueblo, sectorForzado = null) {
  puebloActual = nombrePueblo;
  const todos = obtenerLugaresPublicos();
  const norm = normalizarTexto(nombrePueblo);
  const delPueblo = todos.filter((l) => normalizarTexto(l.pueblo) === norm);
  const puebloInfo = obtenerPueblosCompletos().find((p) => normalizarTexto(p.nombre) === norm);
  const sectorNum = sectorForzado || delPueblo[0]?.sector || puebloInfo?.sector || "3";

  const elTit = document.getElementById("pueblo-titulo");
  const elSec = document.getElementById("pueblo-sector-badge");
  const elCnt = document.getElementById("contador-lugares");
  if (elTit) elTit.textContent = puebloInfo ? puebloInfo.nombre : nombrePueblo;
  if (elSec) elSec.textContent = nombresSectores[sectorNum] || "Ruta 100";
  if (elCnt) elCnt.textContent = `${delPueblo.length} cargado(s)`;

  const imperdibles = delPueblo.filter((x) => x.tipo === "imperdible");
  const comercios = delPueblo.filter((x) => x.tipo !== "imperdible");

  const listaImp = document.getElementById("lista-imperdibles-pueblo");
  if (listaImp) {
    listaImp.innerHTML = imperdibles.length
      ? imperdibles.map(renderTarjetaPueblo).join("")
      : `<p style="color:#64748b; font-size:0.9rem;">Aún no hay lugares imperdibles cargados en <strong>${escaparHTML(nombrePueblo)}</strong>.</p>`;
  }

  const listaCom = document.getElementById("lista-comercios-pueblo");
  if (listaCom) {
    listaCom.innerHTML = comercios.length
      ? comercios.map(renderTarjetaPueblo).join("")
      : `<p style="color:#64748b; font-size:0.9rem;">Aún no hay comercios adheridos cargados en <strong>${escaparHTML(nombrePueblo)}</strong>.</p>`;
  }

  renderizarPuntosSellado();
}

function mostrarGrillaGeneral() {
  const inputBuscador = document.getElementById("buscador-lugares");
  const texto = normalizarTexto(inputBuscador ? inputBuscador.value : "");
  const filtrados = obtenerLugaresPublicos().filter((item) => {
    const coincideSector = sectorActual === "todos" || String(item.sector) === String(sectorActual);
    const coincideTipo = tipoActual === "todos" || item.tipo === tipoActual;
    const coincideRubro = tipoActual !== "comercio" || rubroActual === "todos" || normalizarTexto(item.rubro).includes(normalizarTexto(rubroActual));
    const coincideTexto = !texto ||
      normalizarTexto(item.pueblo).includes(texto) ||
      normalizarTexto(item.nombre).includes(texto) ||
      normalizarTexto(item.rubro).includes(texto) ||
      normalizarTexto(item.opinion).includes(texto);
    return coincideSector && coincideTipo && coincideRubro && coincideTexto;
  });

  const cont = document.getElementById("grilla-general");
  if (!cont) return;
  if (filtrados.length === 0) {
    cont.innerHTML = `<p style="grid-column:1/-1; text-align:center; color:#475569; padding:1.5rem;">No encontramos publicaciones con ese filtro. Probá otra localidad o categoría.</p>`;
    return;
  }

  cont.innerHTML = filtrados.map((item) => `
    <article class="card-airbnb tarjeta-fichero" data-uid="${item.uid}">
      <div class="card-img-wrap">
        <span class="badge-tipo-card ${item.tipo === "imperdible" ? "badge-imperdible" : "badge-comercio"}">
          ${item.tipo === "imperdible" ? "🌲 Lugar Imperdible" : "🏪 Comercio Adherido"}
        </span>
        ${item.fotos.length > 1 ? `<span class="badge-fotos-cant">📸 ${item.fotos.length} fotos</span>` : ""}
        <img src="${item.fotoPrincipal}" alt="${escaparHTML(item.nombre)}" />
        <span class="hint-fichero">📂 Abrir ficha</span>
      </div>
      <div class="card-body">
        <span class="item-rubro">${escaparHTML(item.pueblo)} • ${escaparHTML(item.rubro)}</span>
        <h4 style="color:#0c2340; margin:0.2rem 0 0.4rem; font-size:1.1rem;">${escaparHTML(item.nombre)}</h4>
        <p class="item-opinion">“${escaparHTML(item.opinion)}”</p>
        <div class="caja-beneficio" style="margin-top:auto;">${escaparHTML(item.beneficio)}</div>
      </div>
    </article>
  `).join("");
}

// === BUSCADOR ===
const inputBuscadorEl = document.getElementById("buscador-lugares");
function ejecutarBusquedaLocalidad() {
  if (!inputBuscadorEl) return;
  const texto = normalizarTexto(inputBuscadorEl.value);
  mostrarGrillaGeneral();
  if (!texto) return;
  const pueblos = obtenerPueblosCompletos();
  const match = pueblos.find((p) => normalizarTexto(p.nombre) === texto) ||
    pueblos.find((p) => normalizarTexto(p.nombre).includes(texto));
  if (match) {
    mostrarPueblo(match.nombre, match.sector);
    document.getElementById("detalle-pueblo-seleccionado")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
}

inputBuscadorEl?.addEventListener("input", mostrarGrillaGeneral);
inputBuscadorEl?.addEventListener("keydown", (e) => {
  if (e.key === "Enter") { e.preventDefault(); ejecutarBusquedaLocalidad(); }
});
document.getElementById("btn-buscar-pueblo-ejecutar")?.addEventListener("click", ejecutarBusquedaLocalidad);
document.getElementById("btn-limpiar-busqueda")?.addEventListener("click", () => {
  if (inputBuscadorEl) inputBuscadorEl.value = "";
  mostrarGrillaGeneral();
});

document.addEventListener("click", (e) => {
  const card = e.target.closest(".tarjeta-fichero");
  if (card && card.dataset.uid) abrirFicheroCompleto(card.dataset.uid);
});

// === FOTOS ADMIN ===
function renderFotosNuevasAcumuladas() {
  const wrap = document.getElementById("contenedor-fotos-nuevas");
  const grilla = document.getElementById("grilla-fotos-nuevas");
  if (!wrap || !grilla) return;
  if (archivosNuevosAcumulados.length === 0) {
    wrap.classList.add("oculto");
    grilla.innerHTML = "";
    return;
  }
  wrap.classList.remove("oculto");
  grilla.innerHTML = archivosNuevosAcumulados.map((file, idx) => `
    <div class="thumb-admin-wrap">
      <img src="${URL.createObjectURL(file)}" alt="Nueva ${idx + 1}" />
      <button type="button" class="btn-quitar-foto btn-quitar-nueva" data-idx="${idx}">✕</button>
    </div>
  `).join("");
  grilla.querySelectorAll(".btn-quitar-nueva").forEach((btn) => {
    btn.addEventListener("click", () => {
      archivosNuevosAcumulados.splice(Number(btn.dataset.idx), 1);
      renderFotosNuevasAcumuladas();
    });
  });
}

document.getElementById("f-foto-archivo")?.addEventListener("change", (e) => {
  const sel = Array.from(e.target.files || []);
  if (sel.length > 0) {
    archivosNuevosAcumulados.push(...sel);
    renderFotosNuevasAcumuladas();
    e.target.value = "";
  }
});

function renderFotosActualesAdmin() {
  const contWrap = document.getElementById("contenedor-fotos-actuales");
  const grilla = document.getElementById("grilla-fotos-actuales");
  if (!contWrap || !grilla) return;
  if (fotosEdicionActuales.length === 0) {
    contWrap.classList.add("oculto");
    grilla.innerHTML = "";
    return;
  }
  contWrap.classList.remove("oculto");
  grilla.innerHTML = fotosEdicionActuales.map((url, idx) => `
    <div class="thumb-admin-wrap">
      <img src="${url}" alt="Foto ${idx + 1}" />
      <button type="button" class="btn-quitar-foto" data-idx="${idx}">✕</button>
    </div>
  `).join("");
  grilla.querySelectorAll(".btn-quitar-foto").forEach((btn) => {
    btn.addEventListener("click", () => {
      fotosEdicionActuales.splice(Number(btn.dataset.idx), 1);
      renderFotosActualesAdmin();
    });
  });
}

function cargarPublicacionEnEditor(docId) {
  if (!esAdminActivo()) return;
  const item = lugaresNube.find((x) => x.docId === String(docId));
  if (!item) return;

  cambiarTabAdmin("lugares");
  document.getElementById("titulo-modal-admin").textContent = `Editando: ${item.nombre}`;
  document.getElementById("f-docid-editando").value = item.docId;
  document.getElementById("f-tipo").value = item.tipo || "comercio";
  document.getElementById("contenedor-subrubro").style.display = item.tipo === "imperdible" ? "none" : "block";

  const inpPers = document.getElementById("f-rubro-personalizado");
  if (inpPers) { inpPers.classList.add("oculto"); inpPers.value = ""; }
  const selR = document.getElementById("f-rubro");
  if (selR && item.rubro) {
    if (!Array.from(selR.options).some((o) => o.value === item.rubro)) {
      const opt = document.createElement("option");
      opt.value = item.rubro;
      opt.textContent = item.rubro;
      selR.insertBefore(opt, selR.lastElementChild);
    }
    selR.value = item.rubro;
  }

  document.getElementById("f-sector").value = String(item.sector || "3");
  document.getElementById("f-pueblo").value = item.pueblo || "";
  document.getElementById("f-nombre").value = item.nombre || "";
  document.getElementById("f-opinion").value = item.opinion || "";
  document.getElementById("f-beneficio").value = (item.beneficio || "").replace(/^(🌲|🎁)\s*/, "");

  fotosEdicionActuales = [...item.fotos];
  archivosNuevosAcumulados = [];
  renderFotosNuevasAcumuladas();
  renderFotosActualesAdmin();

  document.getElementById("btn-guardar-publicar").textContent = "💾 Guardar Cambios y Publicar";
  document.getElementById("btn-cancelar-edicion").classList.remove("oculto");
  abrirAdminSeguro();
}

function resetearFormularioAdmin() {
  const tit = document.getElementById("titulo-modal-admin");
  if (tit) tit.textContent = "Panel de Administración — Ruta 100";
  document.getElementById("form-nuevo-lugar")?.reset();
  const docEdit = document.getElementById("f-docid-editando");
  if (docEdit) docEdit.value = "";
  const inpPers = document.getElementById("f-rubro-personalizado");
  if (inpPers) { inpPers.classList.add("oculto"); inpPers.value = ""; }
  const contSub = document.getElementById("contenedor-subrubro");
  if (contSub) contSub.style.display = "block";
  fotosEdicionActuales = [];
  archivosNuevosAcumulados = [];
  renderFotosNuevasAcumuladas();
  renderFotosActualesAdmin();
  const btnPub = document.getElementById("btn-guardar-publicar");
  if (btnPub) btnPub.textContent = "🚀 Guardar y Publicar";
  document.getElementById("btn-cancelar-edicion")?.classList.add("oculto");
}

document.getElementById("btn-cancelar-edicion")?.addEventListener("click", resetearFormularioAdmin);

function actualizarListaGestionAdmin() {
  const cont = document.getElementById("lista-admin-gestion");
  if (!cont) return;
  const ocultos = configGeneral.ejemplosOcultos || [];
  const baseVis = lugaresBase.filter((x) => !ocultos.includes(x.id));

  const htmlNube = lugaresNube.map((item) => {
    const esBorrador = item.estado === "borrador";
    return `
      <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; background:${esBorrador ? "#fef3c7" : "#fff"}; padding:0.55rem 0.8rem; border-radius:8px; border:1px solid #d8c7a3; flex-wrap:wrap;">
        <span>${esBorrador ? "📝 <strong>[BORRADOR]</strong> " : "✅ "}<strong>${escaparHTML(item.nombre)}</strong> (${escaparHTML(item.pueblo)}) • <small>${item.fotos.length} foto(s)</small></span>
        <div style="display:flex; gap:0.4rem;">
          <button type="button" data-docid="${item.docId}" class="btn-editar-doc" style="background:#0c2340; color:#fff; border:none; padding:0.35rem 0.65rem; border-radius:6px; cursor:pointer; font-size:0.8rem;">✏️ Editar / Fotos</button>
          <button type="button" data-docid="${item.docId}" class="btn-borrar-doc" style="background:#dc2626; color:#fff; border:none; padding:0.35rem 0.65rem; border-radius:6px; cursor:pointer; font-size:0.8rem;">🗑️</button>
        </div>
      </div>
    `;
  }).join("");

  const htmlBase = baseVis.map((item) => `
    <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; background:#f8fafc; padding:0.5rem 0.8rem; border-radius:8px; border:1px dashed #cbd5e1;">
      <span>📌 <em>[Ejemplo inicial]</em> <strong>${escaparHTML(item.nombre)}</strong> (${escaparHTML(item.pueblo)})</span>
      <button type="button" data-baseid="${item.id}" class="btn-ocultar-ejemplo" style="background:#64748b; color:#fff; border:none; padding:0.3rem 0.6rem; border-radius:6px; cursor:pointer; font-size:0.78rem;">🗑️ Quitar ejemplo</button>
    </div>
  `).join("");

  cont.innerHTML = (htmlNube + htmlBase) || "<small style='color:#64748b;'>No hay publicaciones cargadas.</small>";

  cont.querySelectorAll(".btn-editar-doc").forEach((btn) => btn.addEventListener("click", () => cargarPublicacionEnEditor(btn.dataset.docid)));
  cont.querySelectorAll(".btn-borrar-doc").forEach((btn) => btn.addEventListener("click", async () => {
    if (!confirm("¿Seguro que querés borrar esta publicación?")) return;
    const { error } = await db.from("publicaciones_ruta100").delete().eq("id", btn.dataset.docid);
    if (error) return alert("Error al borrar: " + error.message);
    await cargarTodoDesdeSupabase();
  }));
  cont.querySelectorAll(".btn-ocultar-ejemplo").forEach((btn) => btn.addEventListener("click", async () => {
    if (!confirm("¿Quitar este ejemplo inicial de la página pública?")) return;
    try {
      const nuevos = Array.from(new Set([...(configGeneral.ejemplosOcultos || []), btn.dataset.baseid]));
      await guardarConfigGeneral({ ejemplosOcultos: nuevos });
    } catch (e) { alert("Error: " + e.message); }
  }));
}

function pedirConfirmacionPublicacion(titulo, detalle) {
  return new Promise((resolve) => {
    const modal = document.getElementById("modal-confirmar-pub");
    if (!modal) { resolve(confirm(`${titulo}\n\n${detalle}`)); return; }
    document.getElementById("confirm-pub-titulo").textContent = titulo;
    document.getElementById("confirm-pub-detalle").textContent = detalle;
    modal.classList.remove("oculto");
    modal.style.setProperty("display", "flex", "important");

    const btnSi = document.getElementById("btn-confirmar-si");
    const btnNo = document.getElementById("btn-confirmar-no");
    const cerrar = (res) => {
      modal.classList.add("oculto");
      modal.style.setProperty("display", "none", "important");
      btnSi.replaceWith(btnSi.cloneNode(true));
      btnNo.replaceWith(btnNo.cloneNode(true));
      resolve(res);
    };
    document.getElementById("btn-confirmar-si").addEventListener("click", () => cerrar(true));
    document.getElementById("btn-confirmar-no").addEventListener("click", () => cerrar(false));
  });
}

async function guardarPublicacion(estadoDestino) {
  if (!esAdminActivo()) return alert("Tenés que iniciar sesión como administrador.");
  if (!db) return alert("Error: Supabase no cargó correctamente. Recargá la página.");

  const btnPub = document.getElementById("btn-guardar-publicar");
  const btnBor = document.getElementById("btn-guardar-borrador");

  const docIdEditando = document.getElementById("f-docid-editando").value;
  const nombre = document.getElementById("f-nombre").value.trim();
  const pueblo = document.getElementById("f-pueblo").value.trim();
  const opinion = document.getElementById("f-opinion").value.trim();
  const beneficioRaw = document.getElementById("f-beneficio").value.trim();
  const archivosNuevos = [...archivosNuevosAcumulados];

  if (!nombre || !pueblo || !opinion || !beneficioRaw) {
    return alert("Completá Nombre, Localidad, Descripción y Beneficio antes de guardar.");
  }

  const totalFotos = fotosEdicionActuales.length + archivosNuevos.length;
  const esPublicar = estadoDestino === "publicado";
  const confirmado = await pedirConfirmacionPublicacion(
    esPublicar ? "¿Querés publicar esto en la página?" : "¿Guardar como borrador privado?",
    esPublicar
      ? `Se va a guardar "${nombre}" en ${pueblo} (${totalFotos} foto/s) y quedará visible para todos los visitantes.`
      : `Se va a guardar "${nombre}" (${pueblo}) como borrador oculto.`
  );
  if (!confirmado) return;

  btnPub.disabled = true;
  btnBor.disabled = true;
  btnPub.textContent = archivosNuevos.length > 0 ? `Subiendo ${archivosNuevos.length} foto(s)...` : "Guardando en Supabase...";

  try {
    const tipoSel = document.getElementById("f-tipo").value;
    let rubroFinal = "Naturaleza y Paisaje";
    if (tipoSel !== "imperdible") {
      const selVal = document.getElementById("f-rubro").value;
      if (selVal === "__personalizado__") {
        rubroFinal = (document.getElementById("f-rubro-personalizado")?.value || "").trim();
        if (!rubroFinal) throw new Error("Escribí el nombre del nuevo rubro personalizado.");
        const nuevosRubros = Array.from(new Set([...(configGeneral.rubrosExtra || []), rubroFinal]));
        await guardarConfigGeneral({ rubrosExtra: nuevosRubros }).catch(() => {});
      } else {
        rubroFinal = selVal || "Comercio General";
      }
    }

    const urlsNuevas = archivosNuevos.length > 0 ? await subirVariasFotos(archivosNuevos) : [];
    const fotosFinales = [...fotosEdicionActuales, ...urlsNuevas];
    const imagenPrincipal = fotosFinales[0] || "";

    const registro = {
      titulo: nombre,
      localidad: pueblo,
      sector: document.getElementById("f-sector").value,
      tipo: tipoSel,
      rubro: rubroFinal,
      descripcion: opinion,
      beneficio: (tipoSel === "imperdible" ? "🌲 " : "🎁 ") + beneficioRaw,
      imagen_url: imagenPrincipal,
      fotos: fotosFinales,
      estado: estadoDestino
    };

    let errorDB = null;
    if (docIdEditando) {
      const { error } = await db.from("publicaciones_ruta100").update(registro).eq("id", docIdEditando);
      errorDB = error;
    } else {
      const { error } = await db.from("publicaciones_ruta100").insert([registro]);
      errorDB = error;
    }

    if (errorDB) throw new Error(errorDB.message);

    puebloActual = pueblo;
    await cargarTodoDesdeSupabase();
    resetearFormularioAdmin();
    cerrarAdminSeguro();
    alert(esPublicar
      ? `🚀 ¡Guardado y publicado! "${nombre}" ya se ve en ${pueblo}.`
      : `💾 Borrador guardado para "${nombre}".`
    );
  } catch (err) {
    alert("❌ Error al guardar: " + err.message);
  } finally {
    btnPub.disabled = false;
    btnBor.disabled = false;
    btnPub.textContent = "🚀 Guardar y Publicar";
  }
}

document.getElementById("btn-guardar-publicar")?.addEventListener("click", () => guardarPublicacion("publicado"));
document.getElementById("btn-guardar-borrador")?.addEventListener("click", () => guardarPublicacion("borrador"));

// === PESTAÑAS ADMIN ===
function cambiarTabAdmin(tabId) {
  document.querySelectorAll(".tab-admin-btn").forEach((b) => b.classList.toggle("activo", b.dataset.admintab === tabId));
  document.querySelectorAll(".panel-tab-admin").forEach((p) => {
    const ocultar = p.id !== `admintab-${tabId}`;
    p.classList.toggle("oculto", ocultar);
    p.style.display = ocultar ? "none" : "block";
  });
}
document.querySelectorAll(".tab-admin-btn").forEach((b) => b.addEventListener("click", () => cambiarTabAdmin(b.dataset.admintab)));

// === LOCALIDADES, RUBROS, SELLADO, VENTA, ADHESIÓN ===
document.getElementById("form-nueva-localidad")?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const nombre = document.getElementById("np-nombre").value.trim();
  const sector = document.getElementById("np-sector").value;
  if (!nombre) return;
  try {
    const previos = (configGeneral.pueblosExtra || []).filter((p) => normalizarTexto(p.nombre) !== normalizarTexto(nombre));
    await guardarConfigGeneral({ pueblosExtra: [...previos, { nombre, sector }] });
    e.target.reset();
    alert(`✅ Localidad "${nombre}" guardada en Sector ${sector}.`);
  } catch (err) { alert("Error: " + err.message); }
});

document.getElementById("form-nuevo-rubro")?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const nombre = document.getElementById("nr-nombre").value.trim();
  if (!nombre) return;
  try {
    const nuevos = Array.from(new Set([...(configGeneral.rubrosExtra || []), nombre]));
    await guardarConfigGeneral({ rubrosExtra: nuevos });
    e.target.reset();
    alert(`✅ Rubro "${nombre}" agregado.`);
  } catch (err) { alert("Error: " + err.message); }
});

document.getElementById("btn-cancel-sellado")?.addEventListener("click", () => {
  document.getElementById("form-punto-sellado")?.reset();
  document.getElementById("ps-docid-edit").value = "";
  document.getElementById("btn-submit-sellado").textContent = "Guardar Punto de Sellado";
  document.getElementById("btn-cancel-sellado").classList.add("oculto");
});

document.getElementById("form-punto-sellado")?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const editId = document.getElementById("ps-docid-edit").value;
  const datos = {
    sector: document.getElementById("ps-sector").value,
    pueblo: document.getElementById("ps-pueblo").value.trim(),
    comercio: document.getElementById("ps-comercio").value.trim(),
    direccion: document.getElementById("ps-direccion").value.trim()
  };
  const res = editId
    ? await db.from("sellado_ruta100").update(datos).eq("id", editId)
    : await db.from("sellado_ruta100").insert([datos]);
  if (res.error) return alert("Error: " + res.error.message);
  e.target.reset();
  document.getElementById("ps-docid-edit").value = "";
  document.getElementById("btn-submit-sellado").textContent = "Guardar Punto de Sellado";
  document.getElementById("btn-cancel-sellado").classList.add("oculto");
  await cargarTodoDesdeSupabase();
  alert("✅ Punto oficial de sellado guardado.");
});

document.getElementById("btn-cancel-venta")?.addEventListener("click", () => {
  document.getElementById("form-punto-venta")?.reset();
  document.getElementById("pv-docid-edit").value = "";
  document.getElementById("btn-submit-venta").textContent = "Guardar Punto de Venta";
  document.getElementById("btn-cancel-venta").classList.add("oculto");
});

document.getElementById("form-punto-venta")?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const editId = document.getElementById("pv-docid-edit").value;
  const datos = {
    pueblo: document.getElementById("pv-pueblo").value.trim(),
    estado: document.getElementById("pv-estado").value,
    lugar: document.getElementById("pv-lugar").value.trim(),
    direccion: document.getElementById("pv-direccion").value.trim()
  };
  const res = editId
    ? await db.from("venta_pasaporte_ruta100").update(datos).eq("id", editId)
    : await db.from("venta_pasaporte_ruta100").insert([datos]);
  if (res.error) return alert("Error: " + res.error.message);
  e.target.reset();
  document.getElementById("pv-docid-edit").value = "";
  document.getElementById("btn-submit-venta").textContent = "Guardar Punto de Venta";
  document.getElementById("btn-cancel-venta").classList.add("oculto");
  await cargarTodoDesdeSupabase();
  alert("✅ Punto de venta guardado.");
});

document.getElementById("form-config-venta-online")?.addEventListener("submit", async (e) => {
  e.preventDefault();
  try {
    const ventaOnline = {
      titulo: document.getElementById("cfg-vo-titulo").value.trim() || "Comprá tu Pasaporte Físico Online",
      desc: document.getElementById("cfg-vo-desc").value.trim() || "Pedilo directamente por Mercado Libre o coordiná el envío.",
      linkML: document.getElementById("cfg-vo-ml").value.trim(),
      whatsapp: document.getElementById("cfg-vo-wa").value.replace(/\D/g, "")
    };
    await guardarConfigGeneral({ ventaOnline });
    alert("✅ Links de compra online actualizados.");
  } catch (err) { alert("Error: " + err.message); }
});

document.getElementById("form-config-adhesion")?.addEventListener("submit", async (e) => {
  e.preventDefault();
  try {
    const adhesion = {
      titulo: document.getElementById("cfg-adh-titulo").value.trim(),
      texto: document.getElementById("cfg-adh-texto").value.trim(),
      p1: document.getElementById("cfg-adh-p1").value.trim(),
      p2: document.getElementById("cfg-adh-p2").value.trim()
    };
    await guardarConfigGeneral({ adhesion });
    alert("✅ Textos del formulario de comercios actualizados.");
  } catch (err) { alert("Error: " + err.message); }
});

document.getElementById("sol-archivos")?.addEventListener("change", (e) => {
  const cant = (e.target.files || []).length;
  const info = document.getElementById("sol-archivos-info");
  if (info) {
    info.textContent = cant > 0
      ? `✅ ${cant} archivo(s) seleccionado(s) listo(s) para enviar por correo.`
      : "Podés adjuntar imágenes de tu local, fachada, productos o folleto en PDF.";
  }
});

document.getElementById("form-solicitud-comercio")?.addEventListener("submit", (e) => {
  const btn = document.getElementById("btn-enviar-solicitud");
  const form = e.currentTarget;
  if (db) {
    db.from("solicitudes_comercios_ruta100").insert([{
      comercio: document.getElementById("sol-comercio").value.trim(),
      localidad: document.getElementById("sol-localidad").value.trim(),
      rubro: document.getElementById("sol-rubro").value.trim(),
      contacto: document.getElementById("sol-contacto").value.trim(),
      respuesta1: document.getElementById("sol-p1").value.trim(),
      respuesta2: document.getElementById("sol-p2").value.trim()
    }]).then(() => {}).catch(() => {});
  }
  const tieneArchivos = (document.getElementById("sol-archivos")?.files?.length || 0) > 0;
  btn.disabled = true;
  btn.textContent = tieneArchivos ? "Subiendo archivos y enviando..." : "Enviando...";
  setTimeout(() => {
    btn.disabled = false;
    btn.textContent = "Enviar Solicitud al Correo del Proyecto";
    form.reset();
    const info = document.getElementById("sol-archivos-info");
    if (info) info.textContent = "Podés adjuntar imágenes de tu local, fachada, productos o folleto en PDF.";
    alert("✅ ¡Solicitud enviada a pasaporteruta100@gmail.com!");
  }, tieneArchivos ? 2500 : 1200);
});

// === OPINIONES ===
const botonesEstrellas = document.querySelectorAll(".estrella-btn");
botonesEstrellas.forEach((btn) => {
  btn.addEventListener("click", () => {
    const val = Number(btn.dataset.val);
    document.getElementById("r-estrellas").value = val;
    botonesEstrellas.forEach((b) => b.classList.toggle("activa", Number(b.dataset.val) <= val));
  });
});

function renderizarResenas() {
  const aprobadas = resenasNube.filter((r) => r.aprobada === true);
  const grilla = document.getElementById("grilla-opiniones");
  if (grilla) {
    const promEl = document.getElementById("promedio-estrellas-texto");
    if (aprobadas.length === 0) {
      if (promEl) promEl.textContent = "5.0 / 5 • Dejá tu opinión";
      grilla.innerHTML = `<p style="grid-column:1/-1; color:#64748b; padding:1rem;">Aún no hay opiniones aprobadas publicadas. ¡Sé el primero en dejar la tuya!</p>`;
    } else {
      const suma = aprobadas.reduce((acc, r) => acc + (Number(r.estrellas) || 5), 0);
      if (promEl) promEl.textContent = `${(suma / aprobadas.length).toFixed(1)} / 5 • ${aprobadas.length} opiniones aprobadas`;
      grilla.innerHTML = aprobadas.map((r) => {
        const cant = Math.min(5, Math.max(1, Number(r.estrellas) || 5));
        const btnBorrar = esAdminActivo() ? `<button type="button" class="btn-borrar-resena-card" data-id="${r.docId}">🗑️ Borrar</button>` : "";
        return `
          <article class="card-opinion">
            <div>
              <div class="card-opinion-top">
                <span class="estrellas-doradas">${"★".repeat(cant)}${"☆".repeat(5 - cant)}</span>
                <small style="color:#64748b;">${escaparHTML(r.fecha || "")}</small>
              </div>
              <p class="opinion-texto">“${escaparHTML(r.comentario)}”</p>
            </div>
            <div class="opinion-autor">
              <strong>${escaparHTML(r.nombre)}</strong>
              <span>${r.ciudad ? "📍 " + escaparHTML(r.ciudad) : "Córdoba"}</span>
            </div>
            ${btnBorrar}
          </article>
        `;
      }).join("");
      grilla.querySelectorAll(".btn-borrar-resena-card").forEach((b) => b.addEventListener("click", async () => {
        if (!confirm("¿Borrar esta reseña?")) return;
        await db.from("resenas_ruta100").delete().eq("id", b.dataset.id);
        await cargarTodoDesdeSupabase();
      }));
    }
  }

  const contAdmin = document.getElementById("lista-admin-resenas");
  if (contAdmin) {
    contAdmin.innerHTML = resenasNube.length === 0
      ? "<small style='color:#64748b;'>No hay opiniones enviadas todavía.</small>"
      : resenasNube.map((r) => `
        <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem; background:${r.aprobada ? "#fff" : "#fef3c7"}; padding:0.55rem 0.8rem; border-radius:8px; border:1px solid #d8c7a3; flex-wrap:wrap;">
          <span>${r.aprobada ? "✅" : "⏳ <strong>[PENDIENTE]</strong>"} <strong>${escaparHTML(r.nombre)}</strong> (${r.estrellas}★): “${escaparHTML(r.comentario)}”</span>
          <div style="display:flex; gap:0.35rem;">
            ${!r.aprobada ? `<button type="button" data-id="${r.docId}" class="btn-aprobar-rev" style="background:#16a34a; color:#fff; border:none; padding:0.3rem 0.6rem; border-radius:6px; cursor:pointer; font-size:0.78rem;">✅ Aprobar</button>` : ""}
            <button type="button" data-id="${r.docId}" class="btn-borrar-rev" style="background:#dc2626; color:#fff; border:none; padding:0.3rem 0.6rem; border-radius:6px; cursor:pointer; font-size:0.78rem;">🗑️ Borrar</button>
          </div>
        </div>
      `).join("");
    contAdmin.querySelectorAll(".btn-aprobar-rev").forEach((b) => b.addEventListener("click", async () => {
      await db.from("resenas_ruta100").update({ aprobada: true }).eq("id", b.dataset.id);
      await cargarTodoDesdeSupabase();
    }));
    contAdmin.querySelectorAll(".btn-borrar-rev").forEach((b) => b.addEventListener("click", async () => {
      if (!confirm("¿Borrar esta opinión?")) return;
      await db.from("resenas_ruta100").delete().eq("id", b.dataset.id);
      await cargarTodoDesdeSupabase();
    }));
  }
}

document.getElementById("form-nueva-resena")?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const estrellas = Number(document.getElementById("r-estrellas").value);
  if (!estrellas || estrellas < 1) return alert("Seleccioná de 1 a 5 estrellas antes de enviar.");
  const btn = document.getElementById("btn-enviar-resena");
  btn.disabled = true;
  btn.textContent = "Enviando...";
  try {
    const { error } = await db.from("resenas_ruta100").insert([{
      nombre: document.getElementById("r-nombre").value.trim(),
      ciudad: document.getElementById("r-ciudad").value.trim(),
      estrellas: estrellas,
      comentario: document.getElementById("r-comentario").value.trim(),
      fecha: new Date().toLocaleDateString("es-AR", { day: "numeric", month: "short", year: "numeric" }),
      aprobada: false
    }]);
    if (error) throw error;
    e.target.reset();
    document.getElementById("r-estrellas").value = "0";
    document.querySelectorAll(".estrella-btn").forEach((b) => b.classList.remove("activa"));
    await cargarTodoDesdeSupabase();
    alert("✅ ¡Opinión enviada! Quedó pendiente hasta ser aprobada por el administrador.");
  } catch (err) {
    alert("❌ No se pudo enviar la opinión: " + err.message);
  } finally {
    btn.disabled = false;
    btn.textContent = "Enviar Opinión";
  }
});

// === MAPA Y SECTORES ===
function cambiarVistaSectorEnLibreta(sector) {
  const info = infoLibretaPorSector[sector] || infoLibretaPorSector["todos"];
  const setTxt = (id, val, html = false) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (html) el.innerHTML = val;
    else el.textContent = val;
  };
  setTxt("libreta-sello", info.sello);
  setTxt("libreta-titulo", info.titulo, true);
  setTxt("libreta-subtitulo", info.subtitulo);
  setTxt("libreta-parrafos", info.parrafos.map((p) => `<p>${p}</p>`).join(""), true);
  setTxt("libreta-cita", info.cita);
  setTxt("libreta-pie", info.pie);
  setTxt("mapa-titulo-der", info.tituloDer);
  setTxt("mapa-subtitulo-der", info.subtituloDer);
  ["todos", "1", "2", "3", "4"].forEach((id) => {
    const svg = document.getElementById(`svg-mapa-${id}`);
    if (svg) svg.classList.toggle("oculto", id !== sector);
  });
}

document.querySelectorAll(".nodo-pueblo").forEach((nodo) => {
  nodo.addEventListener("click", () => {
    document.querySelectorAll(".nodo-pueblo").forEach((n) => n.classList.remove("activo"));
    document.querySelectorAll(`.nodo-pueblo[data-pueblo="${nodo.dataset.pueblo}"]`).forEach((n) => n.classList.add("activo"));
    mostrarPueblo(nodo.dataset.pueblo, nodo.dataset.sector);
    document.getElementById("detalle-pueblo-seleccionado")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });
});

document.querySelectorAll(".tab-sector").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-sector").forEach((b) => b.classList.remove("activo"));
    btn.classList.add("activo");
    sectorActual = btn.dataset.sector;
    cambiarVistaSectorEnLibreta(sectorActual);
    const referentes = { "1": "Taninga", "2": "Villa Cura Brochero", "3": "Villa Salto del Toledo", "4": "Alpa Corral" };
    if (referentes[sectorActual]) mostrarPueblo(referentes[sectorActual], sectorActual);
    mostrarGrillaGeneral();
  });
});

document.querySelectorAll(".btn-filtro-tipo").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".btn-filtro-tipo").forEach((b) => b.classList.remove("activo"));
    btn.classList.add("activo");
    tipoActual = btn.dataset.tipo;
    const sub = document.getElementById("barra-subrubros");
    if (sub) sub.style.display = tipoActual === "imperdible" ? "none" : "flex";
    mostrarGrillaGeneral();
  });
});

// === ADMIN LOGIN / LOGOUT ===
window.abrirAdminSeguro = function () {
  const m = document.getElementById("modal-admin");
  if (!m) return;
  m.classList.remove("oculto");
  m.style.setProperty("display", "flex", "important");
  const login = document.getElementById("admin-login");
  const panel = document.getElementById("admin-panel-contenido");
  if (esAdminActivo()) {
    if (login) { login.classList.add("oculto"); login.style.setProperty("display", "none", "important"); }
    if (panel) { panel.classList.remove("oculto"); panel.style.setProperty("display", "block", "important"); }
  } else {
    if (login) { login.classList.remove("oculto"); login.style.setProperty("display", "block", "important"); }
    if (panel) { panel.classList.add("oculto"); panel.style.setProperty("display", "none", "important"); }
  }
};

window.ingresarAdminSeguro = function () {
  const inp = document.getElementById("input-clave-admin");
  if (!inp) return;
  if (inp.value.trim() === CLAVE_ADMIN) {
    window.adminLogueado = true;
    inp.value = "";
    const login = document.getElementById("admin-login");
    const panel = document.getElementById("admin-panel-contenido");
    if (login) { login.classList.add("oculto"); login.style.setProperty("display", "none", "important"); }
    if (panel) { panel.classList.remove("oculto"); panel.style.setProperty("display", "block", "important"); }
    document.getElementById("btn-logout-barra")?.classList.remove("oculto");
    document.getElementById("btn-cerrar-sesion-modal")?.classList.remove("oculto");
    actualizarListaGestionAdmin();
    renderizarResenas();
    renderizarPuntosVenta();
    renderizarPuntosSellado();
  } else {
    alert("Contraseña incorrecta.");
  }
};

window.cerrarAdminSeguro = function () {
  const m = document.getElementById("modal-admin");
  if (m) {
    m.classList.add("oculto");
    m.style.setProperty("display", "none", "important");
  }
};

function cerrarSesionAdmin() {
  window.adminLogueado = false;
  resetearFormularioAdmin();
  document.getElementById("btn-logout-barra")?.classList.add("oculto");
  document.getElementById("btn-cerrar-sesion-modal")?.classList.add("oculto");
  cerrarAdminSeguro();
  renderizarResenas();
  renderizarPuntosVenta();
  alert("🔒 Sesión de administrador cerrada correctamente.");
}

document.getElementById("btn-logout-barra")?.addEventListener("click", cerrarSesionAdmin);
document.getElementById("btn-cerrar-sesion-modal")?.addEventListener("click", cerrarSesionAdmin);

document.getElementById("f-rubro")?.addEventListener("change", (e) => {
  const inp = document.getElementById("f-rubro-personalizado");
  if (!inp) return;
  if (e.target.value === "__personalizado__") {
    inp.classList.remove("oculto");
    inp.focus();
  } else {
    inp.classList.add("oculto");
    inp.value = "";
  }
});

document.getElementById("f-tipo")?.addEventListener("change", (e) => {
  const contSub = document.getElementById("contenedor-subrubro");
  if (contSub) contSub.style.display = e.target.value === "imperdible" ? "none" : "block";
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  });
}

// === ARRANQUE ===
actualizarSelectoresPueblosYRubros();
cambiarVistaSectorEnLibreta("todos");
mostrarPueblo("Villa Salto del Toledo");
mostrarGrillaGeneral();
renderizarPuntosSellado();
renderizarPuntosVenta();
renderizarResenas();
cargarTodoDesdeSupabase();