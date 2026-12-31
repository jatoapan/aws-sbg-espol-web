/**
 * Tablero de cuadros (Tablero.astro). La figura se enciende en onda, cambia por otra del mismo
 * modo y, al paso del cursor, los cuadros apagados toman por un momento los colores del logo.
 * Solo dibuja mientras algo cambia; con movimiento reducido muestra el resultado sin animar.
 */
import { colorLogo, COLUMNAS, cuadrosDeTexto, encendido } from '@/lib/tablero/figuras';

/** Parte de la celda que ocupa un cuadro encendido y uno apagado. */
const LLENO = 0.86;
const APAGADO = 0.16;
const FONDO = '#2b2b32';
const ONDA = 700;
const CRECE = 380;
/** Celdas a la redonda que enciende el cursor, y lo que tardan en apagarse. */
const ALCANCE = 2.6;
const ESTELA = 900;

interface Ficha {
  /** Datos de la figura; `logo` dibuja el del grupo. */
  hex: string;
  /** Sin tinte lleva las cinco columnas del logo. */
  tinte?: string;
}

const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)) as [number, number, number];
const mezcla = (a: string, b: string, t: number) => {
  const [x, y] = [rgb(a), rgb(b)];
  return `rgb(${x.map((v, i) => Math.round(v + (y[i]! - v) * t)).join(' ')})`;
};

/** Color de cada cuadro de una figura, o `''` si está apagado. */
function pintar({ hex, tinte }: Ficha, lado: number): string[] {
  const celdas = new Array<string>(lado * lado).fill('');
  if (hex === 'logo') {
    const bloque = lado / 5;
    for (let y = 0; y < lado; y += 1)
      for (let x = 0; x < lado; x += 1) celdas[y * lado + x] = colorLogo(Math.floor(x / bloque), Math.floor(y / bloque)) ?? '#000000';
    const { cuadros, ancho } = cuadrosDeTexto('SBG ESPOL');
    const [dx, dy] = [Math.round((lado - ancho) / 2), Math.round((lado - 7) / 2)];
    for (const [x, y] of cuadros) celdas[(y + dy) * lado + x + dx] = '#ffffff';
    return celdas;
  }
  for (let y = 0; y < lado; y += 1)
    for (let x = 0; x < lado; x += 1) {
      if (!encendido(hex, lado, x, y)) continue;
      // La figura es una ventana al mosaico del logo: cambia de color por columnas y alterna el tono.
      const [columna, fila] = [Math.floor((x / lado) * 5), Math.floor((y / lado) * 5)];
      const vivo = tinte ?? COLUMNAS[columna]![0];
      celdas[y * lado + x] = !tinte && (columna + fila) % 2 ? mezcla(vivo, '#000000', 0.22) : vivo;
    }
  return celdas;
}

export class TableroElement extends HTMLElement {
  #fin = new AbortController();
  #cuadro = 0;
  #actual = 0;
  #figuras: string[][] = [];
  #cambiar: (indice: number) => void = () => {};

  connectedCallback() {
    const lienzo = this.querySelector('canvas');
    const ctx = lienzo?.getContext('2d');
    if (!lienzo || !ctx) return;
    const { signal } = this.#fin;
    const quieto = matchMedia('(prefers-reduced-motion: reduce)');
    const lado = Number(this.dataset['lado']);
    this.#figuras = (JSON.parse(this.dataset['figuras'] ?? '[]') as Ficha[]).map((ficha) => pintar(ficha, lado));
    const sobreColor = this.hasAttribute('data-sobre-color');

    let [ancho, alto, celda, columnas, filas, x0, y0, colFig, filFig, escala] = [0, 0, 1, 0, 0, 0, 0, 0, 0, 1];
    let antes: string[] = [];
    let despues = this.#figuras[0] ?? [];
    let inicio = quieto.matches ? -1e6 : Infinity;
    let animando = true;
    /** Momento en que el cursor tocó cada celda. */
    let toques = new Map<number, number>();
    /** Fondo apagado y figura terminada: se dibujan una vez y se copian en cada cuadro. */
    const base = document.createElement('canvas');

    const caja = (c: CanvasRenderingContext2D, columna: number, fila: number, parte: number) => {
      const tam = Math.max(1, celda * parte);
      c.fillRect(x0 + columna * celda + (celda - tam) / 2, y0 + fila * celda + (celda - tam) / 2, tam, tam);
    };
    const dentro = (columna: number, fila: number) => {
      const [x, y] = [columna - colFig, fila - filFig];
      return x >= 0 && y >= 0 && x < lado && y < lado ? y * lado + x : -1;
    };
    const prepararBase = (conFigura: boolean) => {
      base.width = lienzo.width;
      base.height = lienzo.height;
      const c = base.getContext('2d');
      if (!c || !base.width || !base.height) return;
      c.setTransform(escala, 0, 0, escala, 0, 0);
      for (let fila = 0; fila < filas; fila += 1)
        for (let columna = 0; columna < columnas; columna += 1) {
          const en = dentro(columna, fila);
          const color = conFigura && en >= 0 ? despues[en] : '';
          c.fillStyle = color || (sobreColor ? 'rgb(0 0 0 / 0.22)' : FONDO);
          caja(c, columna, fila, color ? (color === '#000000' ? 1 : LLENO) : APAGADO);
        }
    };
    const medir = () => {
      escala = Math.min(2, devicePixelRatio);
      ancho = lienzo.clientWidth;
      alto = lienzo.clientHeight;
      lienzo.width = Math.round(ancho * escala);
      lienzo.height = Math.round(alto * escala);
      const fuera = lienzo.getBoundingClientRect();
      const hueco = (document.getElementById(this.dataset['caja'] ?? '') ?? lienzo).getBoundingClientRect();
      const lateral = Math.min(hueco.width, hueco.height);
      celda = Math.max(2, lateral / lado);
      const izquierda = hueco.left - fuera.left + (hueco.width - lateral) / 2;
      const arriba = hueco.top - fuera.top + (hueco.height - lateral) / 2;
      colFig = Math.ceil(izquierda / celda);
      filFig = Math.ceil(arriba / celda);
      x0 = izquierda - colFig * celda;
      y0 = arriba - filFig * celda;
      columnas = Math.ceil((ancho - x0) / celda);
      filas = Math.ceil((alto - y0) / celda);
      toques.clear();
      prepararBase(!animando);
    };

    const dibujar = (ahora: number) => {
      this.#cuadro = 0;
      if (!base.width || !base.height) return;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, lienzo.width, lienzo.height);
      ctx.drawImage(base, 0, 0);
      ctx.setTransform(escala, 0, 0, escala, 0, 0);
      let sigue = false;
      if (animando && inicio !== Infinity) {
        let listo = true;
        const centro = (lado - 1) / 2;
        for (let i = 0; i < despues.length; i += 1) {
          const [a, b] = [antes[i] ?? '', despues[i] ?? ''];
          if (!a && !b) continue;
          const [x, y] = [i % lado, Math.floor(i / lado)];
          const espera = (Math.hypot(x - centro, y - centro) / (lado * 0.71)) * ONDA;
          const t = Math.min(1, Math.max(0, (ahora - inicio - espera) / CRECE));
          if (t < 1) listo = false;
          // Encoge el cuadro anterior y crece el nuevo: el color nunca pasa por un gris.
          const parte = a === b ? 1 : t < 0.5 && a ? 1 - t * 2 : b ? (a ? t * 2 - 1 : 1 - (1 - t) ** 3) : 0;
          const color = a === b || !(t < 0.5 && a) ? b : a;
          if (parte <= 0 || !color) continue;
          ctx.fillStyle = color;
          caja(ctx, colFig + x, filFig + y, parte * (color === '#000000' ? 1 : LLENO));
        }
        if (listo) {
          animando = false;
          antes = despues;
          prepararBase(true);
        }
        sigue = true;
      }
      for (const [en, cuando] of toques) {
        const t = (ahora - cuando) / ESTELA;
        if (t >= 1) {
          toques.delete(en);
          continue;
        }
        const [columna, fila] = [en % columnas, Math.floor(en / columnas)];
        const [vivo, hondo] = COLUMNAS[(((Math.floor((columna - colFig) / (lado / 5)) % 5) + 5) % 5) as 0]!;
        ctx.fillStyle = sobreColor ? '#000000' : (columna + fila) % 2 ? vivo : hondo;
        caja(ctx, columna, fila, APAGADO + (LLENO - APAGADO) * (1 - t) ** 2);
        sigue = true;
      }
      if (sigue) pedir();
    };
    const pedir = () => {
      if (!this.#cuadro) this.#cuadro = requestAnimationFrame(dibujar);
    };

    this.#cambiar = (indice) => {
      const siguiente = this.#figuras[indice];
      if (!siguiente || indice === this.#actual) return;
      this.#actual = indice;
      antes = despues;
      despues = siguiente;
      animando = true;
      inicio = quieto.matches ? -1e6 : performance.now();
      prepararBase(false);
      pedir();
    };

    const tam = new ResizeObserver(() => {
      if (lienzo.clientWidth === ancho && lienzo.clientHeight === alto) return;
      medir();
      pedir();
    });
    tam.observe(lienzo);
    const entra = new IntersectionObserver(
      (entradas) => {
        if (!entradas.some((e) => e.isIntersecting)) return;
        entra.disconnect();
        if (inicio === Infinity) inicio = performance.now();
        pedir();
      },
      { threshold: 0.2 },
    );
    entra.observe(this);
    signal.addEventListener('abort', () => {
      tam.disconnect();
      entra.disconnect();
      cancelAnimationFrame(this.#cuadro);
    });

    // El tablero suele ir detrás del texto: escucha en su contenedor.
    (this.parentElement ?? this).addEventListener(
      'pointermove',
      (evento) => {
        if (evento.pointerType !== 'mouse' || quieto.matches || animando) return;
        const limite = lienzo.getBoundingClientRect();
        const [cx, cy] = [(evento.clientX - limite.left - x0) / celda, (evento.clientY - limite.top - y0) / celda];
        const ahora = performance.now();
        const radio = Math.max(ALCANCE, 22 / celda);
        for (let fila = Math.floor(cy - radio); fila <= cy + radio; fila += 1)
          for (let columna = Math.floor(cx - radio); columna <= cx + radio; columna += 1) {
            if (fila < 0 || columna < 0 || columna >= columnas || fila >= filas) continue;
            if (Math.hypot(columna + 0.5 - cx, fila + 0.5 - cy) > radio) continue;
            const en = dentro(columna, fila);
            if (en >= 0 && despues[en]) continue;
            toques.set(fila * columnas + columna, ahora);
          }
        pedir();
      },
      { signal, passive: true },
    );
  }

  /** Muestra la figura número `indice` de las que recibió. */
  mostrar(indice: number) {
    this.#cambiar(indice);
  }

  siguiente() {
    this.#cambiar((this.#actual + 1) % this.#figuras.length);
  }

  disconnectedCallback() {
    this.#fin.abort();
  }
}

if (!customElements.get('sbg-tablero')) customElements.define('sbg-tablero', TableroElement);
